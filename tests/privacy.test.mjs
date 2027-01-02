import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getPrivacyContent, renderPrivacyContent, getFeedbackUrl, renderFooter } from '../shell.mjs';
const ids = ['main','go','en','nav','dmv','tools','box','number'];
for (const id of ids) test('privacy: '+id, () => {
  const p = getPrivacyContent(id);
  assert.equal(p.updated, '2027-01-01');
  assert.equal(p.sections.some(s => s.heading === '网站访问统计'), true);
  assert.ok(p.sections.some(s => s.heading === '信息保护与个人选择'));
  const expected = id === 'main' ? 'https://openaa.com/feedback' : 'https://go.openaa.com/feedback/?site='+id;
  assert.equal(getFeedbackUrl(id), expected);
  assert.equal(p.feedbackUrl, expected);
  assert.ok(renderPrivacyContent(id).includes('href="'+expected+'"'));
  assert.ok(renderFooter({siteId:id,siteName:'OpenAA'}).includes('href="'+expected+'"'));
  if (id === 'main') assert.doesNotMatch(renderPrivacyContent(id), /go\.openaa\.com\/feedback/);
  assert.equal(Boolean(p.mainUrl), id !== 'main');
});
test('English Box and Nav location variant', () => {
  assert.equal(getPrivacyContent('box','en').title, 'Privacy policy');
  assert.match(renderPrivacyContent('box','en'), /SimplePDF/);
  assert.match(renderPrivacyContent('box','en'), /Website usage statistics/);
  assert.match(renderPrivacyContent('nav','zh',{navLocationEnabled:true}), /权限/);
  assert.throws(() => getPrivacyContent('unknown'));
});
