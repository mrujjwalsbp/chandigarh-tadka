const one = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const search = one('input');
const clearSearch = one('label button');
const sections = all('details');
const tabs = all('.rail a');
const filters = all('[data-filter]');
const rail = one('.rail');
let diet = 'all';
function update(){
  const query = search.value.trim().toLowerCase();
  clearSearch.hidden = !search.value;
  filters.forEach(button => button.setAttribute('aria-pressed',button.dataset.filter===diet));
  sections.forEach((section,index)=>{
    const category = section.querySelector('h3').textContent.toLowerCase();
    let count = 0;
    for(const item of section.querySelectorAll('article')){
      const match = category.includes(query)||item.textContent.toLowerCase().includes(query);
      item.hidden = !match || (diet!=='all' && item.dataset.diet!==diet);
      if(!item.hidden) count++;
    }
    section.hidden = tabs[index].hidden = !count;
    section.open = true;
  });
  one('[role=status]').hidden = sections.some(section=>!section.hidden);
  rail.scrollLeft=0;
  track();
}
search.oninput=update;
clearSearch.onclick=()=>{search.value='';update();search.focus()};
filters.forEach(button=>button.onclick=()=>{diet=button.dataset.filter;update()});
one('[role=status] button').onclick=()=>{diet='all';clearSearch.click()};
tabs.forEach((tab,index)=>tab.onclick=()=>{sections[index].open=true});
function navigation(open){
  one('#links').classList.toggle('open',open);
  one('#toggle').setAttribute('aria-expanded',open);
}
one('#toggle').onclick=()=>navigation(!one('#links').classList.contains('open'));
document.addEventListener('click',event=>{
  if(!event.target.closest('#toggle')) navigation(false);
});
document.addEventListener('keydown',event=>{if(event.key==='Escape')navigation(false)});
const links=all('#links a');
let previous;
function track(){
  const offset=one('header').offsetHeight;
  const visible=sections.filter(section=>!section.hidden);
  const current=visible.filter(section=>section.getBoundingClientRect().top<=offset+100).pop()||visible[0];
  const active=tabs[sections.indexOf(current)];
  if(active!==previous){
    previous=active;
    tabs.forEach(tab=>tab.classList.toggle('active',tab===active));
    if(active) rail.scrollLeft=active.offsetLeft-12;
  }
  const page=links.filter(a=>one(a.hash).getBoundingClientRect().top<=offset+60).pop()||links[0];
  all('#links a,.bottom a').forEach(a=>a.classList.toggle('active',a.hash===page.hash));
}
window.addEventListener('scroll',track,{passive:true});
track();
one('.controls').hidden=false;
const dialog=one('dialog');
if(dialog.showModal){
  all('#gallery a').forEach(a=>a.onclick=event=>{
    event.preventDefault();
    dialog.querySelector('img').src=a.href;
    dialog.querySelector('img').alt=a.querySelector('img').alt;
    dialog.showModal();
  });
  dialog.onclick=()=>dialog.close();
}
