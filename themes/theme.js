(() => {
 const root=document.documentElement;
 const config=window.OpenAAThemeConfig || {};
 const preview=root.hasAttribute('data-oa-preview');
 const query=new URLSearchParams(location.search);
 const validDate=s=>/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
 function refresh(){
  delete root.dataset.oaFestival;
  root.dataset.oaTheme='classic';
  try{
   if(!config.enabled)return;
   const theme=(preview&&query.get('theme'))||config.theme;
   if(!['classic','minimal','dark'].includes(theme))return;
   const parts=new Intl.DateTimeFormat('en-US',{timeZone:config.zone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
   const d=Object.fromEntries(parts.map(p=>[p.type,p.value]));
   const now=[d.year,d.month,d.day].join('-');
   const active=config.events.filter(e=>e.enabled&&validDate(e.start)&&validDate(e.end)&&e.start<=now&&now<e.end).sort((a,b)=>b.priority-a.priority)[0];
   const festival=preview&&query.has('festival')?query.get('festival'):active?.id;
   root.dataset.oaTheme=theme;
   if(['spring','christmas','newyear'].includes(festival))root.dataset.oaFestival=festival;
  }catch{root.dataset.oaTheme='classic'}
 }
 refresh();
 addEventListener('pageshow',refresh);
 document.addEventListener('visibilitychange',refresh);
 setInterval(refresh,60000);
})();