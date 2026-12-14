import {spawnSync} from 'node:child_process';
import {writeFileSync} from 'node:fs';
const vault='still-demo-vault';
const cli=(...args)=>{
 const r=spawnSync('obsidian',['vault='+vault,...args],{timeout:15000,encoding:'utf8'});
 if(r.error||r.status!==0||/^Error:/m.test(r.stdout))throw new Error(r.stderr||r.stdout||String(r.error));
 return r.stdout.trim();
};
const cdp=features=>cli('dev:cdp','method=Emulation.setEmulatedMedia','params='+JSON.stringify({features}));
const code=String.raw`(()=>{
 if(app.vault.getName()!=='still-demo-vault')throw Error('Wrong vault');
 const before=document.body.getAttribute('class'), elem=document.createElement('div');
 elem.style.cssText='position:fixed;inset:10px auto auto 10px;width:286px;height:180px;z-index:-1;pointer-events:none';
 elem.innerHTML='<div class="status-bar"><div class="status-bar-item"><span class="status-bar-item-segment">AnExtremelyLongUnspacedStatusLabel'.concat('X'.repeat(100),'</span></div></div><div class="mod-left-split"><div class="workspace-sidedock-vault-profile"><button class="workspace-drawer-vault-switcher">Demo</button><div class="workspace-drawer-vault-actions"><i class="clickable-icon">Settings</i></div></div></div>');
 try{
  document.body.classList.add('still-quiet-status','still-status-always','still-hide-vault','still-hide-vault-settings');
  elem.style.left='-1000px';
  document.body.appendChild(elem);
  const box=elem.querySelector('.status-bar'), item=elem.querySelector('.status-bar-item'), text=item.firstElementChild;
  const boxRect=box.getBoundingClientRect(),itemRect=item.getBoundingClientRect(),textRect=text.getBoundingClientRect();
  const styles=(selector)=>{const s=getComputedStyle(elem.querySelector(selector));return [s.transitionDuration,s.transitionDelay,s.transitionProperty];};
  return JSON.stringify({mode:matchMedia('(prefers-reduced-motion: reduce)').matches,width:box.clientWidth,itemWidth:itemRect.width,textRightOverhang:Math.round(textRect.right-boxRect.right),itemOverflow:Math.max(0,item.scrollWidth-item.clientWidth),boxOverflow:Math.max(0,box.scrollWidth-box.clientWidth),itemOverflowX:getComputedStyle(item).overflowX,textOverflow:getComputedStyle(item).textOverflow,vault:styles('.workspace-drawer-vault-switcher'),settings:styles('.workspace-drawer-vault-actions .clickable-icon')});
 }finally{
  elem.remove();if(before===null)document.body.removeAttribute('class');else document.body.setAttribute('class',before);
 }
})()`;
const ev=()=>JSON.parse(cli('eval','code='+code).replace(/^=> /,''));
const q=value=>[{name:'prefers-reduced-motion',value}];
let normal,reduced;
try{cli('dev:cdp','method=Emulation.setDeviceMetricsOverride','params={"width":360,"height":800,"deviceScaleFactor":1,"mobile":false}');cdp(q('no-preference'));normal=ev();cdp(q('reduce'));reduced=ev();}
finally{cdp([]);cli('dev:cdp','method=Emulation.clearDeviceMetricsOverride');}
const zero=(s)=>s.split(',').every(x=>parseFloat(x)===0);
const expected=reduced.mode&&!normal.mode;
const rows=[
 {check:'normal status label stays inside the pill',pass:normal.itemWidth<=normal.width+1&&normal.boxOverflow<=1,evidence:normal},
 {check:'reduced-motion vault switcher has no transition or delayed disappearance',pass:zero(reduced.vault[0])&&zero(reduced.vault[1])&&parseFloat(normal.vault[0])>0,evidence:{normal:normal.vault,reduced:reduced.vault}},
 {check:'reduced-motion settings icon hides without lingering',pass:zero(reduced.settings[0])&&zero(reduced.settings[1])&&parseFloat(normal.settings[0])>0,evidence:{normal:normal.settings,reduced:reduced.settings}}
];
if(!expected) throw Error('Media emulation not enabled');
writeFileSync(process.argv[2],JSON.stringify(rows,null,2)+'\n');
for(const x of rows) console.log((x.pass?'PASS ':'FAIL ')+x.check+' '+JSON.stringify(x.evidence));
process.exitCode=rows.every(x=>x.pass)?0:1;
