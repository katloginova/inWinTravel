import { useCallback, useState } from 'react'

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
	initRequestOptions?: SearchRequestOptions
}

export const ModalField = (props: ModalFieldProps) => {
	const { id, name, type, options, initRequestOptions } = props
	const [requestOptions, setRequestOptions] = useState<SearchRequestOptions>(
		initRequestOptions ?? { id, type, optionsIds: [] }
	)
	console.log(requestOptions)
	const checkOption = useCallback(
		(id: string, isChecked: boolean) => {
			if (isChecked) {
				setRequestOptions({
					...requestOptions,
					optionsIds: [...requestOptions.optionsIds, id]
				})
			} else {
				setRequestOptions({
					...requestOptions,
					optionsIds: requestOptions.optionsIds.filter(
						optionId => optionId !== id
					)
				})
			}
		},
		[requestOptions]
	)
	return (
		<div className={FIELD_STYLES}>
			<h2 className={TITLE_STYLES}>{name}</h2>
			<ul className={UL_STYLES}>
				{options.map(option => {
					return (
						<ChooseOption
							key={option.id}
							{...option}
							isChecked={requestOptions.optionsIds.includes(option.id)}
							onCheckOption={(isChecked: boolean) =>
								checkOption(option.id, isChecked)
							}
						/>
					)
				})}
			</ul>
		</div>
	)
}
