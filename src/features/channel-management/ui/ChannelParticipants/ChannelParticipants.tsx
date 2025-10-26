import { useUserStore } from '@/entities/user/model/userStore'
import styles from './ChannelParticipants.module.scss'
import { Button } from '@/shared'
import { useChannelStore } from '@/entities/channel/model/channelStore'

export const ChannelParticipants: React.FC = () => {
	const { currentChannel, removeUserFromChannel } = useChannelStore()
	const { currentUser } = useUserStore()

	const isChannelCreator = currentChannel?.creator.id === currentUser?.id
	const canRemoveUser = (userId: string) => {
		return isChannelCreator && userId !== currentUser?.id
	}

	if (!currentChannel) return null

	return (
		<div className={styles.participants}>
			<div className={styles.participantsHeader}>
				<span>Participants ({currentChannel.participants.length})</span>
			</div>
			<div className={styles.participantsList}>
				{currentChannel.participants.map(participant => (
					<div key={participant.id} className={styles.participant}>
						<div className={styles.participantInfo}>
							<div className={styles.participantAvatar}>
								{participant.name.charAt(0).toUpperCase()}
							</div>
							<span className={styles.participantName}>
								{participant.name}
								{participant.id === currentChannel.creator.id && (
									<span className={styles.creatorBadge}>Owner</span>
								)}
							</span>
						</div>
						{canRemoveUser(participant.id) && (
							<Button
								variant='danger'
								size='small'
								onClick={() =>
									removeUserFromChannel(currentChannel.id, participant.id)
								}
								className={styles.removeButton}
							>
								Remove
							</Button>
						)}
					</div>
				))}
			</div>
		</div>
	)
}
