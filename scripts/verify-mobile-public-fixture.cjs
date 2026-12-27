const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const { createPublicCatalogFixture } = require('./qa-mobile-public-catalog.cjs');

function loadCatalogModule(name, dependency, url) {
  const filename = path.resolve(__dirname, `../apps/mobile/src/features/catalog/${name}.ts`);
  const source = fs.readFileSync(filename, 'utf8');
  const code = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const exports = {};
  new Function('exports', 'require', 'process', '__DEV__', code)(
    exports, () => dependency, { env: { EXPO_PUBLIC_API_URL: url } }, true,
  );
  return exports;
}

async function main() {
  const server = createPublicCatalogFixture();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  try {
    const url = `http://127.0.0.1:${server.address().port}/graphql`;
    const model = loadCatalogModule('catalogModel', undefined, url);
    const api = loadCatalogModule('catalogApi', model, url);
    const signal = () => new AbortController().signal;
    const filter = { order: 'recommended' };

    for (const header of [{ Authorization: 'Bearer synthetic' }, { Cookie: 'qa=synthetic' }]) {
      const rejected = await fetch(url, { method: 'POST', headers: header });
      assert.equal(rejected.status, 400);
    }

    await assert.rejects(api.fetchList('services', 1, signal(), filter), {
      message: 'Catalog request failed',
    });
    const first = await api.fetchList('services', 1, signal(), filter);
    assert.equal(first.items.length, 10);
    assert.equal(first.total, 14);

    const started = Date.now();
    const second = await api.fetchList('services', 2, signal(), filter);
    assert.equal(second.items.length, 4);
    assert.ok(Date.now() - started >= 7500);
    assert.equal(model.mergeById(first.items, second.items).length, 14);

    // The header search uses the same anonymous adapter across all three catalogs.
    for (const [kind, expected] of [['services', 11], ['doctors', 2], ['articles', 2]]) {
      const result = await api.fetchList(kind, 1, signal(), { text: ' QA ' });
      assert.equal(result.total, expected);
      assert.equal(result.items.length, Math.min(expected, 10));
    }
    const searchSecondPage = await api.fetchList('services', 2, signal(), { text: 'QA' });
    assert.equal(searchSecondPage.items.length, 1);
    const empty = await api.fetchList('articles', 1, signal(), { text: 'missing' });
    assert.deepEqual(empty, { items: [], total: 0 });
    for (const kind of ['services', 'doctors', 'articles']) {
      const firstItem = (await api.fetchList(kind, 1, signal(), { text: 'QA' })).items[0];
      const detail = await api.fetchItem(kind, firstItem.id, signal());
      assert.equal(detail.id, firstItem.id);
    }
    await assert.rejects(api.fetchItem('services', 'f'.repeat(24), signal()));
    await assert.rejects(api.fetchList('services', 1, signal(), { text: 'QA retry' }));
    assert.equal((await api.fetchList('services', 1, signal(), { text: 'QA retry' })).total, 11);
    process.stdout.write('MOBILE_PUBLIC_FIXTURE_VERIFIED retry delayed-page cross-catalog-search\n');
  } finally {
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  }
}

main().catch((error) => {
  process.stderr.write(`${error.name}: ${error.message}\n`);
  process.exitCode = 1;
});
