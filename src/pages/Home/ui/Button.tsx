import { SyntheticEvent } from 'react'
import * as React from 'react'

type Button = {
	className?: string
	type: 'button' | 'submit'
	label: string
	children: React.ReactNode
}
export const Button = (props: Button) => {
	const { className = '', label, type, children } = props

	const handleClick = (e: SyntheticEvent) => {
		console.log('click', e)
	}
	return (
		<button
			type={type}
			className={className}
			aria-label={label}
			onClick={handleClick}
		>
			{children}
		</button>
	)
}
