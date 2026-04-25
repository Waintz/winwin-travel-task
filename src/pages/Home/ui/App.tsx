import { useTranslation } from 'react-i18next'

import { ConfirmModal } from '@/feature/Filter/ui/ConfirmModal'
import { FilterModal } from '@/feature/Filter/ui/FilterModal'
import { useFilterStore } from '@/shared/store/useFilterStore'

export const App = () => {
	const { t } = useTranslation()

	const { openFilter, filterData } = useFilterStore()

	return (
		<section className="w-full min-h-dvh flex items-center justify-center flex-col p-4">
			{/* eslint-disable-next-line i18next/no-literal-string */}
			<h1 className="text-4xl md:text-6xl text-gray-600 mb-12 text-center">
				WinWinTravel frontend test task
			</h1>

			<button
				className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition-all active:scale-95 shadow-lg cursor-pointer"
				onClick={openFilter}
			>
				{t('filter:open')}
			</button>

			<div className="mt-12 w-full max-w-2xl">
				<pre className="bg-gray-900 text-green-400 p-6 rounded-2xl overflow-auto border border-gray-800 shadow-2xl max-h-[300px]">
					{JSON.stringify(filterData, null, 2)}
				</pre>
			</div>

			<FilterModal />
			<ConfirmModal />
		</section>
	)
}
