import { create } from 'zustand'

import { SearchRequestFilter } from '../api/types/SearchRequest/SearchRequestFilter'

interface FilterStore {
	isOpen: boolean
	isConfirmOpen: boolean
	filterData: SearchRequestFilter
	tempFilterData: SearchRequestFilter

	openFilter: () => void
	closeFilter: () => void

	openConfirm: (data: SearchRequestFilter) => void
	closeConfirm: () => void

	confirmApply: () => void

	setFilterData: (data: SearchRequestFilter) => void
}

export const useFilterStore = create<FilterStore>(set => ({
	isOpen: false,
	isConfirmOpen: false,
	filterData: [],
	tempFilterData: [],

	openFilter: () => set({ isOpen: true }),
	closeFilter: () => set({ isOpen: false }),

	openConfirm: (data: SearchRequestFilter) =>
		set({
			isConfirmOpen: true,
			tempFilterData: data
		}),

	closeConfirm: () => set({ isConfirmOpen: false }),

	confirmApply: () =>
		set((state: FilterStore) => ({
			filterData: state.tempFilterData,
			isConfirmOpen: false,
			isOpen: false
		})),

	setFilterData: (data: SearchRequestFilter) => set({ filterData: data })
}))
