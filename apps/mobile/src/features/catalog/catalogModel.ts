export interface Service {
  id: string;
  title: string;
  description: string | null;
  type: string | null;
  price: number | null;
  discountPercent: number;
  duration: string | null;
  image: string | null;
  likes: number | null;
  views: number | null;
  doctor: { id: string; name: string; specialty: string | null } | null;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string | null;
  experience: number | null;
  description: string | null;
  address: string | null;
  image: string | null;
  likes: number | null;
  views: number | null;
  patients: number | null;
  rating: number | null;
  followers: number | null;
  followings: number | null;
}

export interface Article {
  id: string;
  title: string;
  category: string | null;
  paragraphs: string[];
  image: string | null;
  likes: number | null;
  createdAt: string | null;
  author: string | null;
}

export interface Page<T> {
  items: T[];
  total: number;
}

export type CatalogError = 'configuration' | 'unavailable';

export const PAGE_SIZE = 10;

// Displayed items may be fewer than fetched rows when pages overlap by ID.
export function hasNextPage(page: number, total: number, received: number): boolean {
  return received > 0 && page * PAGE_SIZE < total;
}

export const RELATED_SIZE = 4;
const SEARCH_MAX = 50;

// Deep links and header input share the same bounded public search term.
export function normalizePublicSearch(value: unknown): string {
  return typeof value === 'string' ? value.trim().slice(0, SEARCH_MAX) : '';
}

// Same ordering choices as the website's service page.
export const SERVICE_ORDERS = {
  recommended: ['serviceRank', 'DESC'],
  newest: ['createdAt', 'DESC'],
  low: ['servicePrice', 'ASC'],
  high: ['servicePrice', 'DESC'],
  popular: ['serviceViews', 'DESC'],
} as const;

const PRICE_MAX = 1e9;

export function validPriceRange(min = '', max = ''): boolean {
  const valid = (value: string) => value.trim() === '' || (/^\d+(\.\d{1,2})?$/.test(value.trim()) && Number(value) <= PRICE_MAX);
  return valid(min) && valid(max) && (!max.trim() || Number(max) >= Number(min));
}

export interface CatalogFilter {
  order?: string;
  minPrice?: string;
  maxPrice?: string;
  text?: string;
  category?: string;
  discountedOnly?: boolean;
  doctorId?: string;
  sort?: 'serviceViews' | 'POINTS' | 'createdAt';
}

// Builds the exact inquiry each backend list expects; unknown or empty values are dropped.
export function buildInquiry(kind: 'services' | 'doctors' | 'articles', page: number, filter: CatalogFilter = {}) {
  const input: Record<string, unknown> = { page: parsePageNumber(page), limit: PAGE_SIZE };
  const search: Record<string, unknown> = {};
  const text = normalizePublicSearch(filter.text);
  const category = filter.category && /^[A-Z_]+$/.test(filter.category) ? filter.category : undefined;

  // The doctor and article resolvers build a RegExp from raw text; the service resolver escapes it itself.
  if (text) search.text = kind === 'services' ? text : text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  if (category && kind === 'services') search.serviceTypeList = [category];
  if (category && kind === 'articles') search.articleCategoryList = [category];
  if (category && kind === 'doctors') input.docSpecialty = category;
  if (filter.discountedOnly && kind === 'services') search.discountedOnly = true;
  if (filter.doctorId && kind === 'services') search.memberId = parseId(filter.doctorId);
  if (kind === 'services') {
    const order = SERVICE_ORDERS[filter.order as keyof typeof SERVICE_ORDERS];
    if (order) Object.assign(input, { sort: order[0], direction: order[1] });
    const { minPrice = '', maxPrice = '' } = filter;
    if ((minPrice || maxPrice) && validPriceRange(minPrice, maxPrice)) {
      search.priceRange = { start: Number(minPrice), end: maxPrice ? Number(maxPrice) : PRICE_MAX };
    }
  }
  if (filter.sort) Object.assign(input, { sort: filter.sort, direction: 'DESC' });
  return { ...input, search };
}

const invalid = () => new Error('Invalid catalog response');

function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object') throw invalid();
  return value as Record<string, unknown>;
}

function required(value: unknown): string {
  if (typeof value !== 'string' || !value) throw invalid();
  return value;
}

const text = (value: unknown) => (typeof value === 'string' && value.trim() ? value.trim() : null);
const count = (value: unknown) => (typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : null);

export function parsePageNumber(page: number): number {
  if (!Number.isSafeInteger(page) || page < 1) throw new Error('Invalid catalog page');
  return page;
}

// Route params arrive from deep links, so check them before they reach the API.
export function parseId(id: unknown): string {
  if (typeof id !== 'string' || !/^[a-f\d]{24}$/i.test(id)) throw new Error('Invalid catalog id');
  return id;
}

export function parseService(value: unknown): Service {
  const item = record(value);
  const doctor = item.memberData && typeof item.memberData === 'object'
    ? item.memberData as Record<string, unknown>
    : null;
  const images = Array.isArray(item.serviceImages) ? item.serviceImages : [];
  return {
    id: required(item._id),
    title: required(item.serviceTitle),
    description: text(item.serviceDesc),
    type: text(item.serviceType),
    price: count(item.servicePrice),
    discountPercent: count(item.serviceDiscountPercent) ?? 0,
    duration: text(item.serviceDuration),
    image: text(images[0]),
    likes: count(item.serviceLikes),
    views: count(item.serviceViews),
    doctor: doctor && text(doctor._id) && text(doctor.docFullName)
      ? { id: text(doctor._id)!, name: text(doctor.docFullName)!, specialty: text(doctor.docSpecialty) }
      : null,
  };
}

