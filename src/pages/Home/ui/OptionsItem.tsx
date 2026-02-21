import { useCallback, useState } from 'react'

const LI_STYLES = [
	'text-[14px]',
	'font-regular',
	'flex',
	'items-center',
	'gap-[16px]',
	'w-1/4'
].join(' ')

export const OptionsItem = () => {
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
				id={'id'}
				type="checkbox"
				checked={isEnabled}
			/>
			<label htmlFor={'id'}>{'Breakfast included'}</label>
		</li>
	)
}
