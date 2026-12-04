import fs from 'node:fs';
import path from 'node:path';
import { stripVTControlCharacters } from 'node:util';

const folder = process.argv[2];
if (!folder) {
  console.error('Usage: node scripts/summarize-asm10.mjs <run-directory>');
  process.exit(2);
}
const readJson = name => JSON.parse(fs.readFileSync(path.join(folder, name), 'utf8'));
const report = readJson('group08-results.json');
const metadata = readJson('run.json');
const junit = fs.readFileSync(path.join(folder, 'group08-junit.xml'), 'utf8');
const html = path.join(folder, 'html-report', 'index.html');
if (!fs.existsSync(html) || !fs.statSync(html).size) {
  throw new Error('The HTML report for this run is missing.');
}

const rows = [];
function collect(suite, parentFile) {
  const file = suite.file || parentFile;
  for (const spec of suite.specs ?? []) {
    for (const test of spec.tests ?? []) {
      const source = spec.file || file;
      const member = /(?:^|[/\\])(\d{8})_[^/\\]+_TestScripts/.exec(source)?.[1] ?? 'Other';
      const module = /_(F\d{2}|ASM09)\.spec\.ts$/.exec(source)?.[1] ?? 'Other';
      const run = test.results?.at(-1);
      rows.push({ test, module, member, source, title: spec.title, run });
    }
  }
  for (const child of suite.suites ?? []) collect(child, file);
}
for (const suite of report.suites ?? []) collect(suite, '');

const totals = { Passed: 0, Failed: 0, Skipped: 0, Flaky: 0, 'Not run': 0 };
const byScope = new Map();
const summary = new Map();
function outcome(row) {
  if (!row.run || row.run.status === 'interrupted') return 'Not run';
  if (row.run.status === 'skipped' || row.test.status === 'skipped') return 'Skipped';
  if (row.test.status === 'flaky') return 'Flaky';
  if (row.run.status === 'passed') return 'Passed';
  if (row.run.status === 'failed' || row.run.status === 'timedOut') return 'Failed';
  return 'Not run';
}
function countBy(groups, name, result) {
  if (!groups.has(name)) groups.set(name, { Passed: 0, Failed: 0, Skipped: 0, Flaky: 0, 'Not run': 0 });
  groups.get(name)[result]++;
}
for (const row of rows) {
  row.outcome = outcome(row);
  totals[row.outcome]++;
  const category = row.module === 'ASM09' ? 'ASM09' : row.module === 'Other' ? 'Khác' : 'F01–F15';
  countBy(byScope, category, row.outcome);
  countBy(summary, `${row.member} / ${row.module}`, row.outcome);
}
const junitTotal = Number(/<testsuites\b[^>]*\btests="(\d+)"/.exec(junit)?.[1]);
const stats = report.stats ?? {};
const jsonTotal = ['expected', 'unexpected', 'flaky', 'skipped'].reduce((n, key) => n + Number(stats[key] || 0), 0);
const problems = report.errors ?? [];
if (rows.length !== jsonTotal || rows.length !== junitTotal || !rows.length) {
  throw new Error(`Report totals differ: JSON tree ${rows.length}, JSON stats ${jsonTotal}, JUnit ${junitTotal}.`);
}
const percent = n => rows.length ? (100 * n / rows.length).toFixed(2) + '%' : '–';
const clean = t => stripVTControlCharacters(String(t ?? '')).replace(/\b0\d{9,10}\b/g, '[redacted phone]')
  .replace(/\s+/g, ' ').replace(/\|/g, '\\|').trim();
