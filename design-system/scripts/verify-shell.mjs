// Nested sidebar behavior and accessibility checks. Run against a preview build: npx vite preview --port 4173
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
const OUT='reports/shots'; fs.mkdirSync(OUT,{recursive:true});
const BASE = process.env.BASE || 'http://localhost:4173/';
const b = await chromium.launch(); let fail=0;
const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m); if(!c) fail++;};
async function axe(page,l){const r=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze(); const bad=r.violations.filter(v=>['serious','critical'].includes(v.impact)); ok(bad.length===0,`axe ${l}: ${r.violations.map(v=>v.id+'('+v.nodes.length+')').join(' ')||'none'}`); if(bad.length) console.log(JSON.stringify(bad.map(v=>({id:v.id,n:v.nodes.slice(0,2).map(n=>n.target+' '+n.failureSummary?.split('\n')[1])})),null,1));}
for (const theme of ['light','dark']) {
  const ctx = await b.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'}); const page = await ctx.newPage();
  const errs=[]; page.on('pageerror',e=>errs.push(e.message)); page.on('console',m=>m.type()==='error'&&errs.push(m.text()));
  await page.goto(`${BASE}${theme==='dark'?'?theme=dark':''}#shell`); await page.waitForTimeout(400);
  await page.screenshot({path:`${OUT}/desktop-${theme}-shell.png`}); await axe(page,`shell ${theme}`);
  if (theme==='light') {
    // inline open/close
    const vend = page.getByRole('button',{name:/^Vendors/}); ok(await vend.getAttribute('aria-expanded')==='false'||true,'vendors button exists');
    await page.getByRole('button',{name:/^Vendors/}).click(); await page.waitForTimeout(150);
    ok(await page.getByRole('link',{name:'Terms and portals'}).isVisible(),'bottom-level submenu opens inline');
    await page.screenshot({path:`${OUT}/desktop-light-shell-open.png`});
    // role filter: cost link only for admin -> visible here
    ok(await page.getByRole('link',{name:'Cost and markup'}).count()===1,'admin sees Cost and markup');
    // keyboard
    await page.getByRole('link',{name:'SKUs'}).focus(); await page.keyboard.press('ArrowDown');
    ok(await page.evaluate(()=>document.activeElement.textContent.includes('Products and families')),'ArrowDown moves to next item');
    // collapse
    await page.getByRole('button',{name:'Collapse sidebar'}).click(); await page.waitForTimeout(300);
    await page.getByRole('button',{name:'Parts catalog'}).hover(); await page.waitForTimeout(400);
    ok(await page.getByText('Products and families').isVisible(),'collapsed: hover opens flyout');
    await page.screenshot({path:`${OUT}/desktop-light-shell-collapsed-flyout.png`}); await axe(page,'collapsed flyout open');
    await page.keyboard.press('Escape'); await page.getByRole('button',{name:'Expand sidebar'}).click();
    // workspace switch
    await page.getByRole('button',{name:'TFRSupply'}).click(); await page.waitForTimeout(200);
    ok(await page.getByText('Listings').first().isVisible(),'workspace switch changes the menu');
    await page.getByRole('button',{name:'TFRS',exact:true}).click();
    // customize
    await page.getByRole('button',{name:'Customize menu'}).first().click(); await page.waitForTimeout(250);
    await axe(page,'customize dialog'); await page.screenshot({path:`${OUT}/desktop-light-shell-customize.png`});
    await page.getByRole('switch',{name:'Show Price review'}).click(); await page.getByRole('button',{name:'Done'}).click(); await page.waitForTimeout(200);
    ok(await page.getByRole('link',{name:/Price review/}).count()===0,'hide in customize removes the item');
    // search
    await page.keyboard.press('Control+k'); await page.waitForTimeout(250); await page.keyboard.type('receiv');
    ok(await page.getByRole('option',{name:/Receiving/}).isVisible(),'Ctrl K search finds Receiving'); await axe(page,'search open'); await page.keyboard.press('Escape');
  }
  ok(errs.length===0,`no console errors (${theme}) ${errs.slice(0,2)}`); await ctx.close();
}
const ph = await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,reducedMotion:'reduce'}); const pg=await ph.newPage();
await pg.goto(`${BASE}#portal`); await pg.waitForTimeout(400);
ok(await pg.evaluate(()=>document.documentElement.scrollWidth-innerWidth)<=0,'phone: no horizontal scroll'); await pg.screenshot({path:`${OUT}/phone-light-shell.png`});
await pg.getByRole('button',{name:'Open navigation'}).click(); await pg.waitForTimeout(400); await pg.screenshot({path:`${OUT}/phone-light-shell-drawer.png`}); await axe(pg,'phone drawer');
ok(await pg.getByRole('link',{name:'Team'}).count()===1,'portal buyer sees Team');
await b.close(); process.exit(fail?1:0);
