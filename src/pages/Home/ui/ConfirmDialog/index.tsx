import { useTranslation } from 'react-i18next'

import { Button } from '.././Button'
import { CONFIRM_DIALOG } from './styles'
import type { ConfirmDialogProps } from './type'

export const ConfirmDialog = (props: ConfirmDialogProps) => {
	const { onConfirm, onCancel } = props
	const { t } = useTranslation('common')
	const question = t('are_you_sure')
	const answerYes = t('yes')
	const answerNo = t('no')

	return (
		<div className={CONFIRM_DIALOG.dialog}>
			<h3 className={CONFIRM_DIALOG.title}>{question}</h3>
			<Button
				className={CONFIRM_DIALOG.btn}
				onClick={onConfirm}
			>
				{answerYes}
			</Button>
			<Button
				className={CONFIRM_DIALOG.btn}
				onClick={onCancel}
			>
				{answerNo}
			</Button>
		</div>
	)
}
