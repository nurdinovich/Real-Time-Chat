'use client'
import { useUserStore } from '@/entities/user/model/userStore'
import styles from './styles/page.module.scss'
import { UserSidebar } from '@/widgets/user-management'
import { ChatWindow } from '@/widgets/chat'
export default function HomePage() {
	const { currentUser } = useUserStore()

	if (!currentUser) {
		return (
			<div className={styles.loadingContainer}>
				<div className={styles.loadingSpinner}></div>
				<p>Loading chat application...</p>
			</div>
		)
	}

	return (
		<div className={styles.chatApp}>
			<header className={styles.chatHeader}>
				<div className={styles.headerContent}>
					<h1>Real-Time Chat</h1>
					<div className={styles.userInfo}>
						<span>Welcome, {currentUser.name}</span>
						<div className={styles.userAvatar}>
							{currentUser.name.charAt(0).toUpperCase()}
						</div>
					</div>
				</div>
			</header>
			<div className={styles.chatMain}>
				<UserSidebar />
				<main className={styles.chatContent}>
					<ChatWindow />
				</main>
			</div>
		</div>
	)
}
