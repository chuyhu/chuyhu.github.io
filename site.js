(() => {
const $ = selector => document.querySelector(selector);
const snapshots = new Map([
 ['heqin-zhu/structRFM',83], ['zang0902/EM-Net',84], ['heqin-zhu/NCBench',3], ['chuyhu/LncRFM',5],
 ['yuhoo0302/Segment-Anything-Model-for-Medical-Images',171]
]);
const stars = new Map();
function starBadge(url){
 const repo = new URL(url).pathname.slice(1);
 const value = stars.get(repo) ?? snapshots.get(repo);
 const note = stars.has(repo) ? '' : (zh?' · 快照':' · snapshot');
 return link(url+'/stargazers',`<span class="repo-stars">★ ${value ?? '—'}${note}</span>`);
}
const buttons = [...document.querySelectorAll('#filters button')];
const translated = [...document.querySelectorAll('[data-cn]')];
translated.forEach(el => el.dataset.en = el.innerHTML);
let zh = false, active = 0;
const link = (url, text) => `<a target="_blank" rel="noopener" href="${url}">${text}</a>`;
const scholar = id => 'https://scholar.google.com/citations?view_op=view_citation&user=Pac69T0AAAAJ&citation_for_view=Pac69T0AAAAJ:' + id;
const news = [
 ['Se3iqnhoufwC','ReTIF','Our paper on RNA–compound interactions was accepted at <strong>AAAI 2027</strong>.','我们的 RNA 与小分子相互作用研究已被 <strong>AAAI 2027</strong> 接收。'],
 ['lncrfm','LncRFM','Our foundation model for long non-coding RNA is available on <strong>bioRxiv</strong>.','我们的长链非编码 RNA 基础模型预印本已上线 <strong>bioRxiv</strong>。'],
 ['hqOjcs7Dif8C','structRFM','Our structure-guided RNA foundation model appeared in <strong>Nature</strong>.','结构引导的 RNA 基础模型发表于 <strong>Nature</strong>。'],
 ['eQOLeE2rZwMC','NC-Bench & NCFold','Our work on non-canonical RNA base pairs appeared at <strong>ICLR</strong>.','非经典 RNA 碱基配对研究发表于 <strong>ICLR</strong>。'],
];
function render(){
 $('#updates').innerHTML = news.map(([id,label,en,cn])=>{
   const paper = papers.find(p => p[0]===id);
   return `<div class="item"><time>${paper[1]}</time><div>${link(paper[8] || scholar(id),label)} · ${zh?cn:en}</div></div>`;
 }).join('');
 $('#publication-heading').textContent=(zh?['代表作','全部论文','RNA 论文','医学影像论文']:['Selected publications','All publications','RNA publications','Medical imaging publications'])[active];
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===active));
 const subset = papers.filter(p=>[p[7],true,p[6],!p[6]][active]);
 $('#list').innerHTML = subset.map(([id,year,venue,title,authors,count,rna,selected,url,code])=>
 `<article>
 <div class="meta"><span>${venue} ${year}</span> ${venue==='AAAI'?(zh?'已接收':'Accepted'):''}</div>
 <h3>${link(url || scholar(id),title)}</h3>
 <div class="authors">${authors.replace('Ao Chang','<strong>Ao Chang</strong>').replace(/[#*]+/g,'<sup>$&</sup>')}</div>
 <div class="links">${id==='lncrfm'?link(url,'LncRFM · bioRxiv ↗'):link(scholar(id),venue==='AAAI'?'bioRxiv 2026 · Scholar ↗':'Scholar ↗')} ${code?link(code,zh?'代码 ↗':'Code ↗')+starBadge(code):''}
 ${count ? (zh?'被引 '+count:'Cited by '+count):''}</div></article>`).join('');
}
buttons.forEach((button,i)=>button.onclick=()=>{active=i;render()});
$('#language').onclick=()=>{
 zh=!zh;
 document.documentElement.lang=zh?'zh-CN':'en';
 translated.forEach(el=>el.innerHTML=el.dataset[zh?'cn':'en']);
 $('#language').textContent=zh?'EN':'中文';
 render();
};
render();
for(const repo of snapshots.keys()){
 fetch('https://api.github.com/repos/'+repo,{referrerPolicy:'no-referrer'})
 .then(r=>r.ok?r.json():null).then(data=>{
   if(!Number.isInteger(data?.stargazers_count)) return;
   stars.set(repo,data.stargazers_count);
   document.querySelectorAll('.repo-stars').forEach(el=>{
     if(el.parentElement.href==='https://github.com/'+repo+'/stargazers')
       el.textContent='★ '+data.stargazers_count;
   });
 }).catch(()=>{}); // Keep the labeled snapshot when offline or rate limited.
}
})();