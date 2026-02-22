import { FilterChoose } from '@/shared/api/types/Filter'

import { Button } from './Button'
import { Field } from './Field'

const FORM_STYLES = [
	'w-9/10',
	'top-8',
	'py-10',
	'px-8',
	'rounded-lg',
	'text-[#31393C]',
	'bg-white',
	'absolute',
	'border-2',
	'border-gray-200'
].join(' ')
const TITLE_STYLES = ['text-[40px]', 'font-medium', 'text-center', 'pb-6'].join(
	' '
)

const CLOSE_STYLES = [
	'text-[#31393C]',
	'size-5',
	'absolute',
	'top-5',
	'right-5'
].join(' ')

const APPLY_STYLES = [
	'bg-[#FF5F00]',
	'text-[#FFF]',
	'font-semibold',
	'text-base',
	'py-5',
	'px-17',
	'rounded-xl'
].join(' ')

const CLEAR_STYLES = [
	'absolute',
	'right-0',
	'text-[#078691]',
	'font-medium',
	'text-base',
	'underline',
	'decoration-1'
].join(' ')
const FOOTER_STYLES = [
	'flex',
	'relative',
	'items-center',
	'justify-center',
	'pt-8',
	'border-t-2',
	'border-[#B4B4B4]'
].join(' ')
type FilterModalProps = {
	data: FilterChoose[]
	onClose: () => void
}
export const FilterModal = (props: FilterModalProps) => {
	const { data, onClose } = props

	return (
		<form className={FORM_STYLES}>
			<h2 className={TITLE_STYLES}>{'Filter'}</h2>
			{data.map(fieldData => (
				<Field
					key={fieldData.id}
					{...fieldData}
				/>
			))}
			<Button
				ariaLabel="Close"
				className={CLOSE_STYLES}
				onClick={onClose}
			>{`✕`}</Button>
			<div className={FOOTER_STYLES}>
				<Button
					ariaLabel="Apply"
					className={APPLY_STYLES}
				>
					{'Apply'}
				</Button>
				<Button
					ariaLabel="Clear"
					className={CLEAR_STYLES}
				>
					{'Clear All Parameters'}
				</Button>
			</div>
		</form>
	)
}
