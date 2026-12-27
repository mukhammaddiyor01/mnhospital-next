const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

const folder = path.resolve(__dirname, '../apps/mobile/src/features/catalog');
const env = { EXPO_PUBLIC_API_URL: 'https://api.example.test/graphql' };
const load = (name, requireDependency, isDevelopment = false) => {
  const source = fs.readFileSync(path.join(folder, `${name}.ts`), 'utf8');
  const output = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  const exports = {};
  new Function('exports', 'require', 'process', '__DEV__', output)(exports, requireDependency, { env }, isDevelopment);
  return exports;
};
const model = load('catalogModel');
const { createCatalogRequestGate } = load('catalogRequestGate');
const api = load('catalogApi', () => model);
const devApi = load('catalogApi', () => model, true);
const assistant = (() => {
  const source = fs.readFileSync(path.resolve(folder, '../assistant/assistantApi.ts'), 'utf8');
  const output = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
  const exports = {};
  new Function('exports', 'require', 'process', output)(exports, () => api, { env });
  return exports;
})();

const id = 'a'.repeat(24);
const raw = { _id: id, serviceTitle: 'General care', serviceDesc: null };
const page = (list, total = list.length) => ({ list, metaCounter: [{ total }] });
const signal = () => new AbortController().signal;
const reply = (body, ok = true) => async () => ({ ok, json: async () => body });

