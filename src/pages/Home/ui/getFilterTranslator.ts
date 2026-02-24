import type { TFunction } from 'i18next'

export const getFilterTranslator = (t: TFunction, groupId: string) => ({
	groupName: t(`filter:${groupId}.name`, groupId),
	optionName: (id: string) => t(`filter:${groupId}.options.${id}.name`, id)
})
