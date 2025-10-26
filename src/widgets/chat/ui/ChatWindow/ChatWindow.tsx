import { useState, useRef, useEffect } from 'react'
import { useUserStore } from '@/entities/user/model/userStore'
import { useChannelStore } from '@/entities/channel/model/channelStore'
import { ChannelParticipants } from '@/features/channel-management/ui/ChannelParticipants/ChannelParticipants'
import styles from './ChatWindow.module.scss'
import { MessageInput, MessageList } from '@/features/real-time-chat'

export const ChatWindow: React.FC = () => {
	const { currentChannel, sendMessage } = useChannelStore()
	const { currentUser } = useUserStore()
	const [newMessage, setNewMessage] = useState('')
	const messagesEndRef = useRef<HTMLDivElement>(null)

	const scrollToBottom = () => {
		messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
	}

	useEffect(() => {
		scrollToBottom()
	}, [currentChannel?.messages])

	const handleSendMessage = (e: React.FormEvent) => {
		e.preventDefault()

		if (!newMessage.trim() || !currentChannel || !currentUser) return

		const messageData = {
			text: newMessage.trim(),
			sender: currentUser,
			channelId: currentChannel.id,
		}

		sendMessage(messageData)
		setNewMessage('')
	}

	if (!currentChannel) {
		return (
			<div className={styles.noChannelSelected}>
				<div className={styles.welcomeMessage}>
					<h2>Welcome to Real-Time Chat</h2>
					<p>Select a channel or create a new one to start chatting</p>
				</div>
			</div>
		)
	}

	return (
		<div className={styles.chatWindow}>
			<div className={styles.chatHeader}>
				<div className={styles.channelHeader}>
					<h2>#{currentChannel.name}</h2>
					<div className={styles.connectionStatus}>
						<span className={styles.statusConnected}>Connected</span>
					</div>
				</div>
				<ChannelParticipants />
			</div>

			<div className={styles.messagesContainer}>
				<MessageList messages={currentChannel.messages} />
				<div ref={messagesEndRef} />
			</div>

			<div className={styles.messageInputContainer}>
				<MessageInput
					value={newMessage}
					onChange={setNewMessage}
					onSend={handleSendMessage}
					placeholder={`Message #${currentChannel.name}`}
				/>
			</div>
		</div>
	)
}
