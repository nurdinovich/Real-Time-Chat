import { Message } from '@/shared/types/chat'
import { useUserStore } from '@/entities/user/model/userStore'
import styles from './MessageList.module.scss'

interface MessageListProps {
	messages: Message[]
}

export const MessageList: React.FC<MessageListProps> = ({ messages }) => {
	const { currentUser } = useUserStore()

	const formatTime = (timestamp: string) => {
		return new Date(timestamp).toLocaleTimeString('en-US', {
			hour: '2-digit',
			minute: '2-digit',
		})
	}

	if (messages.length === 0) {
		return (
			<div className={styles.emptyState}>
				<p>No messages yet</p>
				<span>Start the conversation by sending a message!</span>
			</div>
		)
	}

	return (
		<div className={styles.messageList}>
			{messages.map(message => {
				const isOwnMessage = message.sender.id === currentUser?.id

				return (
					<div
						key={message.id}
						className={`${styles.message} ${
							isOwnMessage ? styles.ownMessage : styles.otherMessage
						}`}
					>
						<div className={styles.messageContent}>
							{!isOwnMessage && (
								<div className={styles.senderName}>{message.sender.name}</div>
							)}
							<div className={styles.messageBubble}>
								<p className={styles.messageText}>{message.text}</p>
								<span className={styles.messageTime}>
									{formatTime(message.timestamp)}
								</span>
							</div>
						</div>
					</div>
				)
			})}
		</div>
	)
}
