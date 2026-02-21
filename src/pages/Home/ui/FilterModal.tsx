import { Button } from './Button'
import { Field } from './Field'

const FORM_STYLES = [
	'w-9/10',
	'top-8',
	'py-[40px]',
	'px-[34px]',
	'rounded-lg',
	'text-[#31393C]',
	'bg-white',
	'absolute',
	'border-2',
	'border-gray-200'
].join(' ')
const TITLE_STYLES = [
	'text-[40px]',
	'font-medium',
	'text-center',
	'pb-[25px]'
].join(' ')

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
	'text-[16px]',
	'py-[20px]',
	'px-[70px]',
	'rounded-xl'
].join(' ')

const CLEAR_STYLES = [
	'absolute',
	'right-0',
	'text-[#078691]',
	'font-medium',
	'text-[16px]',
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
export const FilterModal = () => {
	return (
		<form className={FORM_STYLES}>
			<h2 className={TITLE_STYLES}>{'Filter'}</h2>
			<Field />
			<Field />
			<Button
				type="button"
				label="Close"
				className={CLOSE_STYLES}
			>{`✕`}</Button>
			<div className={FOOTER_STYLES}>
				<Button
					type="button"
					label="Apply"
					className={APPLY_STYLES}
				>
					{'Apply'}
				</Button>
				<Button
					type="button"
					label="Clear"
					className={CLEAR_STYLES}
				>
					{'Clear All Parameters'}
				</Button>
			</div>
		</form>
	)
}
