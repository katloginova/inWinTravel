import { persist } from 'zustand/middleware'
import { create } from 'zustand/react'

import { SearchRequestFilter } from '@/shared/api/types/SearchRequest/SearchRequestFilter.ts'

type SearchRequestStoreState = { searchRequest: SearchRequestFilter }
type SearchRequestStoreActions = {
	setSearchRequest: (
		nextValue: SearchRequestStoreState['searchRequest']
	) => void
}

type SearchRequestStore = SearchRequestStoreState & SearchRequestStoreActions

export const useSearchRequestStore = create<SearchRequestStore>()(
	persist(
		set => ({
			searchRequest: [],
			setSearchRequest: searchRequest => set({ searchRequest })
		}),
		{ name: 'search-request-storage' }
	)
)
