// Static check of the Style Settings block in theme.css; no Obsidian needed.
// Style Settings shows `title.<lang>` / `description.<lang>` when Obsidian's
// language matches exactly, so every option needs a Chinese title, and a Chinese
// description wherever it has an English one, in Simplified (`.zh`) and Traditional
// (`.zh-TW`, from scripts/zh-tw.mjs). Also catches duplicate ids.
// Usage: node tests/settings.check.mjs [theme.css]
import {readFileSync} from 'node:fs';
const css=readFileSync(process.argv[2]??new URL('../theme.css',import.meta.url),'utf8');
const block=css.match(/\/\*\s*@settings\s*\n([\s\S]*?)\*\//)?.[1];
if(!block)throw Error('No @settings block');
const items=[];let item=null;
for(const line of block.split('\n')){
 // Top-level items only; a class-select's options are nested deeper.
 if(/^ {0,2}-\s*$/.test(line)){item={};items.push(item);continue}
 const m=line.match(/^ {4}([\w.-]+):\s*(.*)$/);if(item&&m)item[m[1]]=m[2];
}
const failures=[],ids=new Set();
for(const i of items){
 if(ids.has(i.id))failures.push(`duplicate id ${i.id}`);ids.add(i.id);
 if(i.title&&!i['title.zh'])failures.push(`${i.id}: no title.zh`);
 if(i.description&&!i['description.zh'])failures.push(`${i.id}: no description.zh`);
 for(const k of ['title','description'])if(i[`${k}.zh`]!==undefined&&i[`${k}.zh-TW`]===undefined)failures.push(`${i.id}: no ${k}.zh-TW (node scripts/zh-tw.mjs)`);
 for(const k of ['title.zh','description.zh','title.zh-TW','description.zh-TW'])if(i[k]!==undefined&&!/[一-鿿]/.test(i[k]))failures.push(`${i.id}: ${k} has no Chinese`);
}
// The header comment is the version people see in a copied theme.css.
const manifest=JSON.parse(readFileSync(new URL('../manifest.json',import.meta.url),'utf8'));
const header=css.match(/Version (\d+\.\d+\.\d+)/)?.[1];
if(header!==manifest.version)failures.push(`theme.css header says ${header}, manifest.json says ${manifest.version}`);
// Every switch and choice is listed in docs/OPTIONS.md under its English
// title, so a new option can't ship undocumented. Colors, sliders and text
// fields are described in groups there and are not checked one by one.
const options=readFileSync(new URL('../docs/OPTIONS.md',import.meta.url),'utf8').toLowerCase();
for(const i of items)if(/^class-(toggle|select)$/.test(i.type)&&i.title&&!options.includes(i.title.toLowerCase()))failures.push(`${i.id}: "${i.title}" missing from docs/OPTIONS.md`);
console.log(`${items.length} settings, ${failures.length} problems`);
for(const f of failures)console.log('FAIL '+f);
process.exitCode=failures.length?1:0;
