// Verification loop: every reference view in light + dark, at desktop and phone widths.
// Screenshots + axe-core (WCAG 2.2 AA) + behavior checks. Exits non-zero on any serious/critical violation.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
const BASE = process.env.BASE || 'http://localhost:4173/';
const views = ['system', 'polish', 'hub', 'catalog', 'review', 'record', 'documents', 'reports', 'integrations', 'states', 'batch1', 'vendor', 'configurator', 'website', 'shell', 'portal', 'kit'];
fs.mkdirSync('reports/shots', { recursive: true });
const browser = await chromium.launch();
const results = []; let blocking = 0;
async function axe(page, label) {
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
  const v = r.violations.map((x) => ({ id: x.id, impact: x.impact, n: x.nodes.length, help: x.help, sample: x.nodes.slice(0, 2).map((n) => n.target.join(' ') + ' :: ' + (n.failureSummary || '').split('\n')[1]) }));
  const bad = v.filter((x) => ['serious', 'critical'].includes(x.impact)); blocking += bad.length;
  results.push({ label, violations: v }); console.log(`${bad.length ? 'FAIL' : 'ok  '} ${label}: ${v.length ? v.map((x) => `${x.id}(${x.impact},${x.n})`).join(' ') : 'no violations'}`);
}
for (const [w, h, tag] of [[1440, 900, 'desktop'], [390, 844, 'phone']]) {
  for (const theme of ['light', 'dark']) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: tag === 'desktop' ? 1 : 2, reducedMotion: 'reduce' }); const page = await ctx.newPage();
    const errors = []; page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    for (const v of views) {
      if (['configurator', 'website'].includes(v) && theme === 'light') { await page.goto(`${BASE}?light#${v}`); } else await page.goto(`${BASE}${theme === 'dark' ? '?theme=dark' : ''}#${v}`);
      await page.waitForTimeout(400);
      if (tag === 'desktop' || ['hub', 'configurator', 'review', 'website', 'catalog'].includes(v)) await page.screenshot({ path: `reports/shots/${tag}-${theme}-${v}.png`, fullPage: tag === 'desktop' && v === 'system' ? false : false });
      const sw = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      if (sw > 0) { blocking++; console.log(`FAIL ${tag}/${theme}/${v}: horizontal overflow ${sw}px`); }
      if (tag === 'desktop') await axe(page, `${tag}/${theme}/${v}`);
    }
    if (errors.length) { blocking++; console.log(`FAIL console errors (${tag}/${theme}):`, [...new Set(errors)].slice(0, 5)); }
    await ctx.close();
  }
}
// Behavior checks (light, desktop)
const ctx2 = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }); const page = await ctx2.newPage();
await page.goto(`${BASE}#system`); await page.waitForTimeout(300);
await page.getByRole('button', { name: 'Archive SKUs' }).click(); await page.waitForTimeout(250);
await axe(page, 'alert-dialog open');
await page.screenshot({ path: 'reports/shots/desktop-light-alertdialog.png' });
const focusInDialog = await page.evaluate(() => !!document.activeElement.closest('[role=alertdialog]'));
console.log(`${focusInDialog ? 'ok  ' : 'FAIL'} alert dialog traps focus`); if (!focusInDialog) blocking++;
await page.keyboard.press('Escape');
await page.getByRole('combobox').first().click(); await page.keyboard.type('fed'); await page.keyboard.press('Enter'); await page.waitForTimeout(200);
const picked = await page.getByRole('combobox').first().innerText(); const okCombo = picked.includes('Federal Signal');
console.log(`${okCombo ? 'ok  ' : 'FAIL'} combobox type-to-filter picks "${picked}"`); if (!okCombo) blocking++;
await page.goto(`${BASE}#review`); await page.waitForTimeout(300);
await page.getByRole('button', { name: /^WHE-LIBERTY2-48/ }).first().focus();
await page.keyboard.press('j'); await page.keyboard.press('a'); await page.waitForTimeout(400);
const pending = await page.locator('ul[aria-label="pending price changes"] > li').count();
console.log(`${pending === 4 ? 'ok  ' : 'FAIL'} approval queue j then a approves one row (pending now ${pending})`); if (pending !== 4) blocking++;
await page.screenshot({ path: 'reports/shots/desktop-light-review-after-approve.png' });
await page.keyboard.press('r'); await page.waitForTimeout(250);
const dlg = await page.getByRole('dialog').isVisible(); console.log(`${dlg ? 'ok  ' : 'FAIL'} r opens reject-reason dialog`); if (!dlg) blocking++;
await axe(page, 'reject dialog open');
await page.goto(`${BASE}#catalog`); await page.waitForTimeout(300);
// Filter token bar: seeded "Vendor is any of Whelen, Code 3" -> 4 rows; arrows rove; Backspace removes; add via popover.
const rowsSeed = await page.locator('tbody tr').count(); const okSeed = rowsSeed === 4;
console.log(`${okSeed ? 'ok  ' : 'FAIL'} filter bar seed filters table to 4 rows (${rowsSeed})`); if (!okSeed) blocking++;
await page.getByRole('button', { name: /^Operator:/ }).first().focus(); await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowRight');
const roved = await page.evaluate(() => document.activeElement.getAttribute('aria-label')); const okRove = /^Remove Vendor/.test(roved || '');
console.log(`${okRove ? 'ok  ' : 'FAIL'} filter bar arrow keys rove to remove button (${roved})`); if (!okRove) blocking++;
await page.keyboard.press('Backspace'); await page.waitForTimeout(150);
const rowsAll = await page.locator('tbody tr').count(); const okRemove = rowsAll === 8;
console.log(`${okRemove ? 'ok  ' : 'FAIL'} Backspace removes token, table back to page of 8 (${rowsAll})`); if (!okRemove) blocking++;
await page.getByRole('button', { name: 'Filter', exact: true }).click(); await page.waitForTimeout(150);
await page.keyboard.type('stock'); await page.keyboard.press('Enter'); await page.waitForTimeout(100);
await page.keyboard.type('low'); await page.keyboard.press('Enter'); await page.waitForTimeout(200);
const rowsLow = await page.locator('tbody tr').count(); const okAdd = rowsLow === 2;
console.log(`${okAdd ? 'ok  ' : 'FAIL'} keyboard-only add filter "Stock is Low stock" -> 2 rows (${rowsLow})`); if (!okAdd) blocking++;
await axe(page, 'catalog with filter');
await page.screenshot({ path: 'reports/shots/desktop-light-catalog-filtered.png' });
await page.getByRole('button', { name: 'Clear all' }).click(); await page.waitForTimeout(150);
await page.getByRole('checkbox', { name: 'Select all rows' }).click(); await page.waitForTimeout(150);
const bulk = await page.getByText('8 selected').isVisible(); console.log(`${bulk ? 'ok  ' : 'FAIL'} data table select-all shows bulk bar`); if (!bulk) blocking++;
await page.screenshot({ path: 'reports/shots/desktop-light-catalog-selected.png' });
// Documents: selecting a card swaps the filter bar for the bulk bar
await page.goto(`${BASE}#documents`); await page.waitForTimeout(300);
await page.getByRole('checkbox', { name: /^Select Whelen dealer price file/ }).click(); await page.waitForTimeout(150);
const docBulk = await page.getByText('1 selected').isVisible(); console.log(`${docBulk ? 'ok  ' : 'FAIL'} document grid select shows bulk actions`); if (!docBulk) blocking++;
await axe(page, 'documents with selection');
// Record images: open lightbox, ArrowRight moves to image 2
await page.goto(`${BASE}#record`); await page.waitForTimeout(300);
await page.getByRole('tab', { name: 'Images' }).click(); await page.waitForTimeout(150);
await page.getByRole('button', { name: 'Open Front, lit red/blue' }).click(); await page.waitForTimeout(250);
await page.keyboard.press('ArrowRight'); await page.waitForTimeout(150);
const lbTitle = await page.getByRole('dialog').getByRole('heading').innerText(); const okLb = lbTitle === 'Front, unlit';
console.log(`${okLb ? 'ok  ' : 'FAIL'} media lightbox ArrowRight goes to next image (${lbTitle})`); if (!okLb) blocking++;
await axe(page, 'media lightbox open');
await page.keyboard.press('Escape');
// Integrations: response Headers tab
await page.goto(`${BASE}#integrations`); await page.waitForTimeout(300);
await page.getByRole('region', { name: 'Response' }).getByRole('tab', { name: 'Headers' }).click(); await page.waitForTimeout(150);
const hdr = await page.getByRole('region', { name: 'Response' }).getByText('content-type').isVisible();
console.log(`${hdr ? 'ok  ' : 'FAIL'} request inspector switches to response headers`); if (!hdr) blocking++;
// States view: loading table is aria-busy, error offers retry, 500-row stress table pages, pickers work by keyboard.
await page.goto(`${BASE}#states`); await page.reload(); await page.waitForTimeout(400);
await page.getByRole('button', { name: 'Loading', exact: true }).click(); await page.waitForTimeout(150);
const busy = await page.locator('table[aria-busy=true]').count(); console.log(`${busy === 1 ? 'ok  ' : 'FAIL'} loading table is aria-busy`); if (busy !== 1) blocking++;
await axe(page, 'states loading');
await page.getByRole('button', { name: 'Error', exact: true }).first().click(); await page.waitForTimeout(150);
const alertTxt = await page.getByRole('alert').first().innerText(); const okErr = /Could not load SKUs/.test(alertTxt);
console.log(`${okErr ? 'ok  ' : 'FAIL'} error state announces itself (role=alert)`); if (!okErr) blocking++;
await axe(page, 'states error');
await page.getByRole('button', { name: 'Try again' }).first().click(); await page.waitForTimeout(150);
await page.getByRole('button', { name: '500 rows, long names' }).click(); await page.waitForTimeout(200);
const pager = await page.getByText(/^1–8 of 500$/).isVisible(); console.log(`${pager ? 'ok  ' : 'FAIL'} stress table pages 500 rows`); if (!pager) blocking++;
await axe(page, 'states stress');
await page.screenshot({ path: 'reports/shots/desktop-light-states.png', fullPage: true });
await page.getByLabel('Install date').click(); await page.waitForTimeout(200);
await page.keyboard.press('ArrowRight'); await page.keyboard.press('Enter'); await page.waitForTimeout(200);
const dtxt = await page.getByLabel('Install date').first().textContent();
const okDate = /\d{4}/.test(dtxt); console.log(`${okDate ? 'ok  ' : 'FAIL'} date picker: arrow + Enter selects a date (${dtxt})`); if (!okDate) blocking++;
await page.getByLabel('Report range').click(); await page.waitForTimeout(200);
await axe(page, 'date range open');
await page.getByRole('button', { name: 'Last 7 days' }).click(); await page.waitForTimeout(200);
const rtxt = await page.getByLabel('Report range').first().textContent(); const okRange = /–/.test(rtxt);
console.log(`${okRange ? 'ok  ' : 'FAIL'} date range preset fills the range (${rtxt})`); if (!okRange) blocking++;
const ms = page.getByRole('combobox', { name: /Vendors/ }); const chips0 = (await ms.innerText()).includes('+1 more');
console.log(`${chips0 ? 'ok  ' : 'FAIL'} multi-select collapses extra chips to "+1 more"`); if (!chips0) blocking++;
await ms.focus(); await page.keyboard.press('Backspace'); await page.waitForTimeout(150);
const chips1 = !(await ms.innerText()).includes('more'); console.log(`${chips1 ? 'ok  ' : 'FAIL'} multi-select Backspace removes last chip`); if (!chips1) blocking++;
await ms.click(); await page.waitForTimeout(150); await page.keyboard.type('ric'); await page.keyboard.press('Enter'); await page.waitForTimeout(150);
const picked2 = (await ms.innerText()).includes('+1 more'); console.log(`${picked2 ? 'ok  ' : 'FAIL'} multi-select type-to-filter adds Ricochet`); if (!picked2) blocking++;
await axe(page, 'multi-select open');
await page.keyboard.press('Escape');
// Quote request: empty submit shows errors and focuses the first invalid field
await page.goto(`${BASE}?theme=dark#website`); await page.reload(); await page.waitForTimeout(400);
await page.getByRole('button', { name: 'Send request' }).click(); await page.waitForTimeout(200);
const qFocus = await page.evaluate(() => document.activeElement?.labels?.[0]?.textContent || ''); const nErr = await page.locator('form [role=alert]').count();
const okQuote = qFocus.startsWith('Agency') && nErr === 4;
console.log(`${okQuote ? 'ok  ' : 'FAIL'} quote form: 4 errors, focus on Agency (${nErr}, "${qFocus}")`); if (!okQuote) blocking++;
await axe(page, 'website quote errors');
await page.screenshot({ path: 'reports/shots/desktop-dark-website-quote-errors.png', fullPage: true });
// keyboard-only: Tab reaches skip link first in the app shell
await page.goto(`${BASE}#hub`); await page.reload(); await page.waitForTimeout(300); await page.keyboard.press('Tab');
const first = await page.evaluate(() => document.activeElement.textContent.trim()); const okSkip = first === 'Skip to content';
console.log(`${okSkip ? 'ok  ' : 'FAIL'} first Tab lands on skip link (${first})`); if (!okSkip) blocking++;
await browser.close();
fs.writeFileSync('reports/axe.json', JSON.stringify(results, null, 1));
console.log(blocking ? `\n${blocking} blocking issues` : '\nAll checks pass'); process.exit(blocking ? 1 : 0);
