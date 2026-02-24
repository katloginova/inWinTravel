import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import type { SearchRequestOptions } from '@/shared/api/types/SearchRequest/SearchRequestFilter'
import { useSearchRequestStore } from '@/shared/hooks/useSearchRequestStore'

import { Button } from '.././Button'
import { ConfirmDialog } from '.././ConfirmDialog'
import { ModalField } from '.././ModalField'
import { ModalFooter } from '.././ModalFooter'
import { FILTER_MODAL } from './styles'
import type { FilterModalProps } from './type'

export const Modal = (props: FilterModalProps) => {
	const { data, onClose } = props
	const { searchRequest, setSearchRequest } = useSearchRequestStore()
	const [shouldOpenConfirm, setShouldOpenConfirm] = useState(false)
	const [draftFilter, setDraftFilter] = useState(searchRequest)
	const { t } = useTranslation('common')

	const updateFilter = (updated: SearchRequestOptions) => {
		setDraftFilter(prev => [
			...prev.filter(filter => filter.id !== updated.id),
			updated
		])
	}
	const onConfirm = () => {
		setSearchRequest(draftFilter)
		onClose()
	}

	return (
		<>
			<div className={FILTER_MODAL.overlay} />
			<div className={FILTER_MODAL.container}>
				<h2 className={FILTER_MODAL.title}>{t('filter')}</h2>
				{shouldOpenConfirm && (
					<ConfirmDialog
						onConfirm={onConfirm}
						onCancel={onClose}
					/>
				)}
				{data.map(fieldData => (
					<ModalField
						key={fieldData.id}
						{...fieldData}
						value={draftFilter.find(item => item.id === fieldData.id)}
						onChangeOptions={updateFilter}
					/>
				))}
				<Button
					ariaLabel="Close"
					className={FILTER_MODAL.close}
					onClick={onClose}
					disabled={shouldOpenConfirm}
				>{`✕`}</Button>
				<ModalFooter
					isDisabled={shouldOpenConfirm}
					onApply={() => setShouldOpenConfirm(true)}
					onClear={() => setDraftFilter([])}
				/>
			</div>
		</>
	)
}
