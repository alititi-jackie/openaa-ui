// Run after rendering a static site. Pass parse5 from the consuming build.
import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {familyHtmlTransform, familyBrowserModule} from './family-html.mjs';

export async function prepareFamilyPages({parse, directory, sites, origin}) {
  const assetDir = path.join(directory, 'assets', 'family-links');
  await fs.mkdir(assetDir, {recursive:true});
  const policy = await fs.readFile(new URL('./family-links.mjs', import.meta.url));
  const hash = value => createHash('sha256').update(value).digest('hex').slice(0,12);
  const policyName = 'policy-' + hash(policy) + '.mjs';
  const runtime = familyBrowserModule(sites, origin, './' + policyName);
  const runtimeName = 'runtime-' + hash(runtime) + '.mjs';
  await fs.writeFile(path.join(assetDir, policyName), policy);
  await fs.writeFile(path.join(assetDir, runtimeName), runtime);
  const transform = familyHtmlTransform(parse, sites, origin, '/assets/family-links/' + runtimeName);
  async function walk(dir) {
    for (const entry of await fs.readdir(dir,{withFileTypes:true})) {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) await walk(file);
      else if (/\.html$/i.test(entry.name) && entry.name !== '404.html') {
        const html = await fs.readFile(file,'utf8');
        const result = transform(html, '/' + path.relative(directory,file).split(path.sep).join('/'));
        if (html !== result) await fs.writeFile(file,result);
      }
    }
  }
  await walk(directory);
}
