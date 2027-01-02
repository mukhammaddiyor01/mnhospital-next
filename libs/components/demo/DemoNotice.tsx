import { useEffect, useRef } from 'react';
import { usePreferences } from '@/libs/components/preference/PreferenceProvider';
import { useTranslation } from '@/libs/i18n/useTranslation';
import { DEMO_NOTICE_KEY, hiddenUntil, isHidden } from './hiddenUntil';
import styles from './DemoNotice.module.scss';

/** Opens on every visit to the home page unless the visitor hid it for a day or a week. */
const DemoNotice = () => {
	const t = useTranslation();
	const { ready } = usePreferences();
	const dialog = useRef<HTMLDialogElement>(null);

	useEffect(() => {
		if (!ready) return;
		let stored: string | null = null;
		try { stored = window.localStorage.getItem(DEMO_NOTICE_KEY); } catch { /* Show the notice when storage is unavailable. */ }
		if (!isHidden(stored) && dialog.current && !dialog.current.open) dialog.current.showModal();
	}, [ready]);

	const close = () => dialog.current?.close();
	const hide = (period: 'today' | 'week') => {
		try { window.localStorage.setItem(DEMO_NOTICE_KEY, String(hiddenUntil(period))); } catch { /* Closing still works without storage. */ }
		close();
	};

	return (
		<dialog ref={dialog} className={styles.notice} aria-labelledby="demo-notice-title" aria-describedby="demo-notice-text">
			<button type="button" className={styles.close} aria-label={t('demo.close')} onClick={close}>×</button>
			<h2 id="demo-notice-title">{t('demo.title')}</h2>
			<p id="demo-notice-text">{t('demo.text')}</p>
			<div className={styles.actions}>
				<button type="button" onClick={() => hide('week')}>{t('demo.hideWeek')}</button>
				<button type="button" onClick={() => hide('today')}>{t('demo.hideToday')}</button>
			</div>
		</dialog>
	);
};

export default DemoNotice;
