import styles from './Button.module.scss'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: 'primary' | 'secondary' | 'danger'
	size?: 'small' | 'medium' | 'large'
	loading?: boolean
	children: React.ReactNode
}

export const Button: React.FC<ButtonProps> = ({
	variant = 'primary',
	size = 'medium',
	loading = false,
	children,
	disabled,
	className = '',
	...props
}) => {
	const buttonClass = [
		styles.button,
		styles[variant],
		styles[size],
		loading ? styles.loading : '',
		className,
	].join(' ')

	return (
		<button className={buttonClass} disabled={disabled || loading} {...props}>
			{loading && <div className={styles.spinner} />}
			{children}
		</button>
	)
}
