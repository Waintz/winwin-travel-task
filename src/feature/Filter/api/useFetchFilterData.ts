import { useQuery } from '@tanstack/react-query'

import { FilterItem } from '@/shared/api/types/Filter/FilterItem'
import { filterItems } from '@/shared/temp/filterData.json'

export const useFetchFilterData = () => {
	return useQuery<FilterItem[]>({
		queryKey: ['filterData'],
		queryFn: () => filterItems as FilterItem[]
	})
}
