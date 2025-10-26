import styles from './Input.module.scss'

interface InputProps
	extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
	value: string
	onChange: (value: string) => void
	variant?: 'default' | 'filled'
	error?: string
}

export const Input: React.FC<InputProps> = ({
	value,
	onChange,
	variant = 'default',
	error,
	className = '',
	...props
}) => {
	const inputClass = [
		styles.input,
		styles[variant],
		error ? styles.error : '',
		className,
	].join(' ')

	return (
		<div className={styles.inputContainer}>
			<input
				className={inputClass}
				value={value}
				onChange={e => onChange(e.target.value)}
				{...props}
			/>
			{error && <span className={styles.errorText}>{error}</span>}
		</div>
	)
}
