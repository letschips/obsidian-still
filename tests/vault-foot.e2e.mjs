// Quiet vault switcher, driven with synthetic pointer moves in the main window
// (popout windows ignore CDP moves for :hover). Needs the left sidebar open.
// Turns the options on for the run and restores them; does not move the real cursor.
// Usage: node tests/vault-foot.e2e.mjs <vault> <report.json>
import {spawnSync} from 'node:child_process';
import {writeFileSync} from 'node:fs';
const VAULT=process.argv[2];if(!VAULT){console.error('Usage: node '+process.argv[1].split('/').pop()+' <vault name> <report.json>');process.exit(2)}
const code=String.raw`(async()=>{
 const results=[];const check=(name,pass,evidence)=>results.push({name,pass,evidence});
 const pause=ms=>new Promise(r=>setTimeout(r,ms));
 const dbg=require('electron').remote.getCurrentWebContents().debugger;
 const hadOption=document.body.classList.contains('still-hide-vault'),hadSettings=document.body.classList.contains('still-hide-vault-settings');let attached=false,stage='setup';
 try{
  const profile=document.querySelector('.mod-left-split .workspace-sidedock-vault-profile');
  if(!profile||!profile.offsetWidth)throw Error('Open the left sidebar first');
  // Core draws a rule above the vault foot with a stronger selector; Still has none, option or not.
  for(const on of [false,true]){document.body.classList.toggle('still-hide-vault',on);const s=getComputedStyle(profile);check('No rule above the vault foot ('+(on?'quiet':'default')+')',parseFloat(s.borderTopWidth)===0||s.borderTopStyle==='none',{border:s.borderTop})}
  document.body.classList.add('still-hide-vault');await pause(150); // the foot has no box for its first 50ms
  if(!dbg.isAttached()){dbg.attach('1.3');attached=true}
  const switcher=profile.querySelector('.workspace-drawer-vault-switcher'),gearBox=profile.querySelector('.workspace-drawer-vault-actions .clickable-icon:last-child').getBoundingClientRect(),nameBox=switcher.getBoundingClientRect();
  const mouse=(x,y)=>dbg.sendCommand('Input.dispatchMouseEvent',{type:'mouseMoved',x:Math.round(x),y:Math.round(y)});
  const nx=nameBox.left+nameBox.width/2,ny=nameBox.top+nameBox.height/2,gx=gearBox.left+gearBox.width/2,gy=gearBox.top+gearBox.height/2;
  const onName=()=>switcher.contains(document.elementFromPoint(Math.round(nx),Math.round(ny)));
  const away=async()=>{await mouse(nx,profile.getBoundingClientRect().top-60);await pause(700)};
  stage='rest';await away();const restVisible=getComputedStyle(switcher).visibility;check('Vault name stays hidden at rest',restVisible==='hidden'&&!onName(),{restVisible});
  stage='reach';const foot=profile.getBoundingClientRect(),missed=[];
  for(const [fx,fy] of [[2,foot.bottom-2],[8,foot.top+4],[foot.width*.25,foot.bottom-3],[foot.width*.5,foot.top+4],[foot.width*.75,ny],[foot.width-8,foot.bottom-3]]){await away();await mouse(foot.left+fx,fy);await pause(250);if(!profile.matches(':hover')||getComputedStyle(switcher).opacity!=='1')missed.push([Math.round(fx),Math.round(fy)])}
  check('Vault name appears from anywhere along the foot, corner included',missed.length===0,{missed,foot:[foot.width,foot.height]});
  stage='ribbon';const ribbon=document.querySelector('.workspace-ribbon.mod-primary');
  if(document.body.matches('.still-peek-ribbon.show-ribbon')){await away();await mouse(3,innerHeight/2);await pause(600);const out=ribbon.getBoundingClientRect().left;await mouse(20,foot.bottom-20);await pause(100);const kept=ribbon.matches(':hover')&&!profile.matches(':hover');check('An open auto-hide ribbon keeps its own bottom icons',out===0&&kept,{out,kept})}
  stage='gap';await away();await mouse(gx,gy);await pause(60);const onGear=profile.matches(':hover'),lost=[];
  for(let x=gx-2;x>=nx;x-=2){await mouse(x,gy);await pause(8);if(!profile.matches(':hover'))lost.push(Math.round(x))}
  check('Vault name survives the gap from Settings',onGear&&lost.length===0&&nameBox.right<gearBox.left,{onGear,lost,name:[nameBox.left,nameBox.right],gear:[gearBox.left,gearBox.right]});
  stage='off line';await away();await mouse(gx,gy);await pause(220); // the name takes clicks once shown
  await mouse(nameBox.right-30,gearBox.top+1);await pause(16);
  const offLine=profile.matches(':hover')&&onName();check('Vault name survives a slightly off line',offLine,{offLine});
  stage='linger';await mouse(nx,ny);await pause(220);await mouse(nx,profile.getBoundingClientRect().top-60);await pause(150);const lingering=onName();
  await mouse(nx,ny);await pause(16);const regained=profile.matches(':hover');
  await mouse(nx,profile.getBoundingClientRect().top-60);await pause(700);const gone=onName();
  check('Vault name lingers after the pointer leaves, then goes',lingering&&regained&&!gone,{lingering,regained,gone});
  stage='settings';const gear=profile.querySelector('.workspace-drawer-vault-actions .clickable-icon:last-child'),op=()=>parseFloat(getComputedStyle(gear).opacity);
  document.body.classList.remove('still-hide-vault-settings');await away();const shownByDefault=op();
  document.body.classList.add('still-hide-vault-settings');await pause(700);const restOp=op();
  await mouse(gx,gy);await pause(300);const hoverOp=op(),gearHit=gear.contains(document.elementFromPoint(Math.round(gx),Math.round(gy)));
  await mouse(gx,profile.getBoundingClientRect().top-60);await pause(150);const lingerOp=op();await pause(700);const goneOp=op();
  check('Settings stays visible unless its option is on',shownByDefault===1,{shownByDefault});
  check('Hidden Settings rests invisible, still under the pointer, and returns on hover',restOp===0&&gearHit&&hoverOp===1,{restOp,gearHit,hoverOp});
  check('Hidden Settings lingers with the name, then goes',lingerOp===1&&goneOp===0,{lingerOp,goneOp});
  document.body.classList.remove('still-hide-vault');await pause(300);const offWithoutQuiet=op();document.body.classList.add('still-hide-vault');
  check('Hide Settings does nothing without the quiet switcher',offWithoutQuiet===1,{offWithoutQuiet});
 }catch(e){check('Run '+stage,false,{error:String(e)})}finally{
  try{await dbg.sendCommand('Input.dispatchMouseEvent',{type:'mouseMoved',x:Math.round(innerWidth/2),y:Math.round(innerHeight/2)})}catch{}
  if(attached)try{dbg.detach()}catch{}
  document.body.classList.toggle('still-hide-vault',hadOption);document.body.classList.toggle('still-hide-vault-settings',hadSettings);
 }
 return JSON.stringify({vault:app.vault.getName(),theme:app.customCss.theme,results,passed:results.filter(r=>r.pass).length,total:results.length});
})()`;
const run=spawnSync('obsidian',[`vault=${VAULT}`,'eval',`code=${code}`],{encoding:'utf8',timeout:30000});
if(run.error)throw run.error;
const marker=run.stdout.lastIndexOf('=> ');const out=(marker>=0?run.stdout.slice(marker+3):run.stdout).trim();
let report;try{report=JSON.parse(out)}catch{throw Error(out||run.stderr)}
writeFileSync(process.argv[3]??'still-vault-foot-results.json',JSON.stringify(report,null,2)+'\n');
console.log(`${report.passed}/${report.total} passed`);for(const r of report.results)if(!r.pass)console.log(`FAIL ${r.name}: ${JSON.stringify(r.evidence)}`);
process.exitCode=report.passed===report.total?0:1;
