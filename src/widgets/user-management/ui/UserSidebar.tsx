import { useState } from 'react'
import { UserSearch } from '@/features/user-search/ui/UserSearch/UserSearch'
import { CreateChannelModal } from '@/features/channel-management/ui/CreateChannelModal/CreateChannelModal'
import { ChannelList } from '@/features/channel-management/ui/ChannelList/ChannelList'
import { UserList } from '@/features/user-search/ui/UserList/UserList'
import { Button } from '@/shared'
import styles from './UserSidebar.module.scss'

export const UserSidebar: React.FC = () => {
	const [showCreateChannelModal, setShowCreateChannelModal] = useState(false)

	return (
		<>
			<div className={styles.userSidebar}>
				<UserSearch />
				<div className={styles.sidebarSection}>
					<div className={styles.sectionHeader}>
						<h3>Channels</h3>
						<Button
							variant='primary'
							size='small'
							onClick={() => setShowCreateChannelModal(true)}
						>
							New Channel
						</Button>
					</div>
					<ChannelList />
				</div>

				<div className={styles.sidebarSection}>
					<div className={styles.sectionHeader}>
						<h3>Online Users</h3>
					</div>
					<UserList />
				</div>
			</div>
			<CreateChannelModal
				isOpen={showCreateChannelModal}
				onClose={() => setShowCreateChannelModal(false)}
			/>
		</>
	)
}
