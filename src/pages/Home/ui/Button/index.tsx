import type { ButtonProps } from './type'

export const Button = (props: ButtonProps) => {
	const {
		className = '',
		ariaLabel = '',
		children,
		onClick,
		disabled = false
	} = props

	return (
		<button
			className={className}
			aria-label={ariaLabel}
			onClick={onClick}
			disabled={disabled}
		>
			{children}
		</button>
	)
}