export function parseDoctor(value: unknown): Doctor {
  const item = record(value);
  return {
    id: required(item._id),
    name: required(text(item.docFullName) ?? text(item.docNick)),
    specialty: text(item.docSpecialty),
    experience: count(item.docExperience),
    description: text(item.docDesc),
    address: text(item.docAddress),
    image: text(item.docImage),
    likes: count(item.docLikes),
    views: count(item.docViews),
    patients: count(item.docPatients),
    rating: count(item.docPoints),
    followers: count(item.docFollowers),
    followings: count(item.docFollowings),
  };
}

// Same tag stripping as the web article page.
export function toParagraphs(content: unknown): string[] {
  if (typeof content !== 'string') return [];
  return content
    .replace(/<\/?(?:p|br|div)[^>]*>/gi, '\n')
    .replace(/<[^>]*>/g, '')
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);
}

export function parseArticle(value: unknown): Article {
  const item = record(value);
  const author = item.memberData && typeof item.memberData === 'object'
    ? item.memberData as Record<string, unknown>
    : null;
  return {
    id: required(item._id),
    title: required(item.articleTitle),
    category: text(item.articleCategory),
    paragraphs: toParagraphs(item.articleContent),
    image: text(item.articleImage),
    likes: count(item.articleLikes),
    createdAt: text(item.createdAt),
    author: text(author?.docFullName),
  };
}

export function parsePage<T>(value: unknown, parseItem: (item: unknown) => T, limit = PAGE_SIZE): Page<T> {
  const result = record(value);
  const { list, metaCounter } = result;
  if (!Array.isArray(list) || !Array.isArray(metaCounter) || list.length > limit) throw invalid();
  const first = metaCounter[0] as { total?: unknown } | undefined;
  const total = first?.total === undefined ? 0 : first.total;
  if (typeof total !== 'number' || !Number.isInteger(total) || total < 0) throw invalid();
  return { items: list.map(parseItem), total };
}

export function mergeById<T extends { id: string }>(current: T[], incoming: T[]): T[] {
  const seen = new Set<string>();
  return [...current, ...incoming].filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}

// Uploads live under their own public prefix (production: https://mnhospital.uz/backend).
export function resolveAssetUrl(asset: string | null, base: string | undefined): string | null {
  if (!asset) return null;
  if (/^[a-z][a-z\d+.-]*:/i.test(asset)) return asset.startsWith('https://') ? asset : null;
  if (!base?.startsWith('https://')) return null;
  return `${base.replace(/\/+$/, '')}/${asset.replace(/^\/+/, '')}`;
}

export function formatByline(author: string | null, createdAt: string | null, locale: string): string {
  const date = createdAt ? new Date(createdAt) : null;
  return [author, date && !Number.isNaN(date.getTime()) ? date.toLocaleDateString(locale) : null]
    .filter(Boolean)
    .join(' · ');
}

export function uniqueValues(values: (string | null)[]): string[] {
  return [...new Set(values.filter((value): value is string => !!value))];
}

export function topDiscount(services: Service[]): Service | null {
  return services.reduce<Service | null>(
    (best, item) => (item.discountPercent > (best?.discountPercent ?? 0) ? item : best), null);
}

export interface Advertisement {
  id: string;
  title: string;
  body: string | null;
  image: string | null;
  link: string | null;
}

// The server returns published ads only to anonymous callers; a link is followed only when it is HTTPS.
export function parseAdvertisements(value: unknown): Advertisement[] {
  const list = record(value).list;
  if (!Array.isArray(list) || list.length > PAGE_SIZE) throw invalid();
  return list.map(record).filter((item) => (item.advertisementStatus ?? 'PUBLISHED') === 'PUBLISHED').map((item) => {
    const link = text(item.advertisementLink);
    return {
      id: required(item._id),
      title: required(item.advertisementTitle),
      body: text(item.advertisementContent),
      image: text(item.advertisementImage),
      link: link?.startsWith('https://') ? link : null,
    };
  });
}

export interface PromoOffer {
  id: string;
  code: string;
  type: 'PERCENT' | 'FIXED';
  value: number;
  currency: string;
  minSubtotal: number;
  selectedServicesOnly: boolean;
  expiresAt: string | null;
}

export function parsePromoOffers(value: unknown): PromoOffer[] {
  if (!Array.isArray(value) || value.length > PAGE_SIZE) throw invalid();
  return value.map((entry) => {
    const item = record(entry);
    const amount = count(item.discountValue);
    if (amount === null || (item.discountType !== 'PERCENT' && item.discountType !== 'FIXED')) throw invalid();
    return {
      id: required(item._id),
      code: required(item.code),
      type: item.discountType,
      value: amount,
      currency: required(item.currency),
      minSubtotal: count(item.minSubtotal) ?? 0,
      selectedServicesOnly: Array.isArray(item.serviceIds) && item.serviceIds.length > 0,
      expiresAt: text(item.expiresAt),
    };
  });
}

export function formatPrice(price: number): string {
  return `${price.toLocaleString('en-US')} KRW`;
}
