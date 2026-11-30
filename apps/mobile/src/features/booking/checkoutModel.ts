// Mirrors the website's checkout rules. Amounts and statuses come from the server as they are.
export interface Checkout {
  id: string;
  code: string;
  status: string;
  currency: string;
  subtotal: number | null;
  serviceDiscount: number;
  promoDiscount: number;
  total: number;
  promoCode: string | null;
  priceLocked: boolean;
  pricingVersion: number | null;
  lines: { serviceId: string; doctorId: string; name: string; price: number; startsAt: string }[];
  payments: { serviceId: string; doctorId: string; provider: string; status: string }[];
  appointments: { code: string; status: string; holdExpiresAt: string | null }[];
}

const invalid = () => new Error('Invalid checkout response');
const amount = (value: unknown) => (typeof value === 'number' && Number.isFinite(value) ? value : null);

export function parseCheckout(value: unknown): Checkout {
  const { order, payments, appointments } = (value ?? {}) as Record<string, any>;
  const total = amount(order?.bookingOrderTotalAmount);
  if (!order?._id || total === null || !Array.isArray(order.bookingOrderItems) || !order.bookingOrderItems.length
    || !Array.isArray(payments) || !Array.isArray(appointments)) throw invalid();
  return {
    id: order._id,
    code: String(order.orderCode ?? ''),
    status: String(order.bookingOrderStatus ?? ''),
    currency: String(order.bookingOrderCurrency ?? ''),
    subtotal: amount(order.bookingOrderSubtotalAmount),
    serviceDiscount: amount(order.serviceDiscountAmount) ?? 0,
    promoDiscount: amount(order.promoDiscountAmount) ?? 0,
    total,
    promoCode: order.promoCode || null,
    priceLocked: Boolean(order.pricingLockedAt),
    pricingVersion: amount(order.pricingVersion),
    lines: order.bookingOrderItems.map((line: any) => {
      const price = Number(line.servicePrice);
      if (!Number.isFinite(price)) throw invalid();
      return { serviceId: line.serviceId, doctorId: line.doctorId, name: String(line.serviceName ?? ''), price, startsAt: String(line.requestedStartAt ?? '') };
    }),
    payments: payments.map((item: any) => ({ serviceId: item.serviceId, doctorId: item.doctorId, provider: String(item.paymentProvider), status: String(item.paymentStatus) })),
    appointments: appointments.map((item: any) => ({ code: String(item.appointmentCode ?? ''), status: String(item.appointmentStatus ?? ''), holdExpiresAt: item.holdExpiresAt ?? null })),
  };
}

export function checkoutState(checkout: Checkout, now: number) {
  const active = checkout.payments.filter((payment) => payment.status === 'PENDING' || payment.status === 'PAID');
  const reserved = checkout.appointments.filter((item) => ['PENDING', 'CONFIRMED', 'IN_PROGRESS'].includes(item.status)
    && (!item.holdExpiresAt || Date.parse(item.holdExpiresAt) > now));
  const allReserved = reserved.length === checkout.lines.length;
  const allPaid = checkout.lines.every((line) => active.some((payment) =>
    payment.serviceId === line.serviceId && payment.doctorId === line.doctorId && payment.status === 'PAID'));
  const cashBooked = allReserved && active.length === checkout.lines.length
    && active.every((payment) => payment.provider === 'CASH' || payment.status === 'PAID');
  const pendingOnline = active.some((payment) => payment.provider === 'EXIMBAY' && payment.status === 'PENDING');
  const closed = checkout.status === 'CANCELLED' || checkout.status === 'COMPLETED';
  const booked = cashBooked || (allPaid && allReserved);
  return {
    closed,
    booked,
    reserved,
    active,
    pendingOnline,
    canChoose: !closed && !booked && !pendingOnline,
    // The server makes the final decision on whether an open order may be cancelled.
    canCancel: checkout.status === 'PENDING' || checkout.status === 'CONFIRMED',
    canPromo: checkout.pricingVersion === 1 && !checkout.priceLocked && checkout.status === 'PENDING' && !checkout.payments.length,
  };
}

export const validPromoCode = (code: string) => /^[A-Z0-9_-]{3,32}$/.test(code);
