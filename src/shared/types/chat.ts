export interface User {
	id: string
	name: string
	email: string
	avatar?: string
	isOnline?: boolean
}

export interface Message {
	id: string
	text: string
	sender: User
	channelId: string
	timestamp: string
	isRead?: boolean
}

export interface Channel {
	id: string
	name: string
	creator: User
	participants: User[]
	messages: Message[]
	createdAt: string
	isPrivate?: boolean
}

export interface CreateChannelData {
	name: string
	creator: User
	participants: User[]
	isPrivate?: boolean
}

export interface SendMessageData {
	text: string
	sender: User
	channelId: string
}
