import { FilterChoose } from '@/shared/api/types/Filter'

import { OptionsItem } from './OptionsItem'

const FIELD_STYLES = ['pt-8', 'border-t-2', 'border-[#B4B4B4]'].join(' ')
const TITLE_STYLES = ['text-2xl', 'font-medium'].join(' ')
const UL_STYLES = [
	'flex',
	'flex-wrap',
	'gap-3',
	'justify-between',
	'pt-6',
	'pb-9'
].join(' ')

export const Field = (props: FilterChoose) => {
	const { name, options } = props
	return (
		<div className={FIELD_STYLES}>
			<h2 className={TITLE_STYLES}>{name}</h2>
			<ul className={UL_STYLES}>
				{options.map(option => (
					<OptionsItem
						key={option.id}
						{...option}
					/>
				))}
			</ul>
		</div>
	)
}
