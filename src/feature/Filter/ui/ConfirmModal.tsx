import { FC } from 'react'
import { useTranslation } from 'react-i18next'

import { useFilterStore } from '@/shared/store/useFilterStore'

export const ConfirmModal: FC = () => {
	const { isConfirmOpen, closeConfirm, confirmApply, closeFilter } =
		useFilterStore()
	const { t } = useTranslation()

	if (!isConfirmOpen) {
		return null
	}

	return (
		<div
			className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-md flex items-center justify-center p-20"
			role="alertdialog"
			aria-modal="true"
			aria-labelledby="confirm-title"
		>
			<div className="bg-white w-full mx-auto rounded-2xl max-w-3xl shadow-2xl flex flex-col p-12 gap-16 text-[#31393c]">
				<header className="relative flex items-center justify-center">
					<h2
						id="confirm-title"
						className="font-main font-medium text-4xl text-center"
					>
						{t('filter:confirm:title')}
					</h2>
					<button
						type="button"
						onClick={closeConfirm}
						aria-label="Close confirmation"
						className="absolute right-0 p-2 hover:opacity-70 transition-opacity cursor-pointer"
					>
						<svg
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none"
							stroke="#31393c"
							strokeWidth="2"
						>
							<path d="M18 6L6 18M6 6l12 12" />
						</svg>
					</button>
				</header>

				<div className="flex items-center justify-center gap-8">
					<button
						type="button"
						className="py-5 px-12 cursor-pointer rounded-2xl border-2 hover:bg-[#ececec] transition-colors border-[#b4b4b4] font-medium"
						onClick={() => {
							closeConfirm()
							closeFilter()
						}}
					>
						{t('filter:confirm:useOld')}
					</button>
					<button
						type="button"
						onClick={confirmApply}
						className="py-5 px-12 cursor-pointer rounded-2xl bg-[#ff5f00] hover:bg-[#ec5700] transition-colors text-white font-medium shadow-md active:scale-95"
					>
						{t('filter:confirm:applyNew')}
					</button>
				</div>
			</div>
		</div>
	)
}
