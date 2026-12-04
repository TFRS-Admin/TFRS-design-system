// Nested sidebar (GHL-style) behavior and accessibility checks. Run against a preview build: npx vite preview --port 4173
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
  const ctx = await b.newContext({viewport:{width:1484,height:722},reducedMotion:'reduce'}); const page = await ctx.newPage();
  const errs=[]; page.on('pageerror',e=>errs.push(e.message)); page.on('console',m=>m.type()==='error'&&errs.push(m.text()));
  await page.goto(`${BASE}${theme==='dark'?'?theme=dark':''}#shell`); await page.waitForTimeout(400);
  await page.screenshot({path:`${OUT}/desktop-${theme}-shell.png`}); await axe(page,`shell ${theme}`);
  if (theme==='light') {
    const main = page.getByRole('navigation',{name:'Main menu'});
    ok(await page.getByRole('navigation',{name:'Workspaces'}).isVisible(),'workspace rail shows');
    // one Recents list: pinned pages on top with a filled pin, then the latest pages; the current page is in it
    ok(await main.getByRole('heading',{name:'Recents'}).isVisible(),'top shows one Recents list');
    const rec = main.getByRole('list',{name:'Recents'});
    ok(await rec.getByRole('button',{name:/^Parts by vendor/}).count()===1,'pinned item shows on top of Recents');
    ok(await rec.getByRole('button',{name:'Parts (SKUs)',exact:true}).getAttribute('aria-current')==='page','the current page is in Recents and highlighted');
    ok(await rec.getByRole('button',{name:'Unpin Parts by vendor'}).getAttribute('aria-pressed')==='true','pinned rows show a filled pin');
    // section panel
    await main.getByRole('button',{name:'Vendors',exact:true}).click(); await page.waitForTimeout(200);
    const panel = page.getByRole('navigation',{name:'Vendors menu'}); ok(await panel.isVisible(),'clicking a section opens its panel');
    await panel.getByRole('button',{name:/^Directory/}).click(); await page.waitForTimeout(100);
    ok(await panel.getByRole('button',{name:'Distributors',exact:true}).isVisible(),'a group opens in place (three levels: section, group, page)');
    await panel.getByRole('button',{name:/^Price lists/}).click(); await page.waitForTimeout(150);
    ok(await panel.getByRole('button',{name:'Upload a list',exact:true}).isVisible(),'bottom-level submenu opens in place');
    ok(await panel.getByRole('button',{name:/^Price review/}).count()===1,'pages stay listed in their own section');

    await page.screenshot({path:`${OUT}/desktop-light-shell-open.png`}); await axe(page,'section panel open');
    // pin from the panel moves it to the top; unpin removes it
    await panel.getByRole('button',{name:'Pin Distributors'}).click(); await page.waitForTimeout(150);
    ok(await rec.getByRole('button',{name:'Distributors',exact:true}).count()===1,'pin adds the item to the top of Recents');
    await panel.getByRole('button',{name:'Unpin Distributors'}).click(); await page.waitForTimeout(150);
    ok(await rec.getByRole('button',{name:'Distributors',exact:true}).count()===0,'unpin removes it from the top');
    // admin-only items
    await page.keyboard.press('Escape'); await main.getByRole('button',{name:'Settings',exact:true}).click(); await page.waitForTimeout(150);
    ok(await page.getByRole('navigation',{name:'Settings menu'}).getByRole('button',{name:'Cost and markup',exact:true}).count()===1,'admin sees Cost and markup');
    await page.keyboard.press('Escape'); await main.getByRole('button',{name:'Vendors',exact:true}).click(); await page.waitForTimeout(150);
    await panel.getByRole('button',{name:/^Directory/}).click(); await page.waitForTimeout(100);
    // navigate closes panel and updates breadcrumb
    await panel.getByRole('button',{name:'Terms and portals',exact:true}).click(); await page.waitForTimeout(200);
    ok(!(await panel.isVisible().catch(()=>false)),'choosing a page closes the panel');
    ok(await page.getByRole('navigation',{name:'Breadcrumb'}).getByText('Terms and portals').isVisible(),'breadcrumb follows the page');
    ok(await rec.getByRole('button',{name:'Parts (SKUs)',exact:true}).count()===1 && await rec.getByRole('button',{name:'Terms and portals',exact:true}).getAttribute('aria-current')==='page','previous page stays in Recents and the new current page is added, highlighted');
    // Esc closes
    await main.getByRole('button',{name:/^Inventory/}).click(); await page.keyboard.press('Escape'); await page.waitForTimeout(150);
    ok(!(await page.getByRole('navigation',{name:'Inventory menu'}).isVisible().catch(()=>false)),'Escape closes the panel');
    // breadcrumb menus with fly-outs
    await page.getByRole('navigation',{name:'Breadcrumb'}).getByRole('button').first().click(); await page.waitForTimeout(200);
    await axe(page,'breadcrumb menu (open)');
    await page.getByRole('menuitem',{name:/^Inventory/}).hover(); await page.waitForTimeout(300);
    await page.getByRole('menuitem',{name:/^Stock$/}).hover(); await page.waitForTimeout(300);
    ok(await page.getByRole('menuitem',{name:/Parts by vendor/}).isVisible(),'first crumb lists every section with fly-outs');
    await page.screenshot({path:`${OUT}/desktop-light-shell-crumb.png`}); await page.keyboard.press('Escape'); await page.keyboard.press('Escape');
    // collapse to icons
    await main.getByRole('button',{name:'Collapse sidebar'}).click(); await page.waitForTimeout(300);
    ok(await page.getByRole('navigation',{name:'Workspaces'}).count()===0,'collapsed: rail hides, icons remain');
    await main.getByRole('button',{name:'Catalog',exact:true}).click(); await page.waitForTimeout(250);
    ok(await page.getByRole('navigation',{name:'Catalog menu'}).isVisible(),'collapsed: icon opens the section panel');
    await page.screenshot({path:`${OUT}/desktop-light-shell-collapsed-flyout.png`}); await axe(page,'collapsed with panel');
    await page.keyboard.press('Escape'); await main.getByRole('button',{name:'Expand sidebar'}).click(); await page.waitForTimeout(250);
    // workspace switch
    await page.getByRole('button',{name:'Client Hub'}).click(); await page.waitForTimeout(250);
    await main.getByRole('button',{name:'Clients',exact:true}).click(); await page.waitForTimeout(200);
    ok(await page.getByRole('navigation',{name:'Clients menu'}).getByRole('button',{name:'Municipalities',exact:true}).isVisible(),'workspace switch changes the menu');
    await page.keyboard.press('Escape'); await page.getByRole('button',{name:'Vendor and Catalog Hub'}).click(); await page.waitForTimeout(250);
    // customize: rename, hide, pin, reorder
    await main.getByRole('button',{name:'Customize menu'}).click(); await page.waitForTimeout(250);
    await axe(page,'customize dialog'); await page.screenshot({path:`${OUT}/desktop-light-shell-customize.png`});
    const dlg = page.getByRole('dialog');
    await dlg.getByRole('textbox',{name:'Name of Purchasing'}).fill('Buying'); await dlg.getByRole('textbox',{name:'Name of Purchasing'}).press('Enter');
    await dlg.getByRole('switch',{name:'Show Connections'}).click();
    await dlg.getByRole('button',{name:'Move Purchasing down'}).click().catch(()=>{});
    await dlg.getByRole('button',{name:'Done'}).click(); await page.waitForTimeout(250);
    ok(await main.getByRole('button',{name:'Buying',exact:true}).count()===1,'rename in customize shows in the menu');
    ok(await main.getByRole('button',{name:'Connections',exact:true}).count()===0,'hide in customize removes the section');
    await page.screenshot({path:`${OUT}/desktop-light-shell-edited.png`});
    // search
    await page.keyboard.press('Control+k'); await page.waitForTimeout(250); await page.keyboard.type('receiv');
    ok(await page.getByRole('option',{name:/Receiving/}).isVisible(),'Ctrl K search finds Receiving'); await axe(page,'search open'); await page.keyboard.press('Escape');
  }
  ok(errs.length===0,`no console errors (${theme}) ${errs.slice(0,2)}`); await ctx.close();
}
{ // dark navy sidebar tone (the Hub keeps its dark sidebar)
  const ctx = await b.newContext({viewport:{width:1484,height:722},reducedMotion:'reduce'}); const page = await ctx.newPage();
  await page.goto(`${BASE}?tone=dark#shell`); await page.waitForTimeout(400);
  const main = page.getByRole('navigation',{name:'Main menu'});
  await main.getByRole('button',{name:'Vendors',exact:true}).click(); await page.waitForTimeout(200);
  await page.getByRole('navigation',{name:'Vendors menu'}).getByRole('button',{name:/^Directory/}).click(); await page.waitForTimeout(150);
  ok(await page.locator('.tone-sidebar').count()===1,'dark sidebar tone applies to the sidebar only');
  await page.screenshot({path:`${OUT}/desktop-light-shell-dark-sidebar.png`}); await axe(page,'dark sidebar tone'); await ctx.close();
}
const ph = await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,reducedMotion:'reduce'}); const pg=await ph.newPage();
await pg.goto(`${BASE}#portal`); await pg.waitForTimeout(400);
ok(await pg.evaluate(()=>document.documentElement.scrollWidth-innerWidth)<=0,'phone: no horizontal scroll'); await pg.screenshot({path:`${OUT}/phone-light-shell.png`});
await pg.getByRole('button',{name:'Open navigation'}).click(); await pg.waitForTimeout(400);
await pg.getByRole('button',{name:/^My agency/}).click(); await pg.waitForTimeout(200);
await pg.screenshot({path:`${OUT}/phone-light-shell-drawer.png`}); await axe(pg,'phone drawer');
ok(await pg.getByRole('button',{name:'Team',exact:true}).count()===1,'portal buyer sees Team'); ok(await pg.getByRole('button',{name:'Fleet',exact:true}).isVisible(),'drawer sections expand in place');
await b.close(); process.exit(fail?1:0);
