import { apiClient, apiCallWithFallback } from '@/shared/api/base'
import { Message, SendMessageData } from '@/shared/types/chat'

// Local storage for messages (fallback when API fails)
const getLocalMessages = (): Message[] => {
	if (typeof window === 'undefined') return []
	try {
		const stored = localStorage.getItem('chat-messages')
		return stored ? JSON.parse(stored) : []
	} catch {
		return []
	}
}

const saveLocalMessage = (message: Message) => {
	if (typeof window === 'undefined') return
	try {
		const messages = getLocalMessages()
		messages.push(message)
		localStorage.setItem('chat-messages', JSON.stringify(messages))
	} catch (error) {
		console.warn('Failed to save message to local storage:', error)
	}
}

export const messageApi = {
	async sendMessage(messageData: SendMessageData): Promise<Message> {
		const newMessage: Message = {
			id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
			text: messageData.text,
			sender: messageData.sender,
			channelId: messageData.channelId,
			timestamp: new Date().toISOString(),
			isRead: false,
		}

		// Try API first, then fallback to local storage
		return apiCallWithFallback(
			async () => {
				const response = await apiClient.post<Message>('/messages', newMessage)
				return response.data
			},
			newMessage,
			'Send message'
		)
	},

	async fetchChannelMessages(channelId: string): Promise<Message[]> {
		// For demo purposes, return some mock messages
		const mockMessages: Message[] = [
			{
				id: '1',
				text: 'Welcome to the channel! 👋',
				sender: {
					id: 'system',
					name: 'System',
					email: 'system@example.com',
					isOnline: true,
				},
				channelId: channelId,
				timestamp: new Date(Date.now() - 3600000).toISOString(),
				isRead: true,
			},
			{
				id: '2',
				text: 'This is a demo chat application with real-time features!',
				sender: {
					id: 'system',
					name: 'System',
					email: 'system@example.com',
					isOnline: true,
				},
				channelId: channelId,
				timestamp: new Date(Date.now() - 1800000).toISOString(),
				isRead: true,
			},
			{
				id: '3',
				text: 'You can create new channels and invite other users to chat.',
				sender: {
					id: 'system',
					name: 'System',
					email: 'system@example.com',
					isOnline: true,
				},
				channelId: channelId,
				timestamp: new Date(Date.now() - 600000).toISOString(),
				isRead: true,
			},
		]

		return apiCallWithFallback(
			async () => {
				const response = await apiClient.get<Message[]>(
					`/messages?channelId=${channelId}`
				)
				// If API returns empty array, use mock messages
				return response.data.length > 0 ? response.data : mockMessages
			},
			mockMessages,
			'Fetch messages'
		)
	},
}
