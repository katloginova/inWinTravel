import { UseQueryResult, useQuery } from '@tanstack/react-query'

import type { FilterItem } from '@/shared/api/types/Filter'

import { filterItems } from '../temp/filterData.json'

const getFilters = () => Promise.resolve(filterItems as FilterItem[])

export const useFilterQuery = (): UseQueryResult<FilterItem[]> => {
	return useQuery<FilterItem[]>({
		queryKey: ['filters'],
		queryFn: getFilters
	})
}
