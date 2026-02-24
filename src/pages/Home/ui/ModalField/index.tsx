import { useTranslation } from 'react-i18next'

import { ChooseOption } from '.././ChooseOption'
import { getFilterTranslator } from '.././getFilterTranslator'
import { MODAL_FIELD } from './styles'
import type { ModalFieldProps } from './type'

export const ModalField = (props: ModalFieldProps) => {
	const { id, type, options, value, onChangeOptions } = props
	const { t } = useTranslation('filter')
	const { groupName, optionName } = getFilterTranslator(t, id)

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
		<div className={MODAL_FIELD.field}>
			<h2 className={MODAL_FIELD.title}>{groupName}</h2>
			<ul className={MODAL_FIELD.list}>
				{options.map(({ id }) => (
					<ChooseOption
						key={id}
						id={id}
						name={optionName(id)}
						isChecked={value?.optionsIds.includes(id) ?? false}
						checkOption={(isChecked: boolean) => checkOption(id, isChecked)}
					/>
				))}
			</ul>
		</div>
	)
}
