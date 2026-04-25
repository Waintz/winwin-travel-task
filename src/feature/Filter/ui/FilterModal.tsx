import { FC, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { FilterType } from '@/shared/api/types/Filter/FilterType'
import { SearchRequestFilter } from '@/shared/api/types/SearchRequest/SearchRequestFilter'
import { useFilterStore } from '@/shared/store/useFilterStore'

import { useFetchFilterData } from '../api/useFetchFilterData'

const getGridCols = (count: number) => {
	if (count <= 2) {
		return 'grid-cols-1'
	}
	if (count === 4) {
		return 'grid-cols-2'
	}
	return 'grid-cols-3'
}

export const FilterModal: FC = () => {
	const { t } = useTranslation()
	const { isOpen, closeFilter, filterData, openConfirm } = useFilterStore()
	const { data: serverFilters } = useFetchFilterData()

	const [localState, setLocalState] = useState<SearchRequestFilter>([])

	useEffect(() => {
		if (isOpen) {
			setLocalState(filterData)
		}
	}, [isOpen, filterData])

	if (!isOpen) {
		return null
	}

	const handleApply = () => {
		openConfirm(localState)
	}

	const toggleOption = (filterId: string, optionId: string) => {
		setLocalState(prev => {
			const existingFilter = prev.find(fi => fi.id === filterId)

			if (existingFilter) {
				const isSelected = existingFilter.optionsIds.includes(optionId)
				const newOptionsIds = isSelected
					? existingFilter.optionsIds.filter(id => id !== optionId)
					: [...existingFilter.optionsIds, optionId]

				return prev.map(fi =>
					fi.id === filterId ? { ...fi, optionsIds: newOptionsIds } : fi
				)
			}

			return [
				...prev,
				{ id: filterId, type: FilterType.OPTION, optionsIds: [optionId] }
			]
		})
	}

	const handleReset = () => {
		setLocalState([])
	}

	return (
		<div
			className="fixed inset-0 z-50 bg-black/40 backdrop-blur-md overflow-y-auto p-20"
			role="dialog"
			aria-modal="true"
			aria-labelledby="filter-modal-title"
		>
			<div className="bg-white w-full mx-auto rounded-2xl max-w-7xl shadow-xl flex flex-col p-8">
				<header className="relative flex items-center justify-center">
					<h2
						id="filter-modal-title"
						className="font-main font-medium text-4xl text-[#31393c] text-center"
					>
						{t('filter:title')}
					</h2>

					<button
						type="button"
						onClick={closeFilter}
						aria-label="Close filter modal"
						className="absolute right-0 p-2 hover:opacity-70 transition-opacity cursor-pointer"
					>
						<svg
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none"
							stroke="#31393c"
							strokeWidth="2"
							strokeLinecap="round"
						>
							<path d="M18 6L6 18M6 6l12 12" />
						</svg>
					</button>
				</header>

				<div className="w-full h-0.5 mt-6 bg-[#B4B4B4] rounded-full" />

				<div className="flex-1">
					{serverFilters?.map(section => {
						const itemCount = section.options.length
						const gridColsClass = getGridCols(itemCount)

						return (
							<section
								key={section.id}
								className="mt-8"
							>
								<h3 className="font-main font-medium text-[24px] text-[#31393c] mb-6">
									{section.name}
								</h3>

								<div className={`grid ${gridColsClass} gap-x-12 gap-y-5`}>
									{section.options.map(option => {
										const isSelected = localState
											.find(item => item.id === section.id)
											?.optionsIds.includes(option.id)

										return (
											<label
												key={option.id}
												className="flex items-center gap-4 cursor-pointer group"
											>
												<input
													type="checkbox"
													checked={isSelected}
													onChange={() => toggleOption(section.id, option.id)}
													className="sr-only"
												/>

												<div
													className={`
														min-w-5 h-5 border-2 rounded-sm mt-1 shrink-0 transition-all
														${
															isSelected
																? 'bg-[#0066FF] border-[#0066FF]'
																: 'border-[#31393c] group-hover:border-gray-500'
														}
													`}
													aria-hidden="true"
												/>

												<span className="text-[16px] text-[#31393c] font-main leading-tight">
													{option.name}
												</span>
											</label>
										)
									})}
								</div>

								<div className="w-full h-0.5 bg-[#B4B4B4] mt-11 rounded-full" />
							</section>
						)
					})}
				</div>

				<div className="relative flex items-center justify-center gap-8 mt-8">
					<button
						type="button"
						onClick={handleApply}
						className="px-16 py-5 bg-[#ff5f00] cursor-pointer text-white font-main font-medium rounded-2xl hover:bg-[#ec5700] transition-colors"
					>
						{t('filter:apply')}
					</button>

					<button
						type="button"
						onClick={handleReset}
						className="text-[#078691] underline cursor-pointer decoration-solid underline-offset-4 [text-decoration-skip-ink:none] transition-colors absolute right-0 p-2"
					>
						{t('filter:reset')}
					</button>
				</div>
			</div>
		</div>
	)
}
