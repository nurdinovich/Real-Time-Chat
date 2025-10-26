import { io, Socket } from 'socket.io-client'
import { Message, User } from '@/shared/types/chat'

class ChatSocketService {
	private socket: Socket | null = null
	private listeners: Map<string, Function[]> = new Map()

	connect() {
		// In a real app, you would connect to your WebSocket server
		// For demo purposes, we'll simulate socket behavior
		this.socket = {
			emit: (event: string, data: any) => {
				console.log('Socket emit:', event, data)
				// Simulate receiving message back
				if (event === 'sendMessage') {
					setTimeout(() => {
						this.handleMessageReceived(data)
					}, 100)
				}
			},
			on: (event: string, callback: Function) => {
				if (!this.listeners.has(event)) {
					this.listeners.set(event, [])
				}
				this.listeners.get(event)!.push(callback)
			},
			disconnect: () => console.log('Socket disconnected'),
		} as any

		return this.socket
	}

	private handleMessageReceived(messageData: any) {
		const message: Message = {
			...messageData,
			id: Date.now().toString(),
			timestamp: new Date().toISOString(),
		}

		const listeners = this.listeners.get('newMessage') || []
		listeners.forEach(callback => callback(message))
	}

	sendMessage(message: Omit<Message, 'id' | 'timestamp'>) {
		this.socket?.emit('sendMessage', message)
	}

	joinChannel(channelId: string, user: User) {
		this.socket?.emit('joinChannel', { channelId, user })
	}

	leaveChannel(channelId: string, user: User) {
		this.socket?.emit('leaveChannel', { channelId, user })
	}

	onMessage(callback: (message: Message) => void) {
		this.socket?.on('newMessage', callback)
	}

	disconnect() {
		this.socket?.disconnect()
		this.socket = null
		this.listeners.clear()
	}
}

export const chatSocketService = new ChatSocketService()
