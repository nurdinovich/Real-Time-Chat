import { useUserStore } from '@/entities/user/model/userStore'
import { useChannelStore } from '@/entities/channel/model/channelStore'
import styles from './ChannelList.module.scss'

export const ChannelList: React.FC = () => {
	const { channels, currentChannel, setCurrentChannel } = useChannelStore()
	const { currentUser } = useUserStore()

	const handleChannelSelect = (channelId: string) => {
		const channel = channels.find(c => c.id === channelId)
		if (channel) {
			setCurrentChannel(channel)
		}
	}

	const isChannelCreator = (channel: any) => {
		return channel.creator.id === currentUser?.id
	}

	if (channels.length === 0) {
		return (
			<div className={styles.emptyState}>
				<p>No channels available</p>
				<span>Create a new channel to start chatting</span>
			</div>
		)
	}

	return (
		<div className={styles.channelList}>
			{channels.map(channel => (
				<div
					key={channel.id}
					className={`${styles.channelItem} ${
						currentChannel?.id === channel.id ? styles.active : ''
					}`}
					onClick={() => handleChannelSelect(channel.id)}
				>
					<div className={styles.channelInfo}>
						<h4 className={styles.channelName}>#{channel.name}</h4>
						<span className={styles.participantCount}>
							{channel.participants?.length || 0} members
						</span>
					</div>
					{isChannelCreator(channel) && (
						<div className={styles.creatorBadge}>Owner</div>
					)}
				</div>
			))}
		</div>
	)
}
