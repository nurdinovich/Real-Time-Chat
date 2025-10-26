import { useUserStore } from '@/entities/user/model/userStore'
import { Input } from '@/shared'
import styles from './UserSearch.module.scss'

export const UserSearch: React.FC = () => {
	const { searchTerm, setSearchTerm } = useUserStore()

	const handleSearchChange = (value: string) => {
		setSearchTerm(value)
	}

	const clearSearch = () => {
		setSearchTerm('')
	}

	return (
		<div className={styles.userSearch}>
			<div className={styles.searchContainer}>
				<Input
					type='text'
					placeholder='Search users by name or email...'
					value={searchTerm}
					onChange={handleSearchChange}
					className={styles.searchInput}
				/>
				{searchTerm && (
					<button
						className={styles.clearSearch}
						onClick={clearSearch}
						type='button'
					>
						×
					</button>
				)}
			</div>
		</div>
	)
}
