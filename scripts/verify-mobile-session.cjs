const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

const folder = path.resolve(__dirname, '../apps/mobile/src/features/auth');
const load = (name, requireDependency) => {
  const source = fs.readFileSync(path.join(folder, `${name}.ts`), 'utf8');
  const output = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  const exports = {};
  new Function('exports', 'require', output)(exports, requireDependency);
  return exports;
};
const model = load('sessionModel');
const { createSessionController } = load('sessionController', () => model);
const query = load('authorizedQuery', (name) => (name.includes('sessionModel') ? model : {}));
const { parseAccount, updatePhone } = load('accountApi', (name) => (name.includes('sessionModel') ? model : query));
const phone = load('phoneModel');
const registration = load('registrationModel', () => phone);
const registrationApi = load('registrationApi', () => ({
  createRequestSignal: (signal) => ({ signal, dispose: () => {} }),
  publicApiUrl: () => 'https://example.test/graphql',
}));
const booking = load('../booking/bookingModel', () => ({}));
const checkout = load('../booking/checkoutModel', () => ({}));
const records = load('../records/recordsModel', () => ({}));
const social = load('../social/socialModel', () => ({}));
const notices = load('../notifications/notificationModel', () => ({}));
const chat_ = load('../chat/chatModel', () => ({}));

const make = (n, expires = 0) => ({ patientId: 'p', accessToken: `a${n}`, refreshToken: `r${n}`, accessExpiresAt: new Date(expires).toISOString() });
const fail = (reason) => async () => { throw new model.SessionError(reason); };

function setup(overrides = {}, stored = null) {
  const state = { stored, owner: null, refreshes: 0 };
  const api = {
    login: async () => make(1),
    refresh: async () => { state.refreshes += 1; return make(2, 10 * 60_000); },
    logout: async () => {},
    ...overrides.api,
  };
  const storage = {
    read: async () => state.stored,
    write: async (value) => { state.stored = value; },
    clear: async () => { state.stored = null; },
    ...overrides.storage,
  };
  return { state, controller: createSessionController(api, storage, (id) => { state.owner = id; }, () => 0) };
}

