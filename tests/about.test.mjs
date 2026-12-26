import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {familyLinks, getAboutContent, renderAboutOpenAA, renderShell} from '../shell.mjs';

const roster = JSON.parse(fs.readFileSync(new URL('../sites.json', import.meta.url)));
const site = {siteId:'number',siteName:'手机靓号'};
const urls = html => [...html.matchAll(/href="([^"]+)"/g)].map(m => m[1]);

test('one roster: same eight sites, order and URLs in menu and about', () => {
  assert.deepEqual(roster.map(s=>s.id), ['main','go','en','nav','dmv','tools','box','number']);
  assert.equal(new Set(roster.map(s=>s.url)).size, 8);
  assert.deepEqual(urls(familyLinks(site)),roster.map(s=>s.url));
  for (const locale of ['zh','en','zh-CN','en-US']) {
    const a=getAboutContent(locale);
    assert.deepEqual(a.sites.map(s=>s.id),roster.map(s=>s.id));
    assert.deepEqual(a.sites.map(s=>s.url),roster.map(s=>s.url));
    assert.equal(a.mainUrl,roster[0].url);
    assert.ok(a.sites.every(s=>s.label && s.description));
    const html=renderAboutOpenAA(locale);
    assert.deepEqual(urls(html),[a.mainUrl,...roster.map(s=>s.url)]);
    assert.equal((html.match(/<li>/g)||[]).length,8);
    assert.doesNotMatch(html, /target=|<script|undefined|Go导航|domains\.openaa/);
  }
  assert.deepEqual(getAboutContent().sites.map(s=>s.label),roster.map(s=>s.label));
  assert.match(renderAboutOpenAA('zh'),/关于 OpenAA/);
  assert.match(renderAboutOpenAA('en'),/About OpenAA/);
});

test('about marker renders static copy once; existing shells need no marker', () => {
  const tpl='<!-- OA:HEAD --><!-- OA:HEADER --><main class="oa-content"><h1>关于本站</h1><!-- OA:ABOUT --></main><!-- OA:FOOTER --><!-- OA:SCRIPTS -->';
  const out=renderShell(tpl,site);
  assert.equal((out.match(/class="oa-about-openaa"/g)||[]).length,1);
  assert.doesNotMatch(out,/OA:ABOUT/);
  assert.match(out,/feedback\/\?site=number/);
  assert.match(renderShell(tpl,{...site,locale:'en'}),/About OpenAA/);
  assert.doesNotMatch(renderShell(tpl.replace('<!-- OA:ABOUT -->',''),site),/oa-about-openaa/);
  assert.throws(()=>renderShell(tpl.replace('<!-- OA:ABOUT -->','<!-- OA:ABOUT --><!-- OA:ABOUT -->'),site),/At most one/);
  const template=fs.readFileSync(new URL('../templates/about.html',import.meta.url),'utf8');
  assert.equal(template.split('<!-- OA:ABOUT -->').length,2);
  assert.ok(template.indexOf('<!-- OA:ABOUT -->')<template.indexOf('<h2>联系我们'));
});
