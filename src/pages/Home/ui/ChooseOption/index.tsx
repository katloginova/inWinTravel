import { ChangeEvent } from 'react'

import { CHOOSE_OPTION } from './styles'
import type { ChooseOptionProps } from './type'

export const ChooseOption = (props: ChooseOptionProps) => {
	const { id, name, isChecked, checkOption } = props

	return (
		<li className={CHOOSE_OPTION.container}>
			<input
				className={CHOOSE_OPTION.input}
				id={id}
				type="checkbox"
				checked={isChecked}
				onChange={(e: ChangeEvent<HTMLInputElement>) =>
					checkOption(e.target.checked)
				}
			/>
			<label htmlFor={id}>{name}</label>
		</li>
	)
}
