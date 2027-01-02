export const DEMO_NOTICE_KEY = 'mn-hospital-demo-hidden-until';

/** "today" ends at local midnight; "week" lasts seven days from now. */
export const hiddenUntil = (period: 'today' | 'week', now = new Date()) => {
	const end = new Date(now);
	if (period === 'week') end.setDate(end.getDate() + 7);
	else end.setHours(24, 0, 0, 0);
	return end.getTime();
};

export const isHidden = (stored: string | null, now = Date.now()) => Number(stored) > now;
