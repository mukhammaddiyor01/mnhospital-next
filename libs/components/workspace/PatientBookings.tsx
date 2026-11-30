import { recordReference } from '@/libs/components/workspace/recordPresentation';
import { useBookingSettlementLabel } from './useAppointmentFlowText';
import { useLiveWorkspaceRefresh } from '@/libs/hooks/useLiveWorkspaceRefresh';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { useMutation, useQuery } from '@apollo/client';
import {
	PATIENT_ORDERS,
	PATIENT_ORDER,
	CANCEL_ORDER,
} from '@/apollo/workspace/patientOperations';
import { MemberType } from '@/libs/components/member/enums/member.enum';
import ResourcePanel, { RecordItem, ResourceConfig } from './ResourcePanel';
import { useWorkspaceText } from './useWorkspaceText';
import { useClinicSettings } from '@/libs/payments/useClinicSettings';
import { clinicDateTime } from '@/libs/payments/clinic';
import { catalogText } from '@/libs/i18n/catalog';
import { usePreferences } from '@/libs/components/preference/PreferenceProvider';
import { formatMoney } from '@/libs/components/common/currency';
import styles from './PatientBookings.module.scss';
export default function PatientBookings() {
	const w = useWorkspaceText();
	const settlementLabel = useBookingSettlementLabel();
	const clinic = useClinicSettings();
	const { language } = usePreferences();
	const locale = language === 'UZ' ? 'uz-UZ' : language === 'KR' ? 'ko-KR' : 'en-US';
	const [selected, setSelected] = useState<RecordItem | null>(null);
	const [revision, setRevision] = useState(0);
	const [feedback, setFeedback] = useState('');
	const config = useMemo<ResourceConfig>(
		() => ({
			role: MemberType.PATIENT,
			title: 'bookings',
			live: true,
			list: PATIENT_ORDERS,
			listKey: 'getMyBookingOrders',
			columns: [
				{ name: 'orderCode', label: 'code' },
				{ name: 'bookingOrderStatus', label: 'settlement' },
				{ name: 'bookingOrderTotalAmount', label: 'total' },
				{ name: 'bookingOrderCurrency', label: 'currency' },
			],
			onSelect: (record) => {
				setSelected(record);
				setFeedback('');
			},
		}),
		[],
	);
	const detail = useQuery(PATIENT_ORDER, {
		variables: { bookingOrderId: selected?._id || '' },
		skip: !selected,
		fetchPolicy: 'network-only',
	});
	useLiveWorkspaceRefresh(() => detail.refetch(), Boolean(selected));
	const order = detail.data?.getMyBookingOrder;
	const [cancel, cancelling] = useMutation(CANCEL_ORDER);
	const cancelOrder = async () => {
		if (!order || cancelling.loading || !window.confirm(w('cancelBooking')))
			return;
		try {
			await cancel({ variables: { bookingOrderId: order._id } });
			await detail.refetch();
			setRevision((value) => value + 1);
		} catch (error) {
			setFeedback(
				error instanceof Error ? error.message : w('paymentUnavailable'),
			);
		}
	};
	return (
		<>
			<ResourcePanel config={config} key={revision} />
			{selected && (
				<section className={`clinical-inner-section clinical-resource-panel ${styles.panel}`}>
					<header>
						<h2>{w('bookings')}</h2>
						<button type="button" className={styles.close} onClick={() => setSelected(null)}>
							{w('closeDetails')}
						</button>
					</header>
					<div className={styles.body}>
						{detail.loading && <p role="status">{w('refresh')}</p>}
						{detail.error && <p role="alert">{detail.error.message}</p>}
						{feedback && <p role="alert">{feedback}</p>}
						{order && (
							<>
								<p className={styles.meta}>
									<span className={styles.status}>{settlementLabel(order.bookingOrderStatus)}</span>
									<span>{recordReference(order.orderCode)}</span>
								</p>
								<ul className={styles.lines}>
									{order.bookingOrderItems.map(
										(line: {
											serviceId: string;
											doctorId: string;
											serviceName: string;
											servicePrice: string;
											requestedStartAt: string;
										}) => (
											<li className={styles.line} key={`${line.serviceId}:${line.doctorId}`}>
												<span>
													<strong>{catalogText(line.serviceName, language)}</strong>
													<small>{clinicDateTime(line.requestedStartAt, locale, clinic.timeZone)}</small>
												</span>
												<strong>{formatMoney(Number(line.servicePrice), order.bookingOrderCurrency)}</strong>
											</li>
										),
									)}
								</ul>
								<p className={styles.total}>
									<span>{w('total')}</span>
									<strong>{formatMoney(order.bookingOrderTotalAmount, order.bookingOrderCurrency)}</strong>
								</p>
								<p className={styles.note}>{w('bookingFlow')}</p>
								<div className={styles.actions}>
									<Link className={styles.primary} href={`/booking/${order._id}/payment`}>
										{w('bookingSummary')}
									</Link>
									<Link className={styles.secondary} href="/mypage/appointments">
										{w('appointments')}
									</Link>
									{['PENDING', 'CONFIRMED'].includes(order.bookingOrderStatus) && (
										<button
											type="button"
											className={styles.cancel}
											disabled={cancelling.loading}
											onClick={() => void cancelOrder()}
										>
											{w('cancelBookingAction')}
										</button>
									)}
								</div>
							</>
						)}
					</div>
				</section>
			)}
		</>
	);
}
