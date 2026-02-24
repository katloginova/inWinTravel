import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { useFilterQuery } from '@/shared/hooks/useFilterQuery'

import { Button } from './Button'
import { CurrentFilter } from './CurrentFilter'
import { LanguageSwitcher } from './LanguageSwitcher'
import { Modal } from './Modal'
import { CHOOSE_FILTERS } from './styles'

export const App = () => {
	const [shouldShowModal, setShouldShowModal] = useState(false)
	const { data, isLoading } = useFilterQuery()
	const isShownFilterModal = shouldShowModal && !isLoading && data
	const { t } = useTranslation('common')
	const openBtn = t('open_modal')

	return (
		<section className="w-full h-dvh flex justify-center">
			{/* eslint-disable-next-line i18next/no-literal-string */}
			<h1 className="text-6xl text-gray-600 text-center py-10">
				WinWinTravel frontend test task
			</h1>

			<LanguageSwitcher />

			{!isShownFilterModal && (
				<div className={CHOOSE_FILTERS.container}>
					<Button
						className={CHOOSE_FILTERS.openBtn}
						onClick={() => setShouldShowModal(true)}
						disabled={isLoading}
					>
						{openBtn}
					</Button>
					<CurrentFilter />
				</div>
			)}
			{isShownFilterModal && (
				<Modal
					data={data}
					onClose={() => setShouldShowModal(false)}
				/>
			)}
		</section>
	)
}
