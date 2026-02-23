import { UseQueryResult, useQuery } from '@tanstack/react-query'

import type { FilterItem } from '@/shared/api/types/Filter'

const URL = 'http://localhost:3001/filterItems'

const getFilters = () => fetch(URL).then(res => res.json())

export const useFilterQuery = (): UseQueryResult<FilterItem[]> => {
	return useQuery<FilterItem[]>({
		queryKey: ['filters'],
		queryFn: getFilters
	})
}
export const useUpdate = () => useQuery({ queryKey: ['filters'] })
