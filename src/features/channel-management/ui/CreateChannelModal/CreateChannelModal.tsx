import { useState } from 'react'
import { useUserStore } from '@/entities/user/model/userStore'
import { User } from '@/shared/types/chat'
import { Button, Input } from '@/shared'
import { useChannelStore } from '@/entities/channel/model/channelStore'
import styles from './CreateChannelModal.module.scss'

interface CreateChannelModalProps {
	isOpen: boolean
	onClose: () => void
}

export const CreateChannelModal: React.FC<CreateChannelModalProps> = ({
	isOpen,
	onClose,
}) => {
	const { currentUser, getFilteredUsers } = useUserStore()
	const { createChannel } = useChannelStore()

	const [channelName, setChannelName] = useState('')
	const [selectedUsers, setSelectedUsers] = useState<User[]>([])
	const [isCreating, setIsCreating] = useState(false)

	const filteredUsers = getFilteredUsers().filter(
		user => user.id !== currentUser?.id
	)

	const toggleUserSelection = (user: User) => {
		setSelectedUsers(prev =>
			prev.some(u => u.id === user.id)
				? prev.filter(u => u.id !== user.id)
				: [...prev, user]
		)
	}

	const handleCreateChannel = async (e: React.FormEvent) => {
		e.preventDefault()

		if (!channelName.trim() || !currentUser || selectedUsers.length === 0) {
			alert('Please provide a channel name and select at least one user')
			return
		}

		setIsCreating(true)

		try {
			await createChannel({
				name: channelName.trim(),
				creator: currentUser,
				participants: [currentUser, ...selectedUsers],
			})

			setChannelName('')
			setSelectedUsers([])
			onClose()
		} catch (error) {
			console.error('Error creating channel:', error)
			alert('Failed to create channel. Please try again.')
		} finally {
			setIsCreating(false)
		}
	}

	if (!isOpen) return null

	return (
		<div className={styles.modalOverlay} onClick={onClose}>
			<div className={styles.modalContent} onClick={e => e.stopPropagation()}>
				<div className={styles.modalHeader}>
					<h2>Create New Channel</h2>
					<button className={styles.closeButton} onClick={onClose}>
						×
					</button>
				</div>

				<form onSubmit={handleCreateChannel} className={styles.channelForm}>
					<div className={styles.formGroup}>
						<label htmlFor='channelName'>Channel Name</label>
						<Input
							id='channelName'
							type='text'
							value={channelName}
							onChange={setChannelName}
							placeholder='Enter channel name...'
							required
						/>
					</div>

					<div className={styles.formGroup}>
						<label>Add Users to Channel</label>
						<div className={styles.usersSelection}>
							{filteredUsers.map(user => (
								<div
									key={user.id}
									className={`${styles.userSelectionItem} ${
										selectedUsers.some(u => u.id === user.id)
											? styles.selected
											: ''
									}`}
									onClick={() => toggleUserSelection(user)}
								>
									<div className={styles.userAvatar}>
										{user.name.charAt(0).toUpperCase()}
									</div>
									<div className={styles.userInfo}>
										<span className={styles.userName}>{user.name}</span>
										<span className={styles.userEmail}>{user.email}</span>
									</div>
								</div>
							))}
						</div>
					</div>

					{selectedUsers.length > 0 && (
						<div className={styles.selectedUsers}>
							<h4>Selected Users ({selectedUsers.length})</h4>
							<div className={styles.selectedUsersList}>
								{selectedUsers.map(user => (
									<span key={user.id} className={styles.selectedUserTag}>
										{user.name}
										<button
											type='button'
											onClick={() => toggleUserSelection(user)}
										>
											×
										</button>
									</span>
								))}
							</div>
						</div>
					)}

					<div className={styles.modalActions}>
						<Button
							type='button'
							variant='secondary'
							onClick={onClose}
							disabled={isCreating}
						>
							Cancel
						</Button>
						<Button
							type='submit'
							variant='primary'
							loading={isCreating}
							disabled={!channelName.trim() || selectedUsers.length === 0}
						>
							Create Channel
						</Button>
					</div>
				</form>
			</div>
		</div>
	)
}
