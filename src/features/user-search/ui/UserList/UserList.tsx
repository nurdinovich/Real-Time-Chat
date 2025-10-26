import { useUserStore } from '@/entities/user/model/userStore'
import styles from './UserList.module.scss'

export const UserList: React.FC = () => {
	const { getFilteredUsers } = useUserStore()
	const users = getFilteredUsers()

	return (
		<div className={styles.userList}>
			{users.map(user => (
				<div key={user.id} className={styles.userItem}>
					<div className={styles.userAvatar}>
						{user.name.charAt(0).toUpperCase()}
					</div>
					<div className={styles.userInfo}>
						<span className={styles.userName}>{user.name}</span>
						<span className={styles.userEmail}>{user.email}</span>
					</div>
					<div
						className={`${styles.statusIndicator} ${
							user.isOnline ? styles.online : styles.offline
						}`}
					>
						{user.isOnline ? 'Online' : 'Offline'}
					</div>
				</div>
			))}
		</div>
	)
}
