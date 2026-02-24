import { useTranslation } from 'react-i18next'

import { Button } from '.././Button'
import { FOOTER } from './styles'
import type { ModalFooterProps } from './type'

export const ModalFooter = (props: ModalFooterProps) => {
	const { isDisabled, onApply, onClear } = props
	const { t } = useTranslation('common')
	const applyBtn = t('apply')
	const clearBtn = t('clear_all')

	return (
		<div className={FOOTER.container}>
			<Button
				ariaLabel="Apply"
				className={FOOTER.applyBtn}
				disabled={isDisabled}
				onClick={onApply}
			>
				{applyBtn}
			</Button>
			<Button
				ariaLabel="Clear"
				className={FOOTER.clearBtn}
				disabled={isDisabled}
				onClick={onClear}
			>
				{clearBtn}
			</Button>
		</div>
	)
}
