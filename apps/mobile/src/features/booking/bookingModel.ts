// Pure booking rules. Availability and prices are decided by the server.
export interface Order {
  id: string;
  code: string;
  status: string;
  total: number;
  currency: string;
  serviceName: string;
  startsAt: string;
}

const invalid = () => new Error('Invalid booking response');
const filled = (value: unknown): value is string => typeof value === 'string' && value.length > 0;

// The clinic runs on Asia/Seoul (UTC+9, no daylight saving).
export const clinicMonth = (now: number) => new Date(now + 9 * 3_600_000).toISOString().slice(0, 7);

export function shiftMonth(month: string, by: number): string {
  const [year, value] = month.split('-').map(Number);
  return new Date(Date.UTC(year, value - 1 + by, 1)).toISOString().slice(0, 7);
}

export function parseDates(value: unknown): string[] {
  const dates = (value as { dates?: unknown } | null)?.dates;
  if (!Array.isArray(dates) || !dates.every((date) => /^\d{4}-\d{2}-\d{2}$/.test(date))) throw invalid();
  return dates;
}

export function parseSlots(value: unknown): string[] {
  if (!Array.isArray(value)) throw invalid();
  return value.map((slot) => {
    if (!filled(slot?.startsAt) || Number.isNaN(Date.parse(slot.startsAt))) throw invalid();
    return slot.startsAt;
  });
}

export function parseOrder(value: unknown): Order {
  const order = (value ?? {}) as Record<string, any>;
  const item = order.bookingOrderItems?.[0];
  if (!filled(order._id) || !filled(order.orderCode) || typeof order.bookingOrderTotalAmount !== 'number' || !item) throw invalid();
  return {
    id: order._id,
    code: order.orderCode,
    status: String(order.bookingOrderStatus ?? ''),
    total: order.bookingOrderTotalAmount,
    currency: String(order.bookingOrderCurrency ?? ''),
    serviceName: String(item.serviceName ?? ''),
    startsAt: String(item.requestedStartAt ?? ''),
  };
}

// One key per chosen visit, reused on retry so the server never creates the order twice.
export const requestKey = (now: number, random: () => number = Math.random) =>
  `m-${now.toString(36)}-${Math.floor(random() * 1e12).toString(36)}`;
