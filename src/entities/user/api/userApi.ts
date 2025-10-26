import { User } from '@/shared/types/chat'
import { USERS_API_URL } from '@/shared/api/base'

export const userApi = {
	async fetchUsers(): Promise<User[]> {
		try {
			console.log('Fetching users from:', USERS_API_URL)
			const response = await fetch(USERS_API_URL)

			if (!response.ok) {
				throw new Error(`HTTP error! status: ${response.status}`)
			}

			const users = await response.json()

			// Add online status and ensure proper structure
			return users.map((user: any, index: number) => ({
				id: user.id?.toString() || `user-${index + 1}`,
				name: user.name || `User ${index + 1}`,
				email: user.email || `user${index + 1}@example.com`,
				isOnline: Math.random() > 0.3, // Random online status for demo
			}))
		} catch (error) {
			console.warn('Failed to fetch users from API, using mock data:', error)

			// Return mock users as fallback
			return [
				{
					id: '1',
					name: 'Alex Johnson',
					email: 'alex@example.com',
					isOnline: true,
				},
				{
					id: '2',
					name: 'Sarah Miller',
					email: 'sarah@example.com',
					isOnline: true,
				},
				{
					id: '3',
					name: 'Mike Chen',
					email: 'mike@example.com',
					isOnline: false,
				},
				{
					id: '4',
					name: 'Emma Davis',
					email: 'emma@example.com',
					isOnline: true,
				},
				{
					id: '5',
					name: 'James Wilson',
					email: 'james@example.com',
					isOnline: true,
				},
				{
					id: '6',
					name: 'Lisa Brown',
					email: 'lisa@example.com',
					isOnline: false,
				},
			]
		}
	},
}
