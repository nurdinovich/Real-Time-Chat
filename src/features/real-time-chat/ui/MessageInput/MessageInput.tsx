import styles from './MessageInput.module.scss'
import { Button } from '@/shared'

interface MessageInputProps {
	value: string
	onChange: (value: string) => void
	onSend: (e: React.FormEvent) => void
	placeholder?: string
	disabled?: boolean
}

export const MessageInput: React.FC<MessageInputProps> = ({
	value,
	onChange,
	onSend,
	placeholder = 'Type a message...',
	disabled = false,
}) => {
	const handleKeyPress = (e: React.KeyboardEvent) => {
		if (e.key === 'Enter' && !e.shiftKey) {
			e.preventDefault()
			onSend(e)
		}
	}

	return (
		<form onSubmit={onSend} className={styles.messageInput}>
			<div className={styles.inputWrapper}>
				<input
					type='text'
					value={value}
					onChange={e => onChange(e.target.value)}
					onKeyPress={handleKeyPress}
					placeholder={placeholder}
					disabled={disabled}
					className={styles.input}
				/>
				<Button
					type='submit'
					variant='primary'
					disabled={!value.trim() || disabled}
					className={styles.sendButton}
				>
					Send
				</Button>
			</div>
		</form>
	)
}
