// Local, synthetic public catalog for Expo Go checks over adb reverse.
// Never forwards requests or accepts patient credentials.
const http = require('node:http');

const pageOne = Array.from({ length: 10 }, (_, index) => service(index + 1));
const pageTwo = Array.from({ length: 4 }, (_, index) => service(index + 11));
const searchServices = Array.from({ length: 11 }, (_, index) => service(index + 1));
const searchDoctors = [
  { _id: 'd'.repeat(24), docFullName: 'QA Doctor One', docSpecialty: 'GENERAL' },
  { _id: 'e'.repeat(24), docFullName: 'QA Doctor Two', docSpecialty: 'GENERAL' },
];
const searchArticles = [
  { _id: 'a'.repeat(24), articleTitle: 'QA Article One', articleContent: '<p>Synthetic public text.</p>' },
  { _id: 'b'.repeat(24), articleTitle: 'QA Article Two', articleContent: '<p>Synthetic public text.</p>' },
];

function service(number) {
  return {
    _id: number.toString(16).padStart(24, '0'),
    serviceTitle: `QA public service ${number}`,
    serviceType: 'CONSULTATION',
    servicePrice: null,
    serviceDiscountPercent: 0,
    serviceImages: [],
  };
}

function send(response, status, body) {
  response.writeHead(status, { 'Content-Type': 'application/json' });
  response.end(JSON.stringify(body));
}

function createPublicCatalogFixture() {
  let rankedPageOneRequests = 0;
  let searchRetryPending = true;
  return http.createServer((request, response) => {
    if (request.method !== 'POST' || request.url !== '/graphql') {
      send(response, 404, {});
      return;
    }
    if (request.headers.authorization || request.headers.cookie) {
      send(response, 400, {});
      return;
    }

    let body = '';
    request.on('data', (chunk) => {
      body += chunk;
      if (body.length > 8192) request.destroy();
    });
    request.on('end', () => {
      let operation;
      try {
        operation = JSON.parse(body);
      } catch {
        send(response, 400, {});
        return;
      }
      const detailKind = [
        ['getService', searchServices],
        ['getDoctor', searchDoctors],
        ['getArticle', searchArticles],
      ].find(([name]) => new RegExp(`\\b${name}\\s*\\(`).test(operation.query));
      if (detailKind) {
        const [field, records] = detailKind;
        const id = operation.variables?.id;
        if (typeof id !== 'string' || !/^[a-f\d]{24}$/i.test(id)) {
          send(response, 400, {});
          return;
        }
        const item = records.find((record) => record._id === id);
        send(response, 200, { data: { [field]: item ?? null } });
        return;
      }
      const input = operation.variables?.input;
      if (typeof operation.query !== 'string' || !Number.isSafeInteger(input?.page)) {
        send(response, 400, {});
        return;
      }
      const searchKind = [
        ['getServices', searchServices],
        ['getDoctors', searchDoctors],
        ['getArticles', searchArticles],
      ].find(([name]) => new RegExp(`\\b${name}\\s*\\(`).test(operation.query));
      const term = input.search?.text;
      if (searchKind && typeof term === 'string' && term.trim()) {
        if (term.toLowerCase() === 'qa retry' && searchRetryPending) {
          searchRetryPending = false;
          send(response, 503, {});
          return;
        }
        const [field, records] = searchKind;
        const matches = records.filter((item) => {
          const title = item.serviceTitle ?? item.docFullName ?? item.articleTitle;
          return title.toLowerCase().includes(term.toLowerCase()) || term.toLowerCase() === 'qa retry';
        });
        const start = (input.page - 1) * 10;
        send(response, 200, { data: { [field]: { list: matches.slice(start, start + 10), metaCounter: [{ total: matches.length }] } } });
        return;
      }
      if (!/\bgetServices\s*\(/.test(operation.query)) {
        send(response, 400, {});
        return;
      }

      if (input.sort !== 'serviceRank') {
        send(response, 200, { data: { getServices: { list: [], metaCounter: [{ total: 0 }] } } });
        return;
      }
      if (input.page === 1 && ++rankedPageOneRequests === 1) {
        send(response, 503, {});
        return;
      }

      const items = input.page === 1 ? pageOne : input.page === 2 ? pageTwo : [];
      const delay = input.page === 2 ? 8000 : 0;
      setTimeout(() => send(response, 200, {
        data: { getServices: { list: items, metaCounter: [{ total: 14 }] } },
      }), delay);
    });
  });
}

if (require.main === module) {
  createPublicCatalogFixture().listen(9091, '127.0.0.1', () => {
    process.stdout.write('Public QA fixture ready on 127.0.0.1:9091\n');
  });
}

module.exports = { createPublicCatalogFixture };
