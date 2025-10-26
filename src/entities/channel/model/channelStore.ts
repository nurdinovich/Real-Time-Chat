import { create } from 'zustand'
import {
	Channel,
	CreateChannelData,
	Message,
	SendMessageData,
} from '@/shared/types/chat'
import { channelApi } from '../api/channelApi'
import { messageApi } from '@/entities/message/api/messageApi'
import { chatSocketService } from '@/features/real-time-chat/api/chatSocket'

interface ChannelState {
	channels: Channel[]
	currentChannel: Channel | null
	isLoading: boolean
	error: string | null
	setChannels: (channels: Channel[]) => void
	setCurrentChannel: (channel: Channel | null) => void
	createChannel: (channelData: CreateChannelData) => Promise<void>
	sendMessage: (messageData: SendMessageData) => Promise<void>
	removeUserFromChannel: (channelId: string, userId: string) => Promise<void>
	addMessageToChannel: (channelId: string, message: Message) => void
	setLoading: (loading: boolean) => void
	setError: (error: string | null) => void
}

export const useChannelStore = create<ChannelState>((set, get) => ({
	channels: [],
	currentChannel: null,
	isLoading: false,
	error: null,

	setChannels: channels => set({ channels }),

	setCurrentChannel: currentChannel => set({ currentChannel }),

	setLoading: isLoading => set({ isLoading }),

	setError: error => set({ error }),

	createChannel: async channelData => {
		set({ isLoading: true, error: null })
		try {
			const newChannel = await channelApi.createChannel(channelData)
			set(state => ({
				channels: [...state.channels, newChannel],
				currentChannel: newChannel,
				isLoading: false,
			}))
		} catch (error: any) {
			set({
				error: error.message || 'Failed to create channel',
				isLoading: false,
			})
			throw error
		}
	},

	sendMessage: async messageData => {
		const { currentChannel } = get()
		if (!currentChannel) {
			set({ error: 'No channel selected' })
			return
		}

		try {
			// Send via WebSocket for real-time (if available)
			if (chatSocketService) {
				chatSocketService.sendMessage(messageData)
			}

			// Save to API (with fallback to local storage)
			const newMessage = await messageApi.sendMessage(messageData)

			// Update local state immediately for better UX
			set(state => ({
				channels: state.channels.map(channel =>
					channel.id === currentChannel.id
						? {
								...channel,
								messages: [...channel.messages, newMessage],
						  }
						: channel
				),
				currentChannel: {
					...currentChannel,
					messages: [...currentChannel.messages, newMessage],
				},
				error: null,
			}))
		} catch (error: any) {
			console.error('Failed to send message:', error)
			set({ error: 'Failed to send message' })
		}
	},

	removeUserFromChannel: async (channelId: string, userId: string) => {
		try {
			await channelApi.removeUserFromChannel(channelId, userId)
			set(state => ({
				channels: state.channels.map(channel =>
					channel.id === channelId
						? {
								...channel,
								participants: channel.participants.filter(p => p.id !== userId),
						  }
						: channel
				),
				currentChannel:
					state.currentChannel?.id === channelId
						? {
								...state.currentChannel,
								participants: state.currentChannel.participants.filter(
									p => p.id !== userId
								),
						  }
						: state.currentChannel,
				error: null,
			}))
		} catch (error: any) {
			console.error('Failed to remove user from channel:', error)
			set({ error: 'Failed to remove user from channel' })
		}
	},

	addMessageToChannel: (channelId: string, message: Message) => {
		set(state => ({
			channels: state.channels.map(channel =>
				channel.id === channelId
					? {
							...channel,
							messages: [...channel.messages, message],
					  }
					: channel
			),
			currentChannel:
				state.currentChannel?.id === channelId
					? {
							...state.currentChannel,
							messages: [...state.currentChannel.messages, message],
					  }
					: state.currentChannel,
		}))
	},
}))
