import { create } from 'zustand/react'

import { FilterChoose } from '@/shared/api/types/Filter'

interface FilterState {
	filterData: FilterChoose[]
	setFilterData: (filterData: FilterChoose[]) => void
}

export const useFilterStore = create<FilterState>()(set => ({
	filterData: [],
	setFilterData: filterData => set({ filterData })
}))