function detail(row) {
  const error = row.run?.error?.message || row.run?.errors?.[0]?.message;
  return clean(error || row.test.annotations?.filter(x => ['skip', 'fixme', 'blocked'].includes(x.type))
    .map(x => x.description).join(' / ') || row.run?.status || 'No completed attempt');
}
function reason(row, message) {
  if (row.outcome === 'Not run') return 'Chưa hoàn tất';
  if (/\b403\b|\b429\b|captcha|err_(?:internet_disconnected|name_not_resolved|connection_\w+)/i.test(message)) return 'Mạng / môi trường';
  if (/fixture|test phone|test order|thiếu dữ liệu|thiếu cấu hình|\bblocked\b|hết hàng/i.test(message)) return 'Dữ liệu / điều kiện chạy';
  if (/locator\.|waiting for locator|getByRole|strict mode|no visible UI control|không tìm thấy tùy chọn/i.test(message)) return 'UI / locator cần đối chiếu';
  if (/^(?:Error:\s*)?(?:DEFECT )?CANDIDATE:/i.test(message)) return 'Ứng viên defect cần kiểm chứng';
  if (row.outcome === 'Skipped') return 'Điều kiện skip trong spec';
  return 'Assertion cần đối chiếu minh chứng';
}
const executed = totals.Passed + totals.Failed + totals.Flaky;
const executionPassRate = executed ? (100 * totals.Passed / executed).toFixed(2) + '%' : '–';
const lines = [
  '# Group08 — Test Execution Report',
  '',
  `- Run ID: \`${clean(metadata.runId)}\``,
  `- Phạm vi: \`${clean(metadata.scope)}\`. Commit: \`${clean(metadata.commit || 'unknown')}\`.`,
  ...(metadata.grep ? [`- Bộ lọc tên ca: ${clean(metadata.grep)}.`] : []),
  `- Bắt đầu (UTC): ${clean(stats.startTime || metadata.startedAt)}. Chromium, ${metadata.workers} worker, ${metadata.retries} retry.`,
  `- Môi trường: Playwright ${clean(report.config?.version || 'unknown')}, Node.js ${clean(metadata.node || 'unknown')}${metadata.os ? ', ' + clean(metadata.os) : ''}.`,
  `- Thời gian: ${(Number(stats.duration) / 1000).toFixed(1)} giây. Mã thoát Playwright: ${metadata.exitCode ?? 'unknown'}.`,
  `- Thu thập: **${rows.length}**. Passed **${totals.Passed} (${percent(totals.Passed)})**, Failed **${totals.Failed} (${percent(totals.Failed)})**, Skipped **${totals.Skipped}**, Flaky **${totals.Flaky}**, chưa chạy/gián đoạn **${totals['Not run']}**.`,
  `- Pass rate trên ${executed} ca đã chạy: **${executionPassRate}**.`,
  ...(metadata.workingTreeHasChanges ? ['- Lượt chạy có thay đổi cục bộ. Commit chỉ xác định mốc Git, không đại diện toàn bộ file đang chạy.'] : []),
  ...(problems.length ? [`- Playwright có ${problems.length} lỗi ngoài testcase. Xem log và JSON.`] : []),
];
function appendResults(heading, label, groups) {
  lines.push('', `## ${heading}`, '', `| ${label} | Passed | Failed | Skipped | Flaky | Chưa chạy | Tổng |`,
    '|---|---:|---:|---:|---:|---:|---:|');
  for (const [key, value] of [...groups].sort(([a], [b]) => a.localeCompare(b))) {
    const counts = Object.values(value);
    lines.push(`| ${key} | ${counts.join(' | ')} | ${counts.reduce((n, count) => n + count, 0)} |`);
  }
}
appendResults('Theo bộ test', 'Bộ', byScope);
appendResults('Theo thành viên và chức năng', 'MSSV / Bộ', summary);
lines.push('', '## Ca cần kiểm tra', '',
  'Nhóm nguyên nhân dưới đây dựa trên thông báo lần chạy. Dùng ảnh, trace và điều kiện tái hiện để xác nhận. Các ca ASM09 có thể là phép kiểm tra hồi quy cố ý phát hiện lỗi còn tồn tại.',
  '', '| Ca | Trạng thái | Nhóm nguyên nhân sơ bộ | Kết quả ghi nhận |',
  '|---|---|---|---|');
for (const row of rows.filter(row => row.outcome !== 'Passed')) {
  const message = detail(row);
  lines.push(`| ${clean(row.title)} | ${row.outcome} | ${reason(row, message)} | ${message.slice(0, 320)} |`);
}
lines.push('', '## Minh chứng của lượt chạy', '',
  '- [HTML report](html-report/index.html)', '- [JSON](group08-results.json)',
  '- [JUnit XML](group08-junit.xml)', '- [Console log](run.log)', '- [Metadata](run.json)', '');
fs.writeFileSync(path.join(folder, 'GroupSuite_Summary.md'), lines.join('\n'));
console.log(`Verified ${rows.length} tests. ${JSON.stringify(totals)}.`);
