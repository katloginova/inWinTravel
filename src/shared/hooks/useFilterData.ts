import { UseQueryResult, useQuery } from '@tanstack/react-query'

import { filterDataAPI } from '@/shared/api/filterDataAPI.ts'
import type { FilterChoose } from '@/shared/api/types/Filter'

export const useFilterData = (): UseQueryResult<FilterChoose[]> => {
	return useQuery<FilterChoose[]>({
		queryKey: ['filterData'],
		queryFn: filterDataAPI.get
	})
}