async function main() {
  // Responses and status mapping
  assert.equal(model.parseSession(make(1)).patientId, 'p');
  for (const bad of [null, {}, { ...make(1), accessExpiresAt: 'x' }]) assert.throws(() => model.parseSession(bad));
  assert.deepEqual([400, 401, 403, 404, 429, 500].map(model.failureFor),
    ['rejected', 'rejected', 'unavailable', 'disabled', 'throttled', 'unavailable']);
  assert.equal(phone.preparePhone('010-1234-5678'), '01012345678');
  assert.equal(phone.preparePhone('+82 (10) 1234 5678'), '+821012345678');
  assert.equal(phone.preparePhone('123'), null);
  const registrationForm = { fullName: '  Patient Name  ', phone: '+82 (10) 1234 5678', nick: '  patient1  ', password: 'private123' };
  assert.deepEqual(registration.prepareRegistration(registrationForm).input, {
    memberFullName: 'Patient Name', memberPhone: '+821012345678', memberNick: 'patient1', memberPassword: 'private123',
  });
  for (const [field, value, issue] of [
    ['fullName', 'a', 'fullName'], ['phone', '123', 'phone'],
    ['nick', 'ab', 'nick'], ['password', 'short', 'password'],
  ]) assert.equal(registration.prepareRegistration({ ...registrationForm, [field]: value }).issue, issue);
  const originalFetch = globalThis.fetch;
  const registrationInput = registration.prepareRegistration(registrationForm).input;
  try {
    let calls = 0;
    globalThis.fetch = async (url, options) => {
      calls += 1;
      assert.equal(url, 'https://example.test/graphql');
      assert.equal(options.credentials, 'omit');
      assert.equal(options.headers['Apollo-Require-Preflight'], 'true');
      const body = JSON.parse(options.body);
      assert.deepEqual(body.variables, { input: registrationInput });
      assert.deepEqual(Object.keys(body.variables.input).sort(), ['memberFullName', 'memberNick', 'memberPassword', 'memberPhone']);
      return { ok: true, json: async () => ({ data: { signup: { _id: 'patient-id' } } }) };
    };
    await registrationApi.registerPatient(registrationInput, new AbortController().signal);
    assert.equal(calls, 1);
    globalThis.fetch = async () => ({ ok: true, json: async () => ({ errors: [{ message: 'private backend detail' }] }) });
    await assert.rejects(registrationApi.registerPatient(registrationInput, new AbortController().signal),
      { message: 'Registration not confirmed' });
  } finally {
    globalThis.fetch = originalFetch;
  }

  // Concurrent callers share one rotation and the new pair is stored
  let run = setup();
  await run.controller.login('nick', 'secret');
  assert.equal(run.state.owner, 'p');
  assert.deepEqual(await Promise.all([run.controller.accessToken(), run.controller.accessToken()]), ['a2', 'a2']);
  assert.equal(run.state.refreshes, 1);
  assert.equal(run.state.stored.refreshToken, 'r2');
  await assert.rejects(run.controller.accessTokenFor('another-patient'), { reason: 'rejected' });
  assert.equal(await run.controller.accessTokenFor('p'), 'a2');
  await run.controller.expireIfPatient('another-patient');
  assert.equal(run.state.owner, 'p');

  // A late rejection from the previous patient must not sign out the new patient.
  run = setup({ api: { login: async (nick) => ({ ...make(1, 10 * 60_000), patientId: nick }) } });
  await run.controller.login('first-patient', 'secret');
  await run.controller.login('second-patient', 'secret');
  await run.controller.expireIfPatient('first-patient');
  assert.equal(run.state.owner, 'second-patient');
  assert.equal(await run.controller.accessTokenFor('second-patient'), 'a1');
  await assert.rejects(run.controller.accessTokenFor('first-patient'), { reason: 'rejected' });

  // Account replacement cannot start login while the old credential cannot be deleted.
  let clearAllowed = true;
  let loginCalls = 0;
  run = setup({
    api: {
      login: async (nick) => {
        loginCalls += 1;
        return { ...make(1, 10 * 60_000), patientId: nick };
      },
    },
    storage: {
      clear: async () => {
        if (!clearAllowed) throw new Error('temporarily locked');
        run.state.stored = null;
      },
    },
  });
  await run.controller.login('first', 'secret');
  clearAllowed = false;
  await assert.rejects(run.controller.login('second', 'secret'), { reason: 'unavailable' });
  assert.equal(run.state.owner, 'first');
  assert.equal(run.state.stored.patientId, 'first');
  assert.equal(await run.controller.accessTokenFor('first'), 'a1');
  assert.equal(loginCalls, 1);
  clearAllowed = true;
  await run.controller.login('second', 'secret');
  assert.equal(run.state.owner, 'second');
  assert.equal(run.state.stored.patientId, 'second');
  assert.equal(loginCalls, 2);

  // A signed-out retry must also avoid login if an unread old credential cannot be cleared.
  let attemptedLogin = false;
  run = setup({
    api: { login: async () => { attemptedLogin = true; return make(2); } },
    storage: { clear: async () => { throw new Error('temporarily locked'); } },
  }, make(1));
  await assert.rejects(run.controller.login('new', 'secret'), { reason: 'unavailable' });
  assert.equal(attemptedLogin, false);
  assert.equal(run.state.owner, null);
  assert.equal(run.state.stored.refreshToken, 'r1');

  // Rejected clears the session; a temporary failure keeps it
  run = setup({ api: { refresh: fail('rejected') } }, make(1));
  await assert.rejects(run.controller.restore());
  assert.equal(run.state.stored, null);
  run = setup({ api: { refresh: fail('unavailable') } }, make(1));
  await assert.rejects(run.controller.restore());
  assert.equal(run.state.stored.refreshToken, 'r1');
  assert.equal(run.state.owner, null);

  // A rejected credential stays hidden when deletion fails; retry deletes it without refreshing again.
  let cleanupAllowed = false;
  let rejectedRefreshes = 0;
  run = setup({
    api: { refresh: async () => { rejectedRefreshes += 1; throw new model.SessionError('rejected'); } },
    storage: {
      clear: async () => {
        if (!cleanupAllowed) throw new Error('temporarily locked');
        run.state.stored = null;
      },
    },
  }, make(1));
  await assert.rejects(run.controller.restore(), { reason: 'unavailable' });
  assert.equal(run.state.owner, null);
  assert.equal(run.state.stored.refreshToken, 'r1');
  await assert.rejects(run.controller.accessToken(), { reason: 'rejected' });
  await assert.rejects(run.controller.restore(), { reason: 'unavailable' });
  assert.equal(rejectedRefreshes, 1);
  cleanupAllowed = true;
  await run.controller.restore();
  assert.equal(run.state.stored, null);
  assert.equal(run.state.owner, null);
  assert.equal(rejectedRefreshes, 1);

  // A transient SecureStore read failure is retryable and does not erase credentials.
  run = setup({ storage: { read: async () => { throw new Error('temporarily locked'); } } }, make(1));
  await assert.rejects(run.controller.restore(), { reason: 'unavailable' });
  assert.equal(run.state.stored.refreshToken, 'r1');
  assert.equal(run.state.owner, null);
  assert.equal(run.state.refreshes, 0);

  // A credential that cannot be saved is not used
  run = setup({ storage: { write: async () => { throw new Error('full'); } } });
  await assert.rejects(run.controller.login('nick', 'secret'));
  assert.equal(run.state.owner, null);
  await assert.rejects(run.controller.accessToken());

  // A refresh that finishes after logout is ignored; logout works offline
  let release;
  run = setup({ api: { refresh: () => new Promise((resolve) => { release = resolve; }), logout: fail('unavailable') } });
  await run.controller.login('nick', 'secret');
  const late = run.controller.accessTokenFor('p');
  await run.controller.logout();
  release(make(9, 10 * 60_000));
  await assert.rejects(late);
  assert.equal(run.state.stored, null);
  assert.equal(run.state.owner, null);

  // Failed local deletion cannot report a successful sign-out or lose the retry path.
  let allowClear = true;
  let revocations = 0;
  run = setup({
    api: {
      login: async () => make(3, 10 * 60_000),
      logout: async () => { revocations += 1; },
    },
    storage: {
      clear: async () => {
        if (!allowClear) throw new Error('temporarily locked');
        run.state.stored = null;
      },
    },
  });
  await run.controller.login('nick', 'secret');
  allowClear = false;
  await assert.rejects(run.controller.logout(), { reason: 'unavailable' });
  assert.equal(run.state.owner, 'p');
  assert.equal(run.state.stored.refreshToken, 'r3');
  assert.equal(await run.controller.accessTokenFor('p'), 'a3');
  assert.equal(revocations, 0);
  allowClear = true;
  await run.controller.logout();
  assert.equal(run.state.owner, null);
  assert.equal(run.state.stored, null);
  assert.equal(revocations, 1);

  // A pending refresh belongs to its original patient, even after account switch.
  const pendingRefreshes = [];
  run = setup({ api: {
    login: async (nick) => ({ ...make(1), patientId: nick }),
    refresh: (current) => new Promise((resolve) => pendingRefreshes.push({ patientId: current.patientId, resolve })),
  } });
  await run.controller.login('first', 'secret');
  const firstAccess = run.controller.accessTokenFor('first');
  const firstGenericAccess = run.controller.accessToken();
  await run.controller.login('second', 'secret');
  const secondAccess = run.controller.accessTokenFor('second');
  assert.deepEqual(pendingRefreshes.map((item) => item.patientId), ['first', 'second']);
  pendingRefreshes[0].resolve({ ...make(2, 10 * 60_000), patientId: 'first' });
  await assert.rejects(firstAccess, { reason: 'rejected' });
  await assert.rejects(firstGenericAccess, { reason: 'rejected' });
  const secondConcurrentAccess = run.controller.accessTokenFor('second');
  assert.equal(pendingRefreshes.length, 2);
  pendingRefreshes[1].resolve({ ...make(3, 10 * 60_000), patientId: 'second' });
  assert.deepEqual(await Promise.all([secondAccess, secondConcurrentAccess]), ['a3', 'a3']);
  assert.equal(run.state.owner, 'second');
  assert.equal(run.state.stored.patientId, 'second');

  // A stale storage write must not delete the credential saved by a new login.
  let releaseOldWrite;
  let oldWriteStarted;
  const oldWriteReady = new Promise((resolve) => { oldWriteStarted = resolve; });
  const oldWriteGate = new Promise((resolve) => { releaseOldWrite = resolve; });
  const storageOrder = [];
  run = setup({
    api: {
      login: async (nick) => ({ ...make(3, 10 * 60_000), patientId: nick }),
      refresh: async () => ({ ...make(2, 10 * 60_000), patientId: 'first' }),
    },
    storage: {
      write: async (value) => {
        if (value.patientId === 'first') { oldWriteStarted(); await oldWriteGate; }
        storageOrder.push(`write:${value.patientId}`);
        run.state.stored = value;
      },
      clear: async () => { storageOrder.push('clear'); run.state.stored = null; },
    },
  }, { ...make(1), patientId: 'first' });
  const staleRestore = run.controller.restore();
  await oldWriteReady;
  const replacementLogin = run.controller.login('second', 'secret');
  await new Promise((resolve) => setImmediate(resolve));
  releaseOldWrite();
  await assert.rejects(staleRestore, { reason: 'rejected' });
  await replacementLogin;
  assert.deepEqual(storageOrder, ['write:first', 'clear', 'write:second']);
  assert.equal(run.state.stored.patientId, 'second');
  assert.equal(run.state.owner, 'second');

  // A restore read started before login must not clear the new patient's view.
  let releaseOldRead;
  const oldReadGate = new Promise((resolve) => { releaseOldRead = resolve; });
  run = setup({
    api: { login: async () => ({ ...make(4, 10 * 60_000), patientId: 'second' }) },
    storage: { read: () => oldReadGate },
  });
  const oldRestore = run.controller.restore();
  await new Promise((resolve) => setImmediate(resolve));
  const currentLogin = run.controller.login('second', 'secret');
  await new Promise((resolve) => setImmediate(resolve));
  releaseOldRead(null);
  await Promise.all([oldRestore, currentLogin]);
  assert.equal(run.state.owner, 'second');
  assert.equal(run.state.stored.patientId, 'second');

  // A failed read from a stale restore cannot replace the newer login's state.
  let failOldRead;
  const failedOldReadGate = new Promise((_, reject) => { failOldRead = reject; });
  run = setup({
    api: { login: async () => ({ ...make(5, 10 * 60_000), patientId: 'second' }) },
    storage: { read: () => failedOldReadGate },
  });
  const failedRestore = run.controller.restore();
  await new Promise((resolve) => setImmediate(resolve));
  const newerLogin = run.controller.login('second', 'secret');
  await new Promise((resolve) => setImmediate(resolve));
  failOldRead(new Error('temporarily locked'));
  await Promise.all([failedRestore, newerLogin]);
  assert.equal(run.state.owner, 'second');
  assert.equal(run.state.stored.patientId, 'second');

  // Account response
  const data = { getMyMemberProfile: { memberNick: 'n' }, getMyAppointments: { list: [], metaCounter: [] } };
  assert.equal(parseAccount({ data }).name, 'n');
  assert.throws(() => parseAccount({ errors: [{ code: 'UNAUTHENTICATED' }], data: null }), { reason: 'rejected' });
  assert.throws(() => parseAccount({ data: null, errors: [{}] }), { reason: 'unavailable' });
  query.authorizedQuery = async (_token, operation, variables) => {
    assert.match(operation, /updateMember\(input:/);
    assert.deepEqual(variables, { input: { _id: 'patient', memberPhone: '01012345678' } });
    return { updateMember: { memberPhone: '01012345678' } };
  };
  await updatePhone('token', 'patient', '01012345678');
  query.authorizedQuery = async () => ({ updateMember: { memberPhone: 'other' } });
  await assert.rejects(updatePhone('token', 'patient', '01012345678'), { reason: 'unavailable' });

  // Booking rules
  assert.equal(booking.clinicMonth(Date.parse('2026-11-30T16:00:00Z')), '2026-12');
  assert.deepEqual([booking.shiftMonth('2026-12', 1), booking.shiftMonth('2027-01', -1)], ['2027-01', '2026-12']);
  assert.deepEqual(booking.parseDates({ dates: ['2026-12-01'] }), ['2026-12-01']);
  assert.throws(() => booking.parseDates({ dates: ['soon'] }));
  assert.throws(() => booking.parseSlots([{ startsAt: 'x' }]));
  assert.throws(() => booking.parseOrder({ _id: 'a', orderCode: 'b', bookingOrderTotalAmount: '5' }));
  assert.ok(booking.requestKey(Date.now(), () => 0).length >= 8 && booking.requestKey(Date.now()).length <= 100);

  // Checkout states follow the website
  const raw = (payments = [], appointments = [], order = {}) => checkout.parseCheckout({
    order: { _id: 'o', bookingOrderStatus: 'PENDING', pricingVersion: 1, bookingOrderTotalAmount: 10,
      bookingOrderItems: [{ serviceId: 's', doctorId: 'd', servicePrice: '10' }], ...order },
    payments, appointments,
  });
  const pay = (paymentProvider, paymentStatus) => ({ serviceId: 's', doctorId: 'd', paymentProvider, paymentStatus });
  const view = (...args) => checkout.checkoutState(raw(...args), 0);
  assert.deepEqual([view().canChoose, view().canPromo, view().booked], [true, true, false]);
  const cash = view([pay('CASH', 'PENDING')], [{ appointmentStatus: 'PENDING' }]);
  assert.deepEqual([cash.canChoose, cash.canPromo, cash.booked], [false, false, true]);
  assert.equal(view([pay('EXIMBAY', 'PENDING')]).canChoose, false);
  assert.equal(view([pay('EXIMBAY', 'FAILED')]).canChoose, true);
  assert.equal(view([], [], { bookingOrderStatus: 'CANCELLED' }).canChoose, false);
  assert.equal(view().canCancel, true);
  assert.equal(view([], [], { bookingOrderStatus: 'CANCELLED' }).canCancel, false);
  assert.throws(() => raw([], [], { bookingOrderTotalAmount: '10' }));
  assert.ok(checkout.validPromoCode('SALE_10') && !checkout.validPromoCode('no'));

  // Records: newest-first becomes oldest-first, sides come from the sender type
  const chat = records.parseMessages({ list: [{ _id: '2', senderType: 'DOCTOR', messageContent: 'b' }, { _id: '1', senderType: 'PATIENT', messageContent: 'a' }] });
  assert.deepEqual(chat.map((item) => [item.id, item.mine]), [['1', true], ['2', false]]);
  assert.deepEqual(chat.map((item) => item.unread), [false, true]);
  assert.equal(records.parseMessages({ list: [{ _id: '3', senderType: 'DOCTOR', readAt: 'x' }] })[0].unread, false);
  assert.equal(records.parseConversation({ _id: 'c', participants: [{ participantType: 'PATIENT', displayName: 'me' }, { participantType: 'DOCTOR', displayName: 'Dr' }] }).name, 'Dr');
  assert.equal(records.parseReports({ list: [{ _id: 'r', docReportDiagnosis: ' ' }] })[0].diagnosis, null);
  assert.throws(() => records.parseReports({}));
  assert.throws(() => records.parseMessages({ list: [{}] }));

  // Comments hide non-active entries; like and follow state default to off
  assert.deepEqual(social.parseComments({ list: [{ _id: 'a', commentStatus: 'DELETE' }, { _id: 'b', commentContent: 'x', memberData: { memberNick: 'n' } }] }).map((item) => [item.id, item.author]), [['b', 'n']]);
  assert.deepEqual(social.parseMine({}), { liked: false, following: false });
  assert.equal(social.parseMine({ meLiked: [{ myFavorite: true }] }).liked, true);
  assert.throws(() => social.parseComments(null));

  const parsed = notices.parseNotices({ list: [{ _id: 'a', notificationStatus: 'UNREAD' }, { _id: 'b', notificationStatus: 'ARCHIVED' }] });
  assert.deepEqual(parsed.map((item) => [item.id, item.unread]), [['a', true]]);
  assert.throws(() => notices.parseNotices({}));

  // Public chat frames
  assert.equal(chat_.chatUrl('https://x.test/backend/graphql'), 'wss://x.test/');
  assert.equal(chat_.chatUrl('https://x.test/graphql?token=example#fragment'), 'wss://x.test/');
  assert.throws(() => chat_.chatUrl('http://x.test'));
  const one = { id: '1', text: 't', name: 'n', createdAt: '2' };
  assert.equal(chat_.parsePacket(JSON.stringify({ event: 'getMessages', list: [one, {}] })).list.length, 1);
  assert.equal(chat_.parsePacket('nope'), null);
  assert.deepEqual(chat_.mergeMessages([one], [{ ...one, id: '0', createdAt: '1' }, one]).map((item) => item.id), ['0', '1']);

  assert.deepEqual(records.parsePayments({ list: [{ _id: 'p', paymentAmount: 5, paymentStatus: 'PAID' }] }).map((item) => [item.amount, item.status]), [[5, 'PAID']]);
  assert.equal(records.parsePayments({ list: [{ _id: 'p' }] })[0].amount, null);

  console.log('MOBILE_SESSION_VERIFIED');
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
