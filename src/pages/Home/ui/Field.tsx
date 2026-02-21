import { OptionsItem } from './OptionsItem'

const TITLE_STYLES = ['text-[24px]', 'font-medium'].join(' ')
const UL_STYLES = [
	'flex',
	'flex-wrap',
	'gap-[10px]',
	'justify-between',
	'pt-[24px]',
	'pb-[56px]'
].join(' ')

export const Field = () => {
	return (
		<div className="pt-8 border-t-2 border-[#B4B4B4]">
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