async function main() {
  // A refresh supersedes a delayed page before React can clean up its effect.
  const gate = createCatalogRequestGate();
  const first = gate.begin();
  assert.equal(gate.accepts(first, signal()), true);
  gate.finish();
  assert.equal(gate.requestNextPage(false, false, true), true);
  assert.equal(gate.requestNextPage(false, false, true), false);
  const delayedPage = gate.begin();
  assert.equal(gate.requestReload(true, true), true);
  assert.equal(gate.accepts(delayedPage, signal()), false);
  assert.equal(gate.requestNextPage(false, false, true), false);
  assert.equal(gate.requestReload(true, true), false);
  const refreshedPage = gate.begin();
  assert.equal(gate.accepts(refreshedPage, signal()), true);
  gate.finish();
  assert.equal(gate.requestNextPage(false, false, true), true);
  const aborted = new AbortController();
  const abortedPage = gate.begin();
  aborted.abort();
  assert.equal(gate.accepts(abortedPage, aborted.signal), false);

  // Response bounds
  assert.equal(model.parsePage(page([raw]), model.parseService).items[0].title, 'General care');
  assert.deepEqual(model.parsePage(page([], 0), model.parseService), { items: [], total: 0 });
  for (const bad of [null, page([{}]), page([], -1), page(Array(model.PAGE_SIZE + 1).fill(raw))]) {
    assert.throws(() => model.parsePage(bad, model.parseService));
  }
  for (const bad of [0, 1.5, Number.MAX_SAFE_INTEGER + 1]) assert.throws(() => model.parsePageNumber(bad));
  assert.throws(() => model.parseId('../admin'));
  assert.equal(model.parseDoctor({ _id: id, docNick: 'Ray' }).name, 'Ray');
  assert.deepEqual(model.toParagraphs('<p>One</p><p><b>Two</b></p>'), ['One', 'Two']);

  // Pagination keeps the first occurrence
  const merged = model.mergeById([{ id: 'a', n: 1 }], [{ id: 'a', n: 2 }, { id: 'b', n: 3 }]);
  assert.deepEqual(merged, [{ id: 'a', n: 1 }, { id: 'b', n: 3 }]);
  const existingDoctor = { id: 'a', name: 'Existing' };
  assert.equal(model.mergeById([existingDoctor], [{ id: 'b', name: 'New' }])[0], existingDoctor);
  assert.equal(model.hasNextPage(1, 18, 10), true);
  const firstPage = Array.from({ length: 10 }, (_, n) => ({ id: String(n) }));
  const overlappingPage = [...firstPage.slice(5), ...Array.from({ length: 5 }, (_, n) => ({ id: String(n + 10) }))];
  assert.equal(model.mergeById(firstPage, overlappingPage).length, 15);
  assert.equal(model.hasNextPage(2, 18, overlappingPage.length), false);
  assert.equal(model.hasNextPage(2, 50, 0), false);

  // Filters match each resolver's input shape
  assert.equal(model.normalizePublicSearch(['not a term']), '');
  assert.equal(model.normalizePublicSearch('  care  '), 'care');
  assert.equal(model.normalizePublicSearch('x'.repeat(80)).length, 50);
  for (const kind of ['services', 'doctors', 'articles']) {
    assert.equal(model.buildInquiry(kind, 1, { text: '  care  ' }).search.text, 'care');
  }
  assert.deepEqual(model.buildInquiry('services', 1, { text: ' a(b ', category: 'THERAPY', discountedOnly: true }).search,
    { text: 'a(b', serviceTypeList: ['THERAPY'], discountedOnly: true });
  assert.equal(model.buildInquiry('doctors', 1, { category: 'SURGEON', text: 'a(' }).docSpecialty, 'SURGEON');
  assert.equal(model.buildInquiry('doctors', 1, { text: 'a(' }).search.text, 'a\\(');
  assert.deepEqual(model.buildInquiry('articles', 2, { category: 'bad value', text: '  ' }), { page: 2, limit: 10, search: {} });
  assert.throws(() => model.buildInquiry('services', 1, { doctorId: 'nope' }));

  // Ordering and price range follow the website; bad ranges are dropped.
  const priced = model.buildInquiry('services', 1, { order: 'low', minPrice: '100', maxPrice: '' });
  assert.deepEqual([priced.sort, priced.direction, priced.search.priceRange], ['servicePrice', 'ASC', { start: 100, end: 1e9 }]);
  for (const [min, max] of [['5', '1'], ['-1', ''], ['abc', ''], ['', '2000000000']]) {
    assert.equal(model.validPriceRange(min, max), false);
    assert.equal(model.buildInquiry('services', 1, { minPrice: min, maxPrice: max }).search.priceRange, undefined);
  }
  assert.equal(model.buildInquiry('doctors', 1, { order: 'low', minPrice: '1' }).sort, undefined);

  // Public promo offers
  const offer = { _id: id, code: 'A1', discountType: 'PERCENT', discountValue: 10, currency: 'KRW', serviceIds: [id] };
  assert.equal(model.parsePromoOffers([offer])[0].selectedServicesOnly, true);
  assert.deepEqual(model.parsePromoOffers([]), []);
  assert.throws(() => model.parsePromoOffers([{ ...offer, discountType: 'OTHER' }]));

  // Advertisements: active only, HTTPS links only
  const ads = model.parseAdvertisements({ list: [{ _id: id, advertisementTitle: 'a', advertisementLink: 'javascript:x' }, { _id: id, advertisementTitle: 'b', advertisementStatus: 'DRAFT' }, { _id: id, advertisementTitle: 'c', advertisementStatus: 'PUBLISHED' }] });
  assert.deepEqual(ads.map((ad) => [ad.title, ad.link]), [['a', null], ['c', null]]);
  assert.throws(() => model.parseAdvertisements({}));

  assert.deepEqual(model.uniqueValues(['A', null, 'A', 'B']), ['A', 'B']);
  assert.equal(model.topDiscount([{ discountPercent: 0 }]), null);
  assert.equal(model.topDiscount([{ discountPercent: 5 }, { discountPercent: 9 }]).discountPercent, 9);

  // URL rules
  for (const bad of [undefined, 'http://x.test', 'https://u:p@x.test', 'https://x.test?a=1']) {
    assert.throws(() => api.publicApiUrl(bad), api.ApiConfigurationError);
  }
  assert.throws(() => api.publicApiUrl('http://127.0.0.1:9091/graphql'), api.ApiConfigurationError);
  assert.equal(devApi.publicApiUrl('http://127.0.0.1:9091/graphql'), 'http://127.0.0.1:9091/graphql');
  for (const bad of ['http://localhost:9091/graphql', 'http://192.168.1.2:9091/graphql', 'http://127.0.0.1:9091/graphql?token=x']) {
    assert.throws(() => devApi.publicApiUrl(bad), devApi.ApiConfigurationError);
  }
  assert.equal(model.resolveAssetUrl('uploads/a.png', 'https://x.test/backend/'), 'https://x.test/backend/uploads/a.png');
  assert.equal(model.resolveAssetUrl('http://x.test/a.png', 'https://x.test'), null);
  assert.equal(model.resolveAssetUrl('uploads/a.png', ''), null);
  assert.equal(model.formatByline('Dr Ray', 'not-a-date', 'en-US'), 'Dr Ray');

  // Transport: minimal anonymous request, fixed errors
  const requests = [];
  global.fetch = async (url, options) => {
    requests.push({ url, options });
    return { ok: true, json: async () => ({ data: { getServices: page([raw]) } }) };
  };
  assert.equal((await api.fetchList('services', 1, signal())).total, 1);
  assert.equal(requests[0].url, env.EXPO_PUBLIC_API_URL);
  assert.deepEqual(requests[0].options.headers, { 'Content-Type': 'application/json' });
  assert.equal(requests[0].options.credentials, 'omit');
  assert.match(requests[0].options.body, /"page":1,"limit":10,"search":\{\}/);

  global.fetch = reply(null, false);
  await assert.rejects(api.fetchList('doctors', 1, signal()), { message: 'Catalog request failed' });
  global.fetch = reply({ errors: [{ message: 'internal detail' }] });
  await assert.rejects(api.fetchItem('articles', id, signal()), { message: 'Catalog request failed' });
  global.fetch = async () => ({ ok: true, json: async () => { throw new Error('raw detail'); } });
  await assert.rejects(api.fetchList('services', 1, signal()), { message: 'Invalid catalog response' });
  await assert.rejects(api.fetchItem('services', 'bad', signal()), { message: 'Invalid catalog id' });

  // Public assistant requests also leave any native cookie jar out of the request.
  global.fetch = async (_url, options) => {
    assert.equal(options.credentials, 'omit');
    assert.equal(options.headers.Authorization, undefined);
    return { ok: true, json: async () => ({ data: { askHospitalAssistant: { status: 'READY', text: 'Hello' } } }) };
  };
  assert.deepEqual(await assistant.askAssistant('Hello', 'EN', signal()), { ok: true, text: 'Hello' });
  const answer = (value) => assistant.parseReply({ data: { askHospitalAssistant: value } });
  assert.deepEqual(answer({ status: 'READY', text: 'Hi' }), { ok: true, text: 'Hi' });
  assert.deepEqual(answer({ status: 'RATE_LIMITED' }), { ok: false, reason: 'RATE_LIMITED' });
  for (const bad of [{ status: 'READY' }, { status: 'OTHER', text: 'x' }, undefined]) {
    assert.deepEqual(answer(bad), { ok: false, reason: 'UNAVAILABLE' });
  }

  // Timeout and cancellation
  assert.equal(api.REQUEST_TIMEOUT_MS, 15_000);
  const caller = new AbortController();
  const owned = api.createRequestSignal(caller.signal, 1000);
  caller.abort();
  assert.equal(owned.signal.aborted, true);
  owned.dispose();
  const timed = api.createRequestSignal(signal(), 0);
  const disposed = api.createRequestSignal(signal(), 0);
  disposed.dispose();
  await new Promise((resolve) => setTimeout(resolve, 5));
  assert.equal(timed.signal.aborted, true);
  assert.equal(disposed.signal.aborted, false);
  timed.dispose();

  console.log('MOBILE_CATALOG_VERIFIED');
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
