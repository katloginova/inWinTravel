import common from './common.json'
import filter from './filter.json'
import notFound from './not-found.json'

export const ua = {
	filter: filter,
	common: common,
	'not-found': notFound
} as const
