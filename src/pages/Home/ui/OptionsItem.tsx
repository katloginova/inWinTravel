import { useCallback, useState } from 'react'

import { FilterChooseOption } from '@/shared/api/types/Filter'

const LI_STYLES = [
	'text-sm',
	'font-regular',
	'flex',
	'items-center',
	'gap-4',
	'w-1/4'
].join(' ')

export const OptionsItem = (props: FilterChooseOption) => {
	const { id, name } = props
	const [isEnabled, setIsEnabled] = useState(false)
	const handleClick = useCallback(() => {
		setIsEnabled(!isEnabled)
	}, [isEnabled])

	return (
		<li
			className={LI_STYLES}
			onClick={handleClick}
		>
			<input
				className="size-5"
				id={id}
				type="checkbox"
				checked={isEnabled}
				readOnly
			/>
			<label htmlFor={id}>{name}</label>
		</li>
	)
}
