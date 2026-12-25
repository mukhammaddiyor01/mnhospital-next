// Local, synthetic public catalog for Expo Go checks over adb reverse.
// Never forwards requests or accepts patient credentials.
const http = require('node:http');

const pageOne = Array.from({ length: 10 }, (_, index) => service(index + 1));
const pageTwo = Array.from({ length: 4 }, (_, index) => service(index + 11));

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
      const input = operation.variables?.input;
      if (typeof operation.query !== 'string' || !Number.isSafeInteger(input?.page)) {
        send(response, 400, {});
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
