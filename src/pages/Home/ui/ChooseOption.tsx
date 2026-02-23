import { ChangeEvent } from 'react'

import { FilterChooseOption } from '@/shared/api/types/Filter'

const LI_STYLES = [
	'text-sm',
	'font-regular',
	'flex',
	'items-center',
	'gap-4',
	'w-1/4'
].join(' ')

type ChooseOptionProps = FilterChooseOption & {
	isChecked: boolean
	onCheckOption: (isChecked: boolean) => void
}

export const ChooseOption = (props: ChooseOptionProps) => {
	const { id, name, isChecked, onCheckOption } = props
	console.log(id)

	return (
		<li className={LI_STYLES}>
			<input
				className="size-5"
				id={id}
				type="checkbox"
				checked={isChecked}
				onChange={(e: ChangeEvent<HTMLInputElement>) =>
					onCheckOption(e.target.checked)
				}
			/>
			<label htmlFor={id}>{name}</label>
		</li>
	)
}
