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

export const Field = () => {
	return (
		<div className={FIELD_STYLES}>
			<h2 className={TITLE_STYLES}>{'Preliminary filter'}</h2>
			<ul className={UL_STYLES}>
				<OptionsItem />
				<OptionsItem />
				<OptionsItem />
				<OptionsItem />
				<OptionsItem />
				<OptionsItem />
			</ul>
		</div>
	)
}
