// Obsidian renderer E2E: first-line indent, Chinese font pairing, compact
// interface and callout spacing. Runs in a temporary popout on probe
// elements; no note or config writes.
// Usage: node tests/kit.e2e.mjs <vault> <report.json>
import {spawnSync} from 'node:child_process';
import {writeFileSync} from 'node:fs';
const VAULT=process.argv[2];if(!VAULT){console.error('Usage: node '+process.argv[1].split('/').pop()+' <vault name> <report.json>');process.exit(2)}
const code=String.raw`(async()=>{
 const results=[];const check=(name,pass,evidence)=>results.push({name,pass,evidence});
 const pause=ms=>new Promise(r=>setTimeout(r,ms));
 const oldLeaf=app.workspace.activeLeaf;
 const leaf=app.workspace.openPopoutLeaf({width:620,height:660});
 let doc,host,stage='setup';
 try{
  for(let n=0;n<60&&leaf.view.containerEl.ownerDocument===document;n++)await pause(50);
  doc=leaf.view.containerEl.ownerDocument;
  if(doc===document)throw Error('Popout unavailable');
  for(const s of doc.styleSheets)if(!s.href&&!s.ownerNode.textContent.includes('Still —'))s.disabled=true;
  const body=doc.body,view=doc.defaultView;
  const mine=['still-indent','still-compact','still-wrap-names','still-tabs-fit','still-fonts-off','still-fonts-hei','still-fonts-song','is-mobile'];
  const had=mine.filter(c=>body.classList.contains(c));body.classList.remove(...mine);
  host=doc.createElement('div');host.style.cssText='position:fixed;inset:0;overflow:auto;z-index:100;font-size:16px';
  const reading=cls=>'<div class="markdown-preview-view markdown-rendered '+cls+'"><div class="markdown-preview-sizer"><div class="el-h1"><h1>Title</h1></div><div class="el-p"><p class="plain">Body <span class="inl" style="display:inline-block">x</span></p></div><div class="el-p"><p class="pic"><img alt=""> caption</p></div><div class="el-p"><p class="emb"><span class="internal-embed">embed</span></p></div><div class="el-p"><p class="midpic"><em>Before</em> <img alt=""> after</p></div><div class="el-ul"><ul><li><p class="inlist">Item</p></li></ul></div><div class="el-blockquote"><blockquote><p class="inquote">Quote</p></blockquote></div><div class="el-div"><div class="callout"><div class="callout-title">T</div><div class="callout-content"><p class="incallout">Call</p></div></div></div></div></div>';
  const editor=cls=>'<div class="markdown-source-view mod-cm6 is-live-preview cm-s-obsidian '+cls+'"><div class="cm-content"><div class="cm-line plain">Body <span class="inl" style="display:inline-block">x</span></div><div class="cm-line HyperMD-header HyperMD-header-1 head">Title</div><div class="cm-line HyperMD-list-line list">Item</div><div class="cm-line HyperMD-quote quote">Quote</div><div class="cm-line pic"><img alt=""></div><div class="cm-line"><br></div><div class="cm-line para2">Second</div><div class="cm-line cont">same paragraph</div><div class="cm-line"><br></div><div class="cm-line HyperMD-list-line">- Item</div><div class="cm-line lazy">list continuation</div><div class="cm-line lazy2">another continuation</div><div class="cm-line"><br></div><div class="cm-line afterlist">New paragraph</div><div class="cm-line"><br></div><div class="cm-line comment"><span class="cm-comment">%% comment %%</span></div><div class="cm-line"><br></div><div class="cm-line inline-comment">Body <span class="cm-comment">%% comment %%</span> text</div><div class="cm-line"><br></div><div class="cm-line midpic"><em>Before</em> <img alt=""> after</div></div></div>';
  host.innerHTML='<div class="r-plain">'+reading('')+'</div><div class="r-on">'+reading('indent')+'</div><div class="r-off">'+reading('no-indent')+'</div><div class="e-plain">'+editor('')+'</div><div class="e-on">'+editor('indent')+'</div><div class="e-off">'+editor('no-indent')+'</div><div class="menu" style="position:relative;inset:auto;width:200px"><div class="menu-item">Menu</div></div>';
  body.append(host);
  const cs=(sel,prop)=>view.getComputedStyle(host.querySelector(sel))[prop];
  const ind=sel=>cs(sel,'textIndent');
  const row=g=>({plain:ind(g+' .plain'),inline:ind(g+' .plain .inl'),pic:ind(g+' .pic')});
  const rest=g=>['.emb','.inlist','.inquote','.incallout'].map(s=>ind(g+' '+s));
  stage='indent off';
  check('Indent is off by default',[row('.r-plain'),row('.e-plain')].every(r=>r.plain==='0px'),{reading:row('.r-plain'),editor:row('.e-plain')});
  check('A note opts in with indent',row('.r-on').plain==='32px'&&row('.e-on').plain==='32px',{reading:row('.r-on'),editor:row('.e-on')});
  const edge=g=>({lazy:ind(g+' .lazy'),lazy2:ind(g+' .lazy2'),afterList:ind(g+' .afterlist'),comment:ind(g+' .comment'),midImage:ind(g+' .midpic')});
  const flush=r=>r.lazy==='0px'&&r.lazy2==='0px'&&r.afterList==='32px'&&r.midImage==='0px';
  check('Note opt-in keeps list continuations and image paragraphs flush',flush(edge('.e-on'))&&ind('.r-on .midpic')==='0px',{editor:edge('.e-on'),readingImage:ind('.r-on .midpic')});
  stage='indent on';body.classList.add('still-indent');
  let r=row('.r-plain'),e=row('.e-plain');
  check('Plain paragraphs indent two characters in both views',r.plain==='32px'&&e.plain==='32px',{r,e});
  check('Inline blocks inside an indented paragraph start from zero',r.inline==='0px'&&e.inline==='0px',{r,e});
  check('Image-led and embed paragraphs, lists, quotes and callouts stay flush',r.pic==='0px'&&e.pic==='0px'&&rest('.r-plain').every(v=>v==='0px')&&['.head','.list','.quote'].every(s=>ind('.e-plain '+s)==='0px'),{r,e,rest:rest('.r-plain'),lines:['.head','.list','.quote'].map(s=>ind('.e-plain '+s))});
  const soft={first:ind('.e-plain .para2'),next:ind('.e-plain .cont'),noteFirst:ind('.e-on .para2'),noteNext:ind('.e-on .cont')};
  check('Live Preview indents only the first line of a paragraph',soft.first==='32px'&&soft.next==='0px'&&soft.noteFirst==='32px'&&soft.noteNext==='0px',soft);
  const edges=edge('.e-plain');
  check('Lazy list continuations stay flush; a new paragraph indents',edges.lazy==='0px'&&edges.lazy2==='0px'&&edges.afterList==='32px',edges);
  // CodeMirror leaves body text as bare text nodes; CSS cannot distinguish
  // an all-comment line from a paragraph with an inline comment.
  check('Comment lines retain paragraph indentation',edges.comment==='32px'&&ind('.e-plain .inline-comment')==='32px',{comment:edges.comment,inline:ind('.e-plain .inline-comment')});
  check('Images after inline elements stay flush in both views',edges.midImage==='0px'&&ind('.r-plain .midpic')==='0px',{editor:edges.midImage,reading:ind('.r-plain .midpic')});
  check('A note opts out with no-indent',row('.r-off').plain==='0px'&&row('.e-off').plain==='0px',{reading:row('.r-off'),editor:row('.e-off')});
  body.classList.remove('still-indent');
  stage='fonts';const fam=sel=>cs(sel,'fontFamily');
  const before={p:fam('.r-plain .plain'),h:fam('.r-plain h1'),q:fam('.r-plain blockquote')};
  check('No pairing by default',!/Songti|Kaiti|PingFang SC/.test(before.p+before.h+before.q),before);
  body.classList.add('still-fonts-song');
  const song={p:fam('.r-plain .plain'),h:fam('.r-plain h1'),q:fam('.r-plain blockquote'),eq:fam('.e-plain .quote'),el:fam('.e-plain .plain')};
  check('Song: body in Song with a Latin serif first',/Iowan Old Style.*Songti SC.*SimSun/.test(song.p)&&/Songti SC/.test(song.el),song);
  check('Song: headings stay in the interface sans',!/Songti|Kaiti|serif,/.test(song.h.split('sans-serif')[0])&&/Inter/.test(song.h),{song,before});
  check('Song: quotes in Kai in both views',/Kaiti SC.*KaiTi/.test(song.q)&&/Kaiti SC/.test(song.eq),song);
  body.classList.replace('still-fonts-song','still-fonts-hei');
  const hei={p:fam('.r-plain .plain'),ui:fam('.menu-item')};
  check('Hei: text and interface pin Simplified Chinese sans faces',/PingFang SC.*Microsoft YaHei/.test(hei.p)&&/PingFang SC.*Microsoft YaHei/.test(hei.ui),hei);
  body.classList.remove('still-fonts-hei');
  stage='compact';const dens=()=>({header:view.getComputedStyle(body).getPropertyValue('--header-height').trim(),input:view.getComputedStyle(body).getPropertyValue('--input-height').trim(),nav:view.getComputedStyle(body).getPropertyValue('--nav-item-padding').trim(),menu:cs('.menu-item','paddingTop'),ribbon:view.getComputedStyle(body).getPropertyValue('--ribbon-width').trim()});
  const roomy=dens();body.classList.add('still-compact');const tight=dens();
  check('Default density keeps the 45px header and 5px menu rows',roomy.header==='45px'&&roomy.menu==='5px'&&roomy.input==='32px',roomy);
  check('Compact: 40px header, 28px fields, closer menu and sidebar rows',tight.header==='40px'&&tight.input==='28px'&&tight.menu==='3px'&&tight.nav==='4px 12px 4px 24px',tight);
  check('Compact leaves the ribbon width alone',tight.ribbon===roomy.ribbon,{tight,roomy});
  body.classList.add('is-mobile');const touch=dens();body.classList.remove('is-mobile');
  check('Compact is desktop only',touch.header!=='40px'&&touch.menu!=='3px',touch);
  body.classList.remove('still-compact');
  stage='wrap names';
  const names=doc.createElement('div');names.className='workspace-leaf-content';names.dataset.type='file-explorer';names.style.width='150px';
  const long='2026-11-03 一篇名字很长的文章，日期后面才是能分辨内容的部分，再长一些也只显示三行然后省略，后面这些字不会再占一行';
  names.innerHTML='<div class="nav-files-container"><div class="tree-item nav-folder"><div class="tree-item-self nav-folder-title"><div class="tree-item-inner nav-folder-title-content n-folder">'+long+'</div></div></div><div class="tree-item nav-file"><div class="tree-item-self nav-file-title"><div class="tree-item-inner nav-file-title-content n-file">'+long+'</div></div></div><div class="tree-item nav-file"><div class="tree-item-self nav-file-title"><div class="tree-item-inner nav-file-title-content n-token">2026-11-03_an_unbroken_english_file_name_that_keeps_going_past_three_lines_v2</div></div></div><div class="tree-item nav-file"><div class="tree-item-self nav-file-title"><div class="tree-item-inner nav-file-title-content n-short">短名</div></div></div><div class="tree-item nav-file"><div class="tree-item-self nav-file-title is-being-renamed"><div class="tree-item-inner nav-file-title-content n-rename" contenteditable="true">'+long+'</div></div></div></div>';
  host.append(names);
  const lines=()=>Object.fromEntries(['folder','file','token','short','rename'].map(n=>{const el=names.querySelector('.n-'+n),st=view.getComputedStyle(el);return [n,Math.round((el.clientHeight-parseFloat(st.paddingTop)-parseFloat(st.paddingBottom))/parseFloat(st.lineHeight))]}));
  const single=lines();body.classList.add('still-wrap-names');const wrapped=lines();
  const tokenFits=(el=>el.scrollWidth<=el.clientWidth)(names.querySelector('.n-token'));
  body.classList.add('is-mobile');const phone=lines();body.classList.remove('is-mobile','still-wrap-names');
  check('File names take one line by default',single.folder===1&&single.file===1&&single.token===1,single);
  check('Wrapped names: long names wrap and stop at three lines, short ones stay on one',wrapped.folder===3&&wrapped.file===3&&wrapped.token===3&&tokenFits&&wrapped.short===1,{wrapped,tokenFits});
  check('Wrapped names leave the rename field alone and are desktop only',wrapped.rename===single.rename&&phone.file===1,{single,wrapped,phone});
  stage='tab icons';
  const strip=doc.createElement('div');strip.className='workspace';strip.style.cssText='display:block;height:60px';
  const tabHtml=(cls,icon,title,extra='')=>'<div class="workspace-tab-header tappable is-active '+cls+'" style="flex:none;width:200px"><div class="workspace-tab-header-inner"><div class="workspace-tab-header-inner-icon" style="display:'+(icon?'flex':'none')+'"><svg class="svg-icon" width="14" height="14"></svg></div><div class="workspace-tab-header-inner-title">'+title+'</div><div class="workspace-tab-header-status-container">'+extra+'</div><div class="workspace-tab-header-inner-close-button"><svg class="svg-icon" width="14" height="14"></svg></div></div></div>';
  strip.innerHTML='<div class="mod-root"><div class="workspace-tabs"><div class="workspace-tab-header-container"><div class="workspace-tab-header-container-inner">'+tabHtml('t-icon',true,'Pulse')+tabHtml('t-long',true,'A view title that is far too long to fit in its tab')+tabHtml('t-note',false,'Note')+'</div></div></div></div>';
  host.append(strip);
  const tab=c=>{const h=strip.querySelector('.'+c),b=e=>e.getBoundingClientRect(),o=b(h),ic=b(h.querySelector('.workspace-tab-header-inner-icon svg')),el=h.querySelector('.workspace-tab-header-inner-title'),x=b(h.querySelector('.workspace-tab-header-inner-close-button')),rg=doc.createRange();rg.selectNodeContents(el);const t=b(rg);
   return {gap:t.left-ic.right,before:(ic.width?ic.left:t.left)-o.left-12,after:x.left-6-t.right,close:o.right-x.right,cut:el.scrollWidth>el.clientWidth,titleRoom:x.left-b(el).right}};
  const icon=tab('t-icon'),longTab=tab('t-long'),note=tab('t-note');
  check('A tab icon sits beside its title',icon.gap>=4&&icon.gap<=12,icon);
  check('Icon and title center together; a note title stays centered',Math.abs(icon.before-icon.after)<=1.5&&Math.abs(note.before-note.after)<=1.5,{icon,note});
  check('Long tab titles still shorten; the close button keeps its edge',longTab.cut&&Math.abs(longTab.titleRoom-6)<=1&&[icon,longTab,note].every(v=>Math.abs(v.close-8)<=1),{icon,longTab,note});
  stage='header edge';
  const page=doc.createElement('div');page.className='mod-root';
  const tall='<div style="height:900px;flex:none;width:100%">x</div>',box='position:relative;height:120px;display:flex;flex-direction:column;overflow:hidden';
  page.innerHTML='<div class="workspace-tabs"><div class="view-content" style="'+box+'"><div class="markdown-reading-view" style="height:100%;width:100%"><div class="markdown-preview-view" style="height:100%;overflow:auto">'+tall+'</div></div></div><div class="view-content" style="'+box+'"><div class="markdown-source-view mod-cm6" style="height:100%;width:100%"><div class="cm-editor" style="height:100%"><div class="cm-scroller" style="height:100%;overflow:auto">'+tall+'</div></div></div></div></div>';
  host.append(page);
  const views=[['.markdown-reading-view','.markdown-preview-view'],['.markdown-source-view','.cm-scroller']];
  const edges2=async y=>{for(const [,s] of views)page.querySelector(s).scrollTop=y;await pause(120);return views.map(([v])=>{const st=view.getComputedStyle(page.querySelector(v),'::before');return st.content==='none'?'none':st.backgroundColor})};
  const clear=c=>c==='rgba(0, 0, 0, 0)';
  const hadQuiet=body.classList.contains('still-quiet-header');body.classList.remove('still-quiet-header');
  const plain=await edges2(200);body.classList.add('still-quiet-header');
  const top=await edges2(0),scrolled=await edges2(200);
  const pane=page.querySelector('.workspace-tabs');pane.classList.add('mod-stacked');const stacked=await edges2(200);pane.classList.remove('mod-stacked');
  body.classList.toggle('still-quiet-header',hadQuiet);
  check('Quiet view header: scrolled notes pass under a hairline, in both views',scrolled.every(c=>c!=='none'&&!clear(c)),{top,scrolled});
  check('The header hairline is absent at the top, in stacked tabs and without the option',top.every(c=>c==='none'||clear(c))&&plain.every(c=>c==='none')&&stacked.every(c=>c==='none'),{top,plain,stacked});
  stage='callout';
  check('The last block in a callout adds no gap under it',cs('.r-plain .incallout','marginBottom')==='0px',{mb:cs('.r-plain .incallout','marginBottom')});
  body.classList.add(...had);
  return JSON.stringify({vault:app.vault.getName(),theme:app.customCss.theme,results,passed:results.filter(r=>r.pass).length,total:results.length});
 }catch(e){return JSON.stringify({stage,error:String(e),stack:e.stack,results,passed:results.filter(r=>r.pass).length,total:results.length})}finally{
  host?.remove();leaf.detach();if(oldLeaf)app.workspace.setActiveLeaf(oldLeaf,{focus:false});
 }
})()`;
const run=spawnSync('obsidian',[`vault=${VAULT}`,'eval',`code=${code}`],{encoding:'utf8',timeout:30000});
if(run.error)throw run.error;
const marker=run.stdout.lastIndexOf('=> ');const out=(marker>=0?run.stdout.slice(marker+3):run.stdout).trim();
let report;try{report=JSON.parse(out)}catch{throw Error(out||run.stderr)}
writeFileSync(process.argv[3]??'still-kit-results.json',JSON.stringify(report,null,2)+'\n');
console.log(`${report.passed}/${report.total} passed`);for(const r of report.results)if(!r.pass)console.log(`FAIL ${r.name}: ${JSON.stringify(r.evidence)}`);
if(report.error)console.log(report.stage+': '+report.stack);
process.exitCode=!report.error&&report.passed===report.total?0:1;
