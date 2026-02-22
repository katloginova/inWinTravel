import * as React from 'react'

type Button = {
	className?: string
	ariaLabel?: string
	children: React.ReactNode
	onClick?: () => void
	disabled?: boolean
}
export const Button = (props: Button) => {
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
