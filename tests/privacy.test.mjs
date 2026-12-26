import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getPrivacyContent, renderPrivacyContent } from '../shell.mjs';
const ids = ['main','go','en','nav','dmv','tools','box','number'];
for (const id of ids) test('privacy: '+id, () => {
  const p = getPrivacyContent(id);
  assert.equal(p.updated, '2026-12-26');
  assert.equal(p.sections.some(s => s.heading === '网站访问统计'), ['main','go','dmv','tools'].includes(id));
  assert.ok(p.sections.some(s => s.heading === '信息保护与个人选择'));
  assert.match(renderPrivacyContent(id), new RegExp('site='+id));
  assert.equal(Boolean(p.mainUrl), id !== 'main');
});
test('English Box and Nav location variant', () => {
  assert.equal(getPrivacyContent('box','en').title, 'Privacy policy');
  assert.match(renderPrivacyContent('box','en'), /SimplePDF/);
  assert.match(renderPrivacyContent('nav','zh',{navLocationEnabled:true}), /权限/);
  assert.throws(() => getPrivacyContent('unknown'));
});
