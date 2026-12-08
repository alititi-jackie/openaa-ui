const $=s=>document.querySelector(s);
const status=$('#status');
async function get(p){const r=await fetch(p);if(!r.ok)throw Error(p);return r.text()}
async function copy(){status.textContent=await OpenAAUI.copyText(location.href)?'已复制预览链接':'请复制浏览器地址栏中的链接'}
async function init(){
 const [head,foot,grid,share,list,config]=await Promise.all(['templates/header.html','templates/footer.html','icons/grid.svg','icons/share.svg','sites.json','themes/config.json'].map(get));
 window.OpenAAThemeConfig=JSON.parse(config);
 await import('./themes/theme.js');
 const root=document.documentElement;
 const choices={theme:[['classic','经典蓝','#1a73e8'],['minimal','超简白','#fff'],['dark','深夜黑','#151d2b']],festival:[['none','无装饰','transparent'],['spring','春节','#ae202c'],['christmas','圣诞','#075742'],['newyear','元旦','#26377a']]};
 const state={theme:root.dataset.oaTheme,festival:root.dataset.oaFestival||'none'};
 for(const [key,items] of Object.entries(choices)){
  for(const [id,label,color] of items){
   const b=document.createElement('button');
   b.dataset.value=id;b.setAttribute('aria-pressed',String(id===state[key]));
   b.innerHTML='<i aria-hidden="true" class="swatch"></i>'+label;
   b.firstChild.style.background=color;
   b.onclick=()=>{state[key]=id;location.search=new URLSearchParams(state).toString()};
   $('#'+key).append(b);
  }
 }
 $('#sample').innerHTML=head.replace('/logo.png','assets/brand/logo.png')+'<div class="demo"><b>探索更多，让生活更简单。</b><p>生活指南 · 中文地名 · 旅游攻略 · 常用导航</p></div>'+foot;
 $('.oa-brand img').src='assets/brand/logo.png';$('.oa-brand').href='https://go.openaa.com/';$('.oa-brand small').textContent='Go导航';
 const menu=$('#sitesMenu'),btn=$('[data-sites-btn]');
 btn.innerHTML=grid;$('#share-page').innerHTML=share;
 for(const site of JSON.parse(list)){
  const a=document.createElement('a');a.textContent=site.label;a.href=site.url;
  if(site.id==='go')a.setAttribute('aria-current','page');
  menu.append(a);$('.oa-footer-row:last-of-type').append(a.cloneNode(true));
 }
 $('.oa-footer-copy').textContent='© '+new Date().getFullYear()+' OpenAA · Go导航';
 OpenAAUI.bindMenu(btn,menu);
 $('#copy').onclick=copy;
 $('#share-page').onclick=async()=>{try{if(navigator.share)await navigator.share({title:document.title,url:location.href});else await copy()}catch(e){if(e.name!=='AbortError')await copy()}};
 status.textContent=Array.from(document.querySelectorAll('[aria-pressed=true]'),b=>b.textContent).join(' · ');
}
init().catch(e=>{status.textContent='预览加载失败，请刷新重试';console.error(e)});