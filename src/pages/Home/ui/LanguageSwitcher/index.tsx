import { useTranslation } from 'react-i18next'

import { LANGUAGE_SWITCHER } from './styles'

export const LanguageSwitcher = () => {
	const { i18n } = useTranslation()
	const currentLang = i18n.language

	return (
		<div className={LANGUAGE_SWITCHER.container}>
			<button
				onClick={() => i18n.changeLanguage('en')}
				className={`${LANGUAGE_SWITCHER.btn} ${
					currentLang === 'en'
						? LANGUAGE_SWITCHER.activeBtn
						: LANGUAGE_SWITCHER.inactiveBtn
				}`}
			>
				EN
			</button>
			<button
				onClick={() => i18n.changeLanguage('ua')}
				className={`${LANGUAGE_SWITCHER.btn} ${
					currentLang === 'ua'
						? LANGUAGE_SWITCHER.activeBtn
						: LANGUAGE_SWITCHER.inactiveBtn
				}`}
			>
				UA
			</button>
		</div>
	)
}
