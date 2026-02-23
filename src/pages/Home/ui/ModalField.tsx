import { FilterItem } from '@/shared/api/types/Filter'
import { SearchRequestOptions } from '@/shared/api/types/SearchRequest/SearchRequestFilter.ts'

import { ChooseOption } from './ChooseOption.tsx'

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
type ModalFieldProps = FilterItem & {
	value?: SearchRequestOptions
	onChangeOptions: (value: SearchRequestOptions) => void
}

export const ModalField = (props: ModalFieldProps) => {
	const { id, name, type, options, value, onChangeOptions } = props

	const checkOption = (optionId: string, isChecked: boolean) => {
		onChangeOptions({
			id,
			type,
			optionsIds: isChecked
				? [...(value?.optionsIds ?? []), optionId]
				: (value?.optionsIds ?? []).filter(id => id !== optionId)
		})
	}

	return (
		<div className={FIELD_STYLES}>
			<h2 className={TITLE_STYLES}>{name}</h2>
			<ul className={UL_STYLES}>
				{options.map(option => (
					<ChooseOption
						key={option.id}
						{...option}
						isChecked={value?.optionsIds.includes(option.id) ?? false}
						checkOption={(isChecked: boolean) =>
							checkOption(option.id, isChecked)
						}
					/>
				))}
			</ul>
		</div>
	)
}
