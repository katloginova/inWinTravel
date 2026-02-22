import { UseQueryResult, useQuery } from '@tanstack/react-query'

import type { FilterChoose } from '@/shared/api/types/Filter'

const URL = 'http://localhost:3001/filterItems'

const getFilters = () => fetch(URL).then(res => res.json())

export const useFilterQuery = (): UseQueryResult<FilterChoose[]> => {
	return useQuery<FilterChoose[]>({
		queryKey: ['filters'],
		queryFn: getFilters
	})
}
export const useUpdate = () => useQuery({ queryKey: ['filters'] })
