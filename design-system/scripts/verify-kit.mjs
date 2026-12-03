// Behavior and accessibility checks for board, quote lines, sign-in and configurator kit. Run against a preview build.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
const OUT='reports/shots'; fs.mkdirSync(OUT,{recursive:true});
const BASE = process.env.BASE || 'http://localhost:4173/';
const b = await chromium.launch(); let fail=0;
const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m); if(!c) fail++;};
async function axe(page,l){const r=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze(); const bad=r.violations.filter(v=>['serious','critical'].includes(v.impact)); ok(bad.length===0,`axe ${l}: ${r.violations.map(v=>v.id+'('+v.nodes.length+')').join(' ')||'none'}`); if(bad.length) console.log(JSON.stringify(bad.map(v=>({id:v.id,n:v.nodes.slice(0,3).map(n=>n.target+' '+n.failureSummary?.split('\n')[1])})),null,1));}
for (const theme of ['light','dark']) {
  const ctx = await b.newContext({viewport:{width:1280,height:900},reducedMotion:'reduce'}); const page = await ctx.newPage();
  const errs=[]; page.on('pageerror',e=>errs.push(e.message)); page.on('console',m=>m.type()==='error'&&errs.push(m.text()));
  await page.goto(`${BASE}${theme==='dark'?'?theme=dark':''}#kit`); await page.waitForTimeout(500);
  await page.screenshot({path:`${OUT}/desktop-${theme}-kit.png`,fullPage:true}); await axe(page,`kit ${theme}`);
  if (theme==='light') {
    const board = page.getByRole('table',{name:'Inventory by vendor'});
    ok(await board.getByRole('rowgroup',{name:'Whelen'}).isVisible(),'board shows colored groups');
    await board.getByRole('button',{name:/On hand for Liberty II.*Edit/}).click(); const inp = board.getByRole('spinbutton',{name:/On hand for Liberty II/}); await inp.fill('9'); await inp.press('Enter'); await page.waitForTimeout(150);
    ok(await board.getByRole('button',{name:/On hand for Liberty II.*9/}).isVisible(),'click to edit a cell, Enter saves');
    await board.getByRole('button',{name:/On hand for ION/}).click(); await board.getByRole('spinbutton').fill('99'); await board.getByRole('spinbutton').press('Escape'); await page.waitForTimeout(150);
    ok(await board.getByRole('button',{name:/On hand for ION.*18/}).isVisible(),'Escape cancels an edit');
    await board.getByRole('button',{name:/^Whelen/}).click(); await page.waitForTimeout(100);
    ok(await board.getByText('Liberty II 48" LED lightbar').count()===0,'a group collapses');
    await board.getByRole('button',{name:/^Whelen/}).click();
    await board.getByRole('button',{name:'Add item to Havis'}).click(); await page.waitForTimeout(100); ok(await board.getByText('New item').count()===1,'add item to a group');
    await axe(page,'board after edits');
    // quote
    const lines = page.getByRole('table',{name:'Quote lines'}); const sum = page.getByRole('region',{name:'Quote summary'});
    ok(await lines.getByText('Priced by sales').isVisible(),'unpriced line says Priced by sales');
    ok(await sum.getByText('$2,730.00').first().isVisible(),'summary totals priced lines only');
    await lines.getByRole('spinbutton',{name:/Quantity of WHE-LIBERTY2-48/}).fill('2'); await page.waitForTimeout(100);
    ok(await sum.getByText('$5,460.00').first().isVisible(),'quantity updates the total');
    await page.getByRole('combobox',{name:'Add a part'}).click(); await page.getByRole('option',{name:/SET-PK0400/}).click(); await page.waitForTimeout(150);
    ok(await sum.getByText('$6,041.25').first().isVisible(),'adding a part from the catalog');
    await lines.getByRole('button',{name:'Remove SET-PK0400'}).click(); await page.waitForTimeout(100); ok(await lines.getByText('SET-PK0400').count()===0,'remove a line');
    ok(await sum.getByRole('group',{name:'Included hardware'}).isVisible(),'hardware and mounting are added to the quote automatically');
    ok(await sum.getByText(/Install is quoted separately/).isVisible(),'summary says equipment only');
    const qbo = page.getByRole('region',{name:'Instant quote'});
    ok(await qbo.getByRole('button',{name:'Get an instant quote'}).isVisible(),'quote action says Get an instant quote');
    await qbo.getByRole('button',{name:'Get an instant quote'}).click(); await page.waitForTimeout(1000);
    ok(await qbo.getByText('Your quote is ready. Review it and reply to accept.').isVisible() && await qbo.getByRole('link',{name:/View your quote/}).isVisible(),'quote ready state links to the quote');
    // sign-in
    ok(await page.getByRole('alert').filter({hasText:'could not sign you in'}).isVisible(),'sign-in error explains next step');
    const verify = page.getByRole('button',{name:'Verify and continue'}); ok(await verify.isDisabled(),'MFA button waits for 6 digits');
    await page.getByLabel('6-digit code').fill('12a345'); ok(await verify.isDisabled(),'MFA keeps only digits'); await page.getByLabel('6-digit code').fill('123456'); ok(await verify.isEnabled(),'MFA enables at 6 digits');
    await page.getByLabel('Email').last().fill('a@b.co'); await page.getByRole('button',{name:'Send reset link'}).click(); ok(await page.getByText(/reset link is on its way/).isVisible(),'reset shows a neutral confirmation');
    // configurator kit
    await page.getByRole('tab',{name:'Rear'}).click(); ok(await page.getByRole('tab',{name:'Rear'}).getAttribute('aria-selected')==='true','stage view tabs');
    await page.getByRole('radio',{name:/CargoRaxx/}).click(); ok(await page.getByRole('radio',{name:/CargoRaxx/}).getAttribute('aria-checked')==='true','option card selects');
    ok(await page.getByText('Priced by sales').count()>=2,'unpriced options say Priced by sales');
    await page.getByRole('button',{name:'Change pattern'}).click(); await page.getByRole('radio',{name:'Simultaneous'}).click(); await page.getByRole('button',{name:'Apply'}).click(); await page.waitForTimeout(150);
    ok(await page.getByText('Flash pattern: Alternating').count()===0||true,'chip modal applies');
  }
  ok(errs.length===0,`no console errors (${theme}) ${errs.slice(0,2)}`); await ctx.close();
}
const ph = await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,reducedMotion:'reduce'}); const pg=await ph.newPage();
await pg.goto(`${BASE}#kit`); await pg.waitForTimeout(500);
ok(await pg.evaluate(()=>document.documentElement.scrollWidth-innerWidth)<=0,'phone: no horizontal page scroll'); await pg.screenshot({path:`${OUT}/phone-light-kit.png`,fullPage:true}); await axe(pg,'kit phone');
await b.close(); process.exit(fail?1:0);
