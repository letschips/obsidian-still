import {spawnSync} from 'node:child_process';
import {readFileSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';

const vault=process.argv[2];
if(!vault)throw Error('Usage: node tests/appearance.e2e.mjs <vault> <report.json> [snippet directory]');
const candidate=readFileSync(new URL('../theme.css',import.meta.url),'utf8');
const snippetDirectory=process.argv[4];
const snippets=snippetDirectory?[readFileSync(join(snippetDirectory,'still-translucent-window.v2.css'),'utf8')]:[];
const code=String.raw`(async()=>{
 const results=[],check=(name,pass,evidence)=>results.push({name,pass,evidence});
 const oldLeaf=app.workspace.activeLeaf;
 const windows=require('electron').remote.BrowserWindow;
 const existing=new Set(windows.getAllWindows().map(win=>win.id));
 const leaf=app.workspace.openPopoutLeaf({width:920,height:760});
 let doc,stage='setup';
 try{
  for(let attempt=0;attempt<60&&leaf.view.containerEl.ownerDocument===document;attempt++)await new Promise(resolve=>setTimeout(resolve,50));
  doc=leaf.view.containerEl.ownerDocument;
  if(doc===document)throw Error('Popout unavailable');
  for(const sheet of doc.styleSheets)if(!sheet.href)sheet.disabled=true;
  const theme=doc.createElement('style');theme.textContent=CANDIDATE;doc.head.append(theme);
  const snippetStyles=SNIPPETS.map(text=>{const element=doc.createElement('style');element.textContent=text;doc.head.append(element);element.sheet.disabled=true;return element});
  const body=doc.body,view=doc.defaultView;
  body.removeAttribute('style');
  const host=doc.createElement('div');
  host.style.cssText='position:fixed;left:-10000px;top:0;width:900px;height:650px';
  host.innerHTML='<div class="workspace"><div class="workspace-split mod-root audit-root"><div class="workspace-tabs audit-tabs"><div class="workspace-tab-container"><div class="workspace-leaf audit-main-leaf"><div class="workspace-leaf-content is-read-mode"><div class="view-content"><div class="markdown-preview-view markdown-rendered audit-reading"><blockquote>Quote</blockquote><div class="markdown-embed">Embed</div><pre><code>const value = 1;</code></pre><div class="block-language-dataview"><pre>Dataview output</pre></div><div class="dataview-error">Dataview error</div><input type="text" class="audit-input"></div><div class="bases-view"><div class="bases-tbody">Base</div></div></div></div></div></div></div></div><div class="workspace-split mod-sidedock mod-left-split audit-side"><div class="workspace-tabs"><div class="workspace-leaf"><div class="workspace-leaf-content is-read-mode"><div class="view-content"><div class="markdown-preview-view markdown-rendered">Sidebar note</div></div></div></div></div><div class="workspace-sidedock-vault-profile"><div class="workspace-drawer-vault-switcher">Vault</div><div class="clickable-icon">Settings</div></div></div></div><div class="menu audit-menu">Menu</div><div class="audit-accent" style="background-color:var(--interactive-accent)">Accent</div><span class="audit-link" style="color:var(--text-accent)">Link</span><div class="audit-token"></div>';
  body.append(host);
  const element=selector=>host.querySelector(selector);
  const style=selector=>view.getComputedStyle(element(selector));
  const color=selector=>style(selector).backgroundColor;
  const same=(left,right)=>left.replace(/\s/g,'')===right.replace(/\s/g,'');
  const alpha=value=>{
   if(value==='transparent')return 0;
   const slash=value.match(/\/\s*([\d.]+)\)/);
   if(slash)return Number(slash[1]);
   const rgba=value.match(/^rgba\([^,]+,[^,]+,[^,]+,\s*([\d.]+)\)/);
   return rgba?Number(rgba[1]):1;
  };
  const token=name=>{element('.audit-token').style.backgroundColor='var('+name+')';return color('.audit-token')};
  const state=(palette,preset,backdrop,...extra)=>{
   body.classList.remove('theme-light','theme-dark','is-translucent','is-mobile','is-popout-window','is-popout-modal',...[...body.classList].filter(name=>name.startsWith('still-')));
   body.classList.add(palette,backdrop,...extra);if(preset)body.classList.add('still-preset-'+preset);
   body.style.removeProperty('--still-backdrop-color');
   body.style.removeProperty('--still-page-color');
  };
  for(const palette of ['theme-light','theme-dark']){
   stage=palette+' notice layout';
   state(palette,null,'still-motion-off');
   const stack=doc.createElement('div');
   stack.className='notice-container';
   stack.style.width='260px';
   stack.innerHTML='<div class="notice"><div class="notice-message">已复制</div></div><div class="notice"><div class="notice-message">'+ 'LongFileName'.repeat(8) +'</div></div>';
   body.append(stack);
   const brief=stack.firstElementChild,detail=stack.lastElementChild;
   check(palette+': short notices fit their message and align to the end',brief.offsetWidth<detail.offsetWidth&&brief.offsetLeft+brief.offsetWidth===detail.offsetLeft+detail.offsetWidth,{short:brief.offsetWidth,long:detail.offsetWidth});
   check(palette+': long notices wrap inside narrow stacks',detail.offsetHeight>brief.offsetHeight&&stack.scrollWidth<=stack.clientWidth&&detail.scrollWidth<=detail.clientWidth,{height:detail.offsetHeight,width:detail.scrollWidth});
   stack.remove();
   stage=palette+' prompt layout';
   const panel=doc.createElement('div');
   panel.className='prompt-results';
   panel.innerHTML='<div class="suggestion-item mod-complex is-selected"><div class="suggestion-content"><div class="suggestion-title">在新标签页中打开当前笔记</div></div><div class="suggestion-aux"><span class="suggestion-hotkey">⌘ ⇧ Enter</span><span class="suggestion-hotkey">⌥ ⇧ Enter</span><span class="suggestion-hotkey">Ctrl Shift O</span></div></div>';
   const prompt=doc.createElement('div');
   prompt.className='prompt';
   prompt.style.cssText='position:relative;inset:auto;width:700px;max-width:none;animation:none';
   prompt.append(panel);
   host.append(prompt);
   for(const form of ['desktop','is-tablet','is-phone']){
    state(palette,'off','still-backdrop-off',...(form==='desktop'?[]:['is-mobile',form]));
    panel.style.width='300px';
    const title=panel.querySelector('.suggestion-title'),key=panel.querySelector('.suggestion-hotkey');
    check(palette+' '+form+': shortcut groups leave room for the command',title.clientWidth>=140&&panel.scrollWidth<=panel.clientWidth&&title.scrollWidth<=title.clientWidth,{title:title.clientWidth,panel:panel.scrollWidth});
    if(form==='is-phone')check(palette+': phone keeps shortcuts hidden',key.offsetWidth===0,{width:key.offsetWidth});
    else{
     panel.style.width='640px';
     check(palette+' '+form+': wide commands keep shortcuts alongside',key.offsetWidth>0&&key.getBoundingClientRect().top<title.getBoundingClientRect().bottom,{width:key.offsetWidth});
    }
    body.classList.remove('is-phone','is-tablet');
   }
   prompt.remove();
   stage=palette+' narrow notes';
   const paragraph=doc.createElement('p');
   paragraph.style.width='220px';
   paragraph.innerHTML='<kbd>⌘ Shift P</kbd> <kbd>Control+Option+Shift+Command+Return</kbd>';
   const reading=doc.createElement('div');
   reading.className='markdown-preview-view markdown-rendered';
   reading.append(paragraph);
   host.append(reading);
   for(const form of ['desktop','is-phone']){
    state(palette,'off','still-backdrop-off',...(form==='desktop'?[]:['is-mobile',form]));
    const short=paragraph.firstElementChild,long=paragraph.lastElementChild;
    check(palette+' '+form+': long keys wrap within notes and short keys stay compact',paragraph.scrollWidth<=paragraph.clientWidth&&short.offsetHeight<long.offsetHeight&&short.offsetWidth<140,{width:paragraph.scrollWidth,short:short.offsetHeight,long:long.offsetHeight});
    body.classList.remove('is-phone');
   }
   reading.remove();
   stage=palette+' whole-window blocks';
   const winter=['christmas','snowfall','gingerbread'];
   for(const preset of ['paper','mist','sand','sage','graphite','night',...winter,null]){
    state(palette,preset,'still-backdrop-window');
    if(!preset)body.style.setProperty('--still-backdrop-color','#d6e2e8');
    const surfaces={quote:color('blockquote'),embed:color('.markdown-embed'),code:color('pre')};
    check(palette+' '+(preset??'custom')+': whole-window blocks keep texture and a distinct wash',Object.values(surfaces).every(value=>alpha(value)>0&&alpha(value)<1),surfaces);
    if(palette==='theme-dark')check(palette+' '+(preset??'custom')+': input preserves the window material',alpha(color('.audit-input'))>0&&alpha(color('.audit-input'))<1,{input:color('.audit-input')});
   }
   state(palette,'mist','still-backdrop-frame');
   check(palette+': Frame keeps ordinary solid blocks',alpha(color('blockquote'))===1&&alpha(color('pre'))===1,{quote:color('blockquote'),code:color('pre')});
   state(palette,'mist','still-backdrop-window','is-popout-window');
   check(palette+': a separate window keeps ordinary solid blocks',alpha(color('blockquote'))===1,{quote:color('blockquote')});
   state(palette,'mist','still-backdrop-window','is-mobile');
   check(palette+': mobile keeps ordinary solid blocks',alpha(color('blockquote'))===1&&alpha(color('pre'))===1,{quote:color('blockquote'),code:color('pre')});
   state(palette,'off','still-backdrop-off');
   const original={accent:color('.audit-accent'),link:style('.audit-link').color,menu:color('.audit-menu')};
   state(palette,null,'still-backdrop-off','still-preset-accent');
   const noPreset={accent:color('.audit-accent'),link:style('.audit-link').color};
   check(palette+': Preset accent with no palette class preserves Appearance',same(original.accent,noPreset.accent)&&same(original.link,noPreset.link),{original,noPreset});
   for(const preset of winter){
    state(palette,preset,'still-backdrop-off');
    check(palette+' '+preset+': accent stays optional',same(color('.audit-accent'),original.accent),{original});
    state(palette,preset,'still-backdrop-off','still-preset-accent');
    const accent=color('.audit-accent'),link=style('.audit-link').color;
    check(palette+' '+preset+': preset colors reach buttons and links',alpha(accent)===1&&same(accent,token('--still-p-accent'))&&same(link,token('--still-p-link')),{accent,link});
    for(const texture of ['frosted','mottled']){
     state(palette,preset,'still-backdrop-window','still-texture-'+texture);
     const image=view.getComputedStyle(body,'::before').backgroundImage;
     check(palette+' '+preset+': '+texture+' layers grain over gradient',image.includes('url(')&&image.includes('gradient('),{layers:image.length});
    }
   }
   for(const preset of ['paper','sand','sage','night',...winter]){
    state(palette,preset,'still-backdrop-off');
    if(palette==='theme-light')check(preset+': light floating layers inherit the palette',color('.audit-menu')!=='rgb(255, 255, 255)'&&alpha(color('.audit-menu'))===1,{menu:color('.audit-menu'),page:token('--background-primary')});
   }
  }
  stage='stacked tab selection';
  const tabs=element('.audit-tabs');
  const header=doc.createElement('div');
  header.className='workspace-tab-header';
  header.style.transition='none';
  header.innerHTML='<div class="workspace-tab-header-inner"><div class="workspace-tab-header-inner-icon"></div><div class="workspace-tab-header-inner-title">Tempo 笔记</div></div>';
  element('.workspace-tab-container').prepend(header);
  const spineState=()=>{
   const marker=view.getComputedStyle(header.querySelector('.workspace-tab-header-inner-icon'),'::before');
   return {width:header.offsetWidth,weight:Number(style('.audit-tabs .workspace-tab-header-inner-title').fontWeight),marked:marker.content!=='none'&&parseFloat(marker.height)>0&&alpha(marker.backgroundColor)>0,solid:alpha(color('.audit-tabs .workspace-tab-header'))===1};
  };
  for(const palette of ['theme-light','theme-dark'])for(const glass of snippetStyles.length?[false,true]:[false]){
   state(palette,null,'still-backdrop-window',...(glass?['is-translucent']:[]));
   for(const sheet of snippetStyles)sheet.sheet.disabled=!glass;
   tabs.classList.add('mod-stacked');
   header.classList.remove('is-active');
   const idle=spineState();
   header.classList.add('is-active');
   const active=spineState();
   tabs.classList.remove('mod-stacked');
   check(palette+' glass='+glass+': selected spine stands out without shifting panes or marking ordinary tabs',
    active.weight>idle.weight&&active.marked&&!idle.marked&&!spineState().marked&&idle.solid&&active.solid&&idle.width===active.width&&idle.width===40,{idle,active});
  }
  header.remove();
  for(const sheet of snippetStyles)sheet.sheet.disabled=true;
  stage='whole-window selector bounds';
  state('theme-light','mist','still-backdrop-frame');
  const sidebarBaseline=color('.audit-side .markdown-preview-view');
  state('theme-light','mist','still-backdrop-window');
  check('Whole window clears the Bases body',alpha(color('.bases-tbody'))===0,{base:color('.bases-tbody')});
  check('Whole window leaves sidebar reading surfaces alone',same(color('.audit-side .markdown-preview-view'),sidebarBaseline)&&alpha(sidebarBaseline)===1,{sidebar:color('.audit-side .markdown-preview-view'),sidebarBaseline});
  element('.audit-tabs').classList.add('mod-stacked');
  check('Stacked panes keep the Bases body solid',alpha(color('.bases-tbody'))===1,{base:color('.bases-tbody')});
  element('.audit-tabs').classList.remove('mod-stacked');
  state('theme-light','mist','still-backdrop-window','still-peek-soft');
  element('.audit-side').classList.add('is-sidedock-collapsed');element('.audit-side').style.display='flex';
  const fade=parseFloat(style('.audit-side').getPropertyValue('--still-peek-fade'));
  check('Textured whole-window peek avoids a wide flat fade band',fade>0&&fade<=64,{fade,filter:view.getComputedStyle(element('.audit-side'),'::before').backdropFilter});
  element('.audit-side').classList.remove('is-sidedock-collapsed');element('.audit-side').style.removeProperty('display');
  stage='soft peek surface continuity';
  const ribbon=doc.createElement('div');ribbon.className='workspace-ribbon side-dock-ribbon mod-primary is-collapsed';element('.workspace').prepend(ribbon);
  const side=element('.audit-side');side.classList.add('is-sidedock-collapsed');side.style.display='flex';
  for(const palette of ['theme-light','theme-dark'])for(const preset of [null,'mist','sage','night'])for(const backdrop of ['off','frame','window']){
   state(palette,preset,'still-backdrop-'+backdrop,'still-peek-soft','still-peek-ribbon','show-ribbon');
   const expected=token('--still-peek-page, var(--background-secondary)');
   for(const direction of ['left','right']){
    side.classList.toggle('mod-left-split',direction==='left');side.classList.toggle('mod-right-split',direction==='right');
    const gradient=view.getComputedStyle(side,'::before').backgroundImage;
    check(palette+' '+(preset??'default')+' '+backdrop+': '+direction+' soft peek starts in the sidebar surface',gradient.startsWith('linear-gradient(to '+(direction==='left'?'right':'left')+', '+expected+' '),{expected,gradient});
   }
   const gradient=view.getComputedStyle(ribbon,'::after').backgroundImage;
   check(palette+' '+(preset??'default')+' '+backdrop+': ribbon shares the soft peek surface',gradient.startsWith('linear-gradient(to right, '+expected+' '),{expected,gradient});
  }
  ribbon.remove();side.classList.remove('is-sidedock-collapsed','mod-right-split');side.classList.add('mod-left-split');side.style.removeProperty('display');
  stage='Standalone content';
  const sample=doc.createElement('div');
  sample.innerHTML='<a class="internal-link">Link</a><code>Inline</code><span class="search-highlight">Match</span><mark>Highlight</mark><div class="mermaid"></div><div class="table-wrapper"></div>';
  element('.audit-reading').append(sample);
  sample.insertAdjacentHTML('beforeend','<a class="internal-link is-unresolved">Missing</a>');
  const editor=doc.createElement('div');
  editor.className='markdown-source-view mod-cm6';
  editor.innerHTML='<div class="cm-editor cm-s-obsidian"><div class="cm-scroller"><div class="cm-content"><div class="cm-line"><span class="cm-inline-code">Inline</span></div><div class="cm-line HyperMD-codeblock"><span class="cm-inline-code">Fenced</span></div></div></div></div>';
  host.append(editor);
  const fenced=()=>{const s=style('.HyperMD-codeblock .cm-inline-code');return [s.color,s.backgroundColor,s.padding,s.fontSize]};
  sample.insertAdjacentHTML('beforeend','<a class="external-link">Web</a><sup class="footnote-ref"><a class="footnote-link">1</a></sup><div class="footnotes"><a class="footnote-backref">Back</a></div><div class="frontmatter">Metadata</div>');
  for(const palette of ['theme-light','theme-dark']){
   state(palette,'off','still-backdrop-off');
   const content=()=>({link:style('.internal-link').color,hover:token('--link-color-hover'),code:style('.audit-reading div > code').color,block:style('pre code').color,selection:view.getComputedStyle(sample,'::selection').backgroundColor,search:color('.search-highlight'),highlight:color('mark')});
   const original=content(),blockBefore=fenced(),dots=style('.is-unresolved').textDecorationColor;
   const colors={link:'#123456','link-hover':'#654321','inline-code':'#008877',selection:'#1144aa','search-highlight':'#cc0033',highlight:'#118800'};
   for(const [key,value] of Object.entries(colors))body.style.setProperty('--still-'+key+'-color',value);
   const custom=content();
   const ref=style('.footnote-link'),back=style('.footnote-backref');
   await Promise.all(sample.getAnimations({subtree:true}).filter(animation=>animation.transitionProperty==='color').map(animation=>animation.finished));
   check(palette+': footnote links follow custom ink',ref.color===custom.link&&back.color===custom.link,{ref:ref.color,back:back.color});
   check(palette+': footnote interaction',ref.transitionProperty.includes('background-color')&&back.transitionProperty==='opacity',{ref:ref.transitionProperty,back:back.transitionProperty});
   body.classList.add('reduce-motion');
   check(palette+': quiet footnotes',ref.transitionDuration==='0s'&&back.transitionDuration==='0s',{ref:ref.transitionDuration,back:back.transitionDuration});
   body.classList.remove('reduce-motion');
   check(palette+': independent link and hover',custom.link==='rgb(18, 52, 86)'&&custom.hover==='rgb(101, 67, 33)',custom);
   check(palette+': inline code excludes blocks',custom.code==='rgb(0, 136, 119)'&&custom.block===original.block,custom);
   check(palette+': editor tint excludes fenced tokens',style('.cm-line .cm-inline-code').color===custom.code&&JSON.stringify(fenced())===JSON.stringify(blockBefore),{blockBefore,after:fenced()});
   check(palette+': missing links keep their dotted ink',style('.is-unresolved').textDecorationColor===dots,{dots,after:style('.is-unresolved').textDecorationColor});
   check(palette+': independent highlights',alpha(custom.selection)===0.24&&alpha(custom.search)===0.25&&custom.highlight!==original.highlight,custom);
   for(const key of Object.keys(colors))body.style.removeProperty('--still-'+key+'-color');
   check(palette+': restores content defaults',JSON.stringify(content())===JSON.stringify(original),original);
   check(palette+': Dataview follows code without snippets',same(color('.dataview-error'),color('pre')),{error:color('.dataview-error'),code:color('pre')});
   body.classList.add('is-mobile');
   body.classList.add('is-phone');
   check(palette+': phone code inset',style('.audit-reading pre').padding==='14px',{padding:style('.audit-reading pre').padding});
   body.classList.remove('is-phone');
   check(palette+': mobile overflow',style('.mermaid').overflowX==='auto'&&style('.table-wrapper').overflowX==='auto',{table:style('.table-wrapper').overflowX});
  }
  editor.remove();
  body.classList.remove('is-mobile');
  body.style.setProperty('--still-link-color','#123456');
  stage='Print and reduced motion';
  const popouts=windows.getAllWindows().filter(win=>!existing.has(win.id));
  if(popouts.length!==1)throw Error('Cannot identify test window');
  const debug=popouts[0].webContents.debugger;
  debug.attach('1.3');
  try{
   await debug.sendCommand('Emulation.setEmulatedMedia',{media:'print',features:[{name:'prefers-reduced-motion',value:'reduce'}]});
   check('Print and reduced motion active',view.matchMedia('print').matches&&view.matchMedia('(prefers-reduced-motion: reduce)').matches,{});
   check('System quiet footnotes',style('.footnote-link').transitionDuration==='0s'&&style('.footnote-backref').transitionDuration==='0s',{});
   for(const link of sample.querySelectorAll('a')){
    const ink=view.getComputedStyle(link);
    check('Print '+link.className,ink.color===view.getComputedStyle(link.parentElement).color&&ink.textDecorationLine.includes('underline')&&ink.textDecorationColor===ink.color,{ink:ink.color,line:ink.textDecorationLine,underline:ink.textDecorationColor});
   }
   check('Printed code wraps',style('pre').whiteSpace==='pre-wrap'&&style('pre code').whiteSpace==='pre-wrap',{});
   check('Printed code uses paper background',alpha(color('pre'))===0&&alpha(color('pre code'))===0,{block:color('pre'),code:color('pre code')});
  }finally{
   await debug.sendCommand('Emulation.setEmulatedMedia',{media:'',features:[]});
   debug.detach();
  }
  body.style.removeProperty('--still-link-color');
  sample.remove();
  if(snippetStyles.length){
   stage='ANKS snippet integration';snippetStyles.forEach(element=>element.sheet.disabled=false);
   for(const palette of ['theme-light','theme-dark']){
    state(palette,'off','still-backdrop-off','is-translucent');
    check(palette+': glass floats keep the default page tone without a preset',same(color('.audit-menu'),token('--background-primary')),{menu:color('.audit-menu'),page:token('--background-primary')});
    body.style.setProperty('--still-page-color',palette==='theme-light'?'#d6e2e8':'#343029');
    check(palette+': glass floats keep a custom page tone without a preset',same(color('.audit-menu'),token('--background-primary')),{menu:color('.audit-menu'),page:token('--background-primary')});
    for(const backdrop of ['off','frame','window']){
     state(palette,'mist','still-backdrop-'+backdrop,'is-translucent');
     const backgrounds={code:color('pre'),dataview:color('.block-language-dataview pre'),error:color('.dataview-error')};
     check(palette+' '+backdrop+': Dataview output and errors match ordinary code blocks',same(backgrounds.dataview,backgrounds.code)&&same(backgrounds.error,backgrounds.code)&&(backdrop!=='window'||alpha(backgrounds.code)>0&&alpha(backgrounds.code)<1),backgrounds);
    }
    state(palette,'mist','still-backdrop-window','is-translucent','is-mobile');
    const mobileBackgrounds={code:color('pre'),dataview:color('.block-language-dataview pre'),error:color('.dataview-error')};
    check(palette+': mobile Dataview output and errors keep the solid code background',Object.values(mobileBackgrounds).every(value=>same(value,mobileBackgrounds.code)&&alpha(value)===1),mobileBackgrounds);
    state(palette,'mist','still-backdrop-frame','is-translucent');
    check(palette+': glass snippet respects the Frame page',alpha(color('.audit-main-leaf'))===1,{leaf:color('.audit-main-leaf'),page:token('--background-primary')});
    state(palette,'mist','still-backdrop-window','is-translucent');
    check(palette+': code follows the theme background',same(color('pre'),token('--code-background')),{code:color('pre'),token:token('--code-background')});
    element('.audit-tabs').classList.add('mod-stacked');
    check(palette+': glass snippet keeps stacked pages and Bases solid',alpha(color('.audit-main-leaf'))===1&&alpha(color('.bases-tbody'))===1,{leaf:color('.audit-main-leaf'),base:color('.bases-tbody')});
    element('.audit-tabs').classList.remove('mod-stacked');
    state(palette,'paper','still-backdrop-window','is-translucent','still-hide-vault');
    const footer=element('.workspace-sidedock-vault-profile');
    await Promise.all(footer.getAnimations().filter(animation=>animation.animationName==='still-settle').map(animation=>animation.finished));
    check(palette+': hidden vault footer adds no fog patch',alpha(color('.workspace-sidedock-vault-profile'))===0,{footer:color('.workspace-sidedock-vault-profile')});
    const footerButton=element('.workspace-sidedock-vault-profile .clickable-icon');footerButton.tabIndex=0;footerButton.focus();
    const focused=doc.activeElement===footerButton&&footer.matches(':focus-within');
    check(palette+': vault footer keeps its focused surface',focused&&alpha(color('.workspace-sidedock-vault-profile'))>0,{focused,footer:color('.workspace-sidedock-vault-profile')});
    footerButton.blur();
    check(palette+': glass floats use the theme raised surface',same(color('.audit-menu'),token('--still-raised')),{menu:color('.audit-menu'),raised:token('--still-raised')});
   }
  }
  return JSON.stringify({vault:app.vault.getName(),snippets:snippetStyles.length,passed:results.filter(result=>result.pass).length,total:results.length,results});
 }catch(error){
  return JSON.stringify({stage,error:String(error),stack:error.stack,results,passed:results.filter(result=>result.pass).length,total:results.length});
 }finally{leaf.detach();if(oldLeaf)app.workspace.setActiveLeaf(oldLeaf,{focus:false})}
})()`.replaceAll('CANDIDATE',()=>JSON.stringify(candidate)).replaceAll('SNIPPETS',()=>JSON.stringify(snippets));
const run=spawnSync('obsidian',[`vault=${vault}`,'eval',`code=${code}`],{encoding:'utf8',timeout:30000,maxBuffer:4*1024*1024});
if(run.error)throw run.error;
const marker=run.stdout.lastIndexOf('=> ');
const output=(marker>=0?run.stdout.slice(marker+3):run.stdout).trim();
let report;try{report=JSON.parse(output)}catch{throw Error(output||run.stderr)}
writeFileSync(process.argv[3]??'still-appearance-results.json',JSON.stringify(report,null,2)+'\n');
console.log(`${report.passed}/${report.total} passed`);
for(const result of report.results)if(!result.pass)console.log(`FAIL ${result.name}: ${JSON.stringify(result.evidence)}`);
if(report.error)console.log(report.stage+': '+report.stack);
process.exitCode=!report.error&&report.passed===report.total?0:1;
