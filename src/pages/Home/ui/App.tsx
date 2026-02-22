import { useState } from 'react'

import { useFilterQuery } from '@/shared/api/useFilterQuery.ts'

import { Button } from './Button'
import { FilterModal } from './FilterModal'

export const App = () => {
	const [shouldShowModal, setShouldShowModal] = useState(false)
	const { data, isLoading } = useFilterQuery()

	return (
		<section className="w-full h-dvh flex items-center justify-center">
			{/* eslint-disable-next-line i18next/no-literal-string */}
			<h1 className="text-6xl text-gray-600 mb-12">
				WinWinTravel frontend test task
			</h1>
			<Button
				className="text-xl bg-green-500 absolute left-1/2 bottom-1/5 rounded-md px-8 py-3 -translate-x-1/2"
				onClick={() => setShouldShowModal(true)}
				disabled={isLoading}
			>
				{'Open Modal'}
			</Button>
			{shouldShowModal && data && (
				<FilterModal
					data={data}
					onClose={() => setShouldShowModal(false)}
				/>
			)}
		</section>
	)
}
