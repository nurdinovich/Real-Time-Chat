import { create } from 'zustand'
import { User } from '@/shared/types/chat'

interface UserState {
	users: User[]
	currentUser: User | null
	searchTerm: string
	setUsers: (users: User[]) => void
	setCurrentUser: (user: User) => void
	setSearchTerm: (term: string) => void
	getFilteredUsers: () => User[]
}

export const useUserStore = create<UserState>((set, get) => ({
	users: [],
	currentUser: null,
	searchTerm: '',
	setUsers: users => set({ users }),
	setCurrentUser: currentUser => set({ currentUser }),
	setSearchTerm: searchTerm => set({ searchTerm }),
	getFilteredUsers: () => {
		const { users, searchTerm } = get()
		if (!searchTerm) return users

		const lowercasedTerm = searchTerm.toLowerCase()
		return users.filter(
			user =>
				user.name.toLowerCase().includes(lowercasedTerm) ||
				user.email.toLowerCase().includes(lowercasedTerm)
		)
	},
}))
