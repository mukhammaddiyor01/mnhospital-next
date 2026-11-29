import { authorizedQuery } from '../auth/authorizedQuery';
import { parseDates, parseOrder, parseSlots, type Order } from './bookingModel';

export interface Visit {
  serviceId: string;
  doctorId: string;
}

const ORDER_FIELDS = `_id orderCode bookingOrderStatus bookingOrderTotalAmount bookingOrderCurrency
  bookingOrderItems { serviceName requestedStartAt }`;

export async function fetchDates(token: string, visit: Visit, month: string, signal: AbortSignal) {
  const data = await authorizedQuery(token,
    'query($input: AvailableDoctorDatesInput!) { getAvailableDoctorDates(input: $input) { dates reason } }',
    { input: { ...visit, month } }, signal);
  return parseDates(data.getAvailableDoctorDates);
}

export async function fetchSlots(token: string, visit: Visit, date: string, signal: AbortSignal) {
  const data = await authorizedQuery(token,
    'query($input: AvailableDoctorSlotsInput!) { getAvailableDoctorSlots(input: $input) { startsAt endsAt } }',
    { input: { ...visit, date } }, signal);
  return parseSlots(data.getAvailableDoctorSlots);
}

export async function createBooking(token: string, input: Visit & {
  requestedStartAt: string; patientNote?: string; idempotencyKey: string;
}): Promise<string> {
  const data = await authorizedQuery(token,
    'mutation($input: AppointmentBookingInput!) { createAppointmentBooking(input: $input) { _id } }', { input });
  const id = data.createAppointmentBooking?._id;
  if (typeof id !== 'string' || !id) throw new Error('Invalid booking response');
  return id;
}

export async function fetchOrders(token: string, signal?: AbortSignal): Promise<Order[]> {
  const data = await authorizedQuery(token,
    `query($input: BookingOrderInquiry!) { getMyBookingOrders(input: $input) { list { ${ORDER_FIELDS} } metaCounter { total } } }`,
    { input: { page: 1, limit: 10 } }, signal);
  if (!Array.isArray(data.getMyBookingOrders?.list)) throw new Error('Invalid booking response');
  return data.getMyBookingOrders.list.map(parseOrder);
}
