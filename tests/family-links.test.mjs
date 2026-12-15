import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {familyLinkPolicy} from '../scripts/family-links.mjs';
const accepts = familyLinkPolicy(JSON.parse(fs.readFileSync(new URL('../sites.json', import.meta.url))));
const base = 'https://go.openaa.com/';
test('recognizes exact family hosts and resolves relative links', () => {
  for (const url of ['/travel/', '//NAV.OPENAA.COM/places/', 'https://tools.openaa.com:443/']) {
    assert.equal(accepts(url, base), true, url);
  }
});
test('preserves third-party and special link behavior', () => {
  for (const url of ['https://nav.openaa.com.example.org/', 'https://example.org/?go.openaa.com',
    'https://go.openaa.com@example.org/', 'https://example.org@go.openaa.com/', 'https://go.openaa.com:8080/',
    'https://maps.apple.com/', 'https://apps.apple.com/', 'ftp://go.openaa.com/', 'javascript:void(0)', null]) {
    assert.equal(accepts(url, base), false, String(url));
  }
});
