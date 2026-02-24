import { useTranslation } from 'react-i18next'

import { useSearchRequestStore } from '@/shared/hooks/useSearchRequestStore'

import { getFilterTranslator } from '.././getFilterTranslator'
import { CURRENT_FILTER } from './styles'

export const CurrentFilter = () => {
	const { searchRequest } = useSearchRequestStore()
	const { t } = useTranslation(['common', 'filter'])

	const headerMessage = searchRequest.length
		? `${t('common:current_selections')}:`
		: t('common:no_options_selected')

	return (
		<div className={CURRENT_FILTER.container}>
			<h3 className={CURRENT_FILTER.title}>{headerMessage}</h3>
			{searchRequest.length > 0 &&
				searchRequest.map(group => {
					const { groupName, optionName } = getFilterTranslator(t, group.id)
					return (
						<div
							key={group.id}
							className={CURRENT_FILTER.request}
						>
							<p>{`${groupName}:`}</p>
							{group.optionsIds.map((optionId, i) => (
								<span
									className={CURRENT_FILTER.span}
									key={optionId}
								>{`${i + 1}) ${optionName(optionId)};`}</span>
							))}
						</div>
					)
				})}
		</div>
	)
}
