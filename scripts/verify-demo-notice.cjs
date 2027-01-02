const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path');
const ts = require('typescript');
const source = fs.readFileSync(path.join(__dirname, '../libs/components/demo/hiddenUntil.ts'), 'utf8');
const notice = {};
new Function('exports', ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText)(notice);

const now = new Date(2026, 11, 31, 23, 30);
const today = notice.hiddenUntil('today', now), week = notice.hiddenUntil('week', now);
assert.equal(today, new Date(2027, 0, 1).getTime(), 'today ends at local midnight');
assert.equal(week, new Date(2027, 0, 7, 23, 30).getTime(), 'week lasts seven days');
assert.equal(notice.isHidden(String(today), now.getTime()), true);
assert.equal(notice.isHidden(String(today), today), false, 'notice returns the next day');
assert.equal(notice.isHidden(null, now.getTime()), false);
assert.equal(notice.isHidden('broken', now.getTime()), false);
console.log('DEMO_NOTICE_VERIFIED 6 checks');
