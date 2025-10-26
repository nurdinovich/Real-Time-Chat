import { apiClient, apiCallWithFallback } from '@/shared/api/base'
import { Channel, CreateChannelData } from '@/shared/types/chat'

// Generate mock users for demo
const mockUsers = [
	{ id: '1', name: 'Alex Johnson', email: 'alex@example.com', isOnline: true },
	{ id: '2', name: 'Sarah Miller', email: 'sarah@example.com', isOnline: true },
	{ id: '3', name: 'Mike Chen', email: 'mike@example.com', isOnline: false },
	{ id: '4', name: 'Emma Davis', email: 'emma@example.com', isOnline: true },
]

export const channelApi = {
	async fetchChannels(): Promise<Channel[]> {
		const mockChannels: Channel[] = [
			{
				id: 'general',
				name: 'General',
				creator: mockUsers[0],
				participants: [mockUsers[0], mockUsers[1], mockUsers[3]],
				messages: [],
				createdAt: new Date().toISOString(),
			},
			{
				id: 'random',
				name: 'Random',
				creator: mockUsers[1],
				participants: [mockUsers[1], mockUsers[2]],
				messages: [],
				createdAt: new Date().toISOString(),
			},
			{
				id: 'projects',
				name: 'Projects',
				creator: mockUsers[3],
				participants: [mockUsers[3], mockUsers[0]],
				messages: [],
				createdAt: new Date().toISOString(),
			},
		]

		return apiCallWithFallback(
			async () => {
				const response = await apiClient.get<Channel[]>('/channels')
				return response.data.length > 0 ? response.data : mockChannels
			},
			mockChannels,
			'Fetch channels'
		)
	},

	async createChannel(channelData: CreateChannelData): Promise<Channel> {
		const newChannel: Channel = {
			id: `channel-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
			name: channelData.name,
			creator: channelData.creator,
			participants: channelData.participants,
			messages: [],
			createdAt: new Date().toISOString(),
			isPrivate: channelData.isPrivate || false,
		}

		return apiCallWithFallback(
			async () => {
				const response = await apiClient.post<Channel>('/channels', newChannel)
				return response.data
			},
			newChannel,
			'Create channel'
		)
	},

	async removeUserFromChannel(
		channelId: string,
		userId: string
	): Promise<void> {
		// For demo purposes, we'll just log this operation
		console.log(`Removing user ${userId} from channel ${channelId}`)

		return apiCallWithFallback(
			async () => {
				await apiClient.delete(`/channels/${channelId}/users/${userId}`)
			},
			undefined,
			'Remove user from channel'
		)
	},
}
