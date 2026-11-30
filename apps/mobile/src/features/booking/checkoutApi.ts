import { authorizedQuery } from '../auth/authorizedQuery';
import { parseCheckout, type Checkout } from './checkoutModel';

const FIELDS = `order { _id orderCode bookingOrderStatus bookingOrderCurrency bookingOrderTotalAmount bookingOrderSubtotalAmount
    serviceDiscountAmount promoDiscountAmount promoCode pricingLockedAt pricingVersion
    bookingOrderItems { serviceId doctorId serviceName servicePrice requestedStartAt } }
  payments { serviceId doctorId paymentProvider paymentStatus }
  appointments { appointmentCode appointmentStatus holdExpiresAt }`;

export async function fetchCheckout(token: string, bookingOrderId: string, signal?: AbortSignal): Promise<Checkout> {
  const data = await authorizedQuery(token,
    `query($bookingOrderId: String!) { getMyBookingCheckout(bookingOrderId: $bookingOrderId) { ${FIELDS} } }`,
    { bookingOrderId }, signal);
  return parseCheckout(data.getMyBookingCheckout);
}

// Cash only: no card data and no money movement happen in the app.
export async function chooseCash(token: string, bookingOrderId: string): Promise<void> {
  await authorizedQuery(token,
    'mutation($input: BookingCheckoutInput!) { chooseBookingPayment(input: $input) { order { _id } } }',
    { input: { bookingOrderId, paymentProvider: 'CASH' } });
}

export async function cancelOrder(token: string, bookingOrderId: string): Promise<void> {
  await authorizedQuery(token,
    'mutation($bookingOrderId: String!) { cancelBookingOrder(bookingOrderId: $bookingOrderId) { _id } }',
    { bookingOrderId });
}

export async function applyPromo(token: string, bookingOrderId: string, promoCode: string | null): Promise<void> {
  await authorizedQuery(token,
    'mutation($input: BookingPromoInput!) { applyBookingPromoCode(input: $input) { _id } }',
    { input: { bookingOrderId, promoCode } });
}
