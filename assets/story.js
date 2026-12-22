"use strict";
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s)), C=window.CHAPTERS, D=window.TOUR_DATA;
const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const sum=a=>a.reduce((x,y)=>x+y,0);
const fmt=x=>new Intl.NumberFormat("ms-MY").format(x);
const pos=i=>((i%3)*50)+"% "+(Math.floor(i/3)*50)+"%";
const ref=t=>"Muka surat "+esc(t);
const currentChapter=Number(document.body.dataset.chapter)||0;
const chapterUrl=n=>"bab-"+String(n).padStart(2,"0")+".html";
const homeUrl="./index.html";
const DETAIL=window.CHAPTER_DETAILS||{};
const chaptersNav=C.map(c=>'<a href="'+chapterUrl(c.n)+'" data-nav="'+c.n+'">Bab '+c.n+' · '+esc(c.title)+'</a>').join("");
$("#chapterNav").innerHTML='<a href="'+homeUrl+'" data-nav="0">Utama</a>'+chaptersNav;
$("#mobileLinks").innerHTML='<a href="'+homeUrl+'">Utama</a><a href="'+homeUrl+'#bab-list">Senarai Bab</a><a href="'+chapterUrl(2)+'#peta">Terokai Peta</a>'+chaptersNav;
$("#mobileLinks").addEventListener("click",()=>$(".mobile-menu").removeAttribute("open"));
document.addEventListener("click",e=>{if(!e.target.closest(".mobile-menu"))$(".mobile-menu").removeAttribute("open")});
if($("#cards"))$("#cards").innerHTML=C.map(c=>'<a class="chapter-card" href="'+chapterUrl(c.n)+'" style="--accent:'+c.color+';--position:'+pos(c.image)+'"><span class="number">BAB '+String(c.n).padStart(2,"0")+'</span><div class="content"><h3>'+esc(c.title)+'</h3><div class="meta"><span>'+(c.count!=null?(c.n===9?'17 program homestay MOTAC':c.count+' '+(c.n===6?'produk kesihatan':'produk')):'Muka surat '+esc(c.pages))+'</span><span class="arr" aria-hidden="true">→</span></div></div></a>').join("");
const navActive=$('#chapterNav a[data-nav="'+currentChapter+'"]');
if(navActive){navActive.classList.add("active");navActive.setAttribute("aria-current","page");const rail=$("#chapterNav");rail.scrollLeft=Math.max(0,navActive.offsetLeft-rail.offsetLeft-rail.clientWidth/2+navActive.offsetWidth/2);}
function makeDataPanel(){return '<section class="data-panel" id="peta" aria-labelledby="data-title"><h3 id="data-title">Peta &amp; inventori produk mengikut PBT</h3><p class="tiny">Klik kawasan PBT pada peta atau gunakan penapis. Inventori selepas penyesuaian kategori dalam Jadual 2.14, muka surat 2-36 (PPPNS, Ogos 2025).</p><div class="filters"><label>Pihak Berkuasa Tempatan<select id="pbtFilter"><option value="">Semua PBT</option>'+D.pbt.map(r=>'<option value="'+r[0]+'">'+r[0]+' · '+esc(r[1])+'</option>').join("")+'</select></label><label>Kategori peta<select id="catFilter"><option value="-1">Semua kategori</option>'+D.categories.map((x,i)=>'<option value="'+i+'">'+esc(x)+'</option>').join("")+'</select></label><button id="resetMap" type="button">Tetapkan Semula</button></div><div class="map-grid"><div class="map-card"><div class="map-panel-title"><h4>Taburan produk pelancongan</h4><span>Sempadan PBT Negeri Selangor</span></div><div class="map-body"><div class="map-surface" id="mapSurface"><canvas id="pbtMap" role="img" aria-label="Peta sempadan PBT Selangor. Gunakan pilihan PBT untuk memilih kawasan.">Peta interaktif memerlukan pelayar yang menyokong Canvas.</canvas><div id="leafletPbtMap" hidden aria-label="Peta interaktif PBT Negeri Selangor"></div></div><div class="map-toolbar"><div class="map-legend" id="mapLegend" aria-label="Skala warna jumlah produk"></div><button type="button" id="fitMap" hidden title="Kembali ke paparan seluruh Selangor">⌂ Papar semua</button></div><div id="mapInfo" class="map-info" aria-live="polite"></div><p class="tiny" id="mapBaseNote" hidden></p><p class="tiny map-source">Sempadan rujukan daripada dashboard Kemudahan Kesihatan Selangor; bukan sempadan ukur rasmi. Tiada titik lokasi produk dipetakan.</p></div></div><div class="chart-card"><h4 id="chartTitle">Inventori semua kategori</h4><strong class="chart-total" id="chartTotal">711</strong><span class="chart-total-label" id="chartTotalLabel"> produk dalam inventori 2025</span><div id="bars" class="chart-lines"></div><h4 style="margin-top:15px">Kedatangan pelancong negeri (juta orang)</h4><div class="trend" id="trend" aria-label="Kedatangan pelancong Selangor 2019–2024"></div><p class="tiny">Sumber: Carta 2.15, muka surat 2-37. Trend negeri tidak berubah mengikut penapis PBT.</p></div></div><details><summary>Lihat jadual inventori penuh (12 PBT)</summary><div class="table-scroll"><table id="inventory"><thead><tr><th>PBT</th>'+D.categories.map(c=>'<th>'+esc(c)+'</th>').join("")+'<th>Jumlah</th></tr></thead><tbody>'+D.pbt.map(r=>'<tr><td>'+esc(r[0])+'</td>'+r[2].map(n=>'<td>'+n+'</td>').join("")+'<td>'+sum(r[2])+'</td></tr>').join("")+'</tbody><tfoot><tr><td>Jumlah</td>'+D.categories.map((_,i)=>'<td>'+sum(D.pbt.map(r=>r[2][i]))+'</td>').join("")+'<td>'+sum(D.pbt.map(r=>sum(r[2])))+'</td></tr></tfoot></table></div></details><p class="tiny" style="margin-top:10px">Nota kategori: 59 ialah produk kesihatan termasuk perubatan moden; 17 ialah Program Pengalaman Homestay MOTAC, bukan jumlah inap desa atau inap dusun. Rujuk Bab 6 dan Bab 9 untuk perincian skop.</p></section>'}
function topicId(t){return "topik-"+t[0].replaceAll(".","-")}
function figureMarkup(f,cover=false,c=null){
 const credit=esc(f.credit)+" · "+(cover?esc(f.page):"Muka surat "+esc(f.page));
 const label=esc(f.caption);
 return '<figure '+(f.stateMap?'id="'+(f.src.includes("bab-02")?f.src.split("/").pop().replace(".webp",""):"peta-negeri")+'" ':"")+'class="'+(cover?"chapter-photo":"topic-figure"+(f.stateMap?" state-map":""))+'"><button type="button" class="zoom-figure" data-src="'+esc(f.src)+'" data-caption="'+label+' · '+credit+'" aria-label="Besarkan gambar: '+label+'"><img src="'+esc(f.src)+'" alt="'+label+'" width="'+f.w+'" height="'+f.h+'" '+(cover?'fetchpriority="high"':'loading="lazy" decoding="async"')+'>'+
 (cover&&c.count!=null?'<span class="scene-stat"><strong>'+c.count+'</strong><span>'+esc(c.countNote||"Produk dalam inventori Ogos 2025")+'</span></span>':'')+
 '<span class="photo-expand">↗ Besarkan</span></button><figcaption><strong>'+label+'</strong> '+credit+'</figcaption></figure>';
}

function profileMarkup(profile,figures){
 const rows=profile.rows,fmtArea=n=>new Intl.NumberFormat("en-MY",{minimumFractionDigits:2,maximumFractionDigits:2}).format(n);
 const area=rows.reduce((s,r)=>s+r.area,0),mukim=rows.reduce((s,r)=>s+r.mukim,0),pbtCount=new Set(rows.flatMap(r=>r.pbts)).size;
 const original=figures.find(f=>!f.stateMap),map=figures.find(f=>f.stateMap);
 let seq=0;
 const table='<div class="profile-table-shell"><h3>Jadual 1.1: Maklumat Asas Mengikut Daerah di Negeri Selangor</h3><div class="profile-table-scroll" tabindex="0" role="region" aria-label="Jadual maklumat asas daerah"><table class="profile-table"><thead><tr><th scope="col">Daerah</th><th scope="col">Pihak Berkuasa Tempatan (PBT)</th><th scope="col">Bil. Mukim</th><th scope="col">Luas (hek.)</th></tr></thead><tbody>'+
 rows.map((r,i)=>'<tr data-profile-row="'+i+'"><th scope="row">'+esc(r.name)+'</th><td><ol start="'+(seq+1)+'">'+r.pbts.map(p=>{seq++;return '<li>'+esc(p)+'</li>'}).join("")+'</ol></td><td>'+r.mukim+'</td><td>'+fmtArea(r.area)+'</td></tr>').join("")+
 '</tbody><tfoot><tr><th colspan="2" scope="row">Jumlah</th><td>'+mukim+'</td><td>'+fmtArea(area)+'</td></tr></tfoot></table></div><p class="profile-note">'+esc(profile.note)+'</p><p class="profile-source">'+esc(profile.source)+'</p>'+
 (original?'<details class="profile-doc"><summary>Lihat Jadual 1.1 asal (PPPNS)</summary><div class="topic-visuals">'+figureMarkup(original)+'</div></details>':'')+'</div>';
 if(!map)return table;
 const mapTitle=esc(map.caption),mapCredit=esc(map.credit)+' · Muka surat '+esc(map.page);
 const overlay='<svg class="district-overlay" viewBox="0 0 '+map.w+' '+map.h+'" preserveAspectRatio="none" aria-label="Pilih daerah pada peta">'+rows.map((r,i)=>'<path d="'+esc(r.path)+'" data-profile-district="'+i+'" tabindex="0" role="button" aria-pressed="false" aria-label="'+esc(r.name)+'" fill-rule="evenodd"><title>'+esc(r.name)+'</title></path>').join("")+'</svg>';
 const mapPanel='<section id="peta-negeri" class="profile-map" aria-labelledby="profile-map-title"><div class="profile-map-head"><div><h3 id="profile-map-title">Peta Negeri Selangor</h3><p>Klik mana-mana daerah pada peta atau pilih daripada senarai untuk melihat maklumatnya.</p></div><button class="zoom-figure profile-map-expand" type="button" data-src="'+esc(map.src)+'" data-caption="'+mapTitle+' · '+mapCredit+'" aria-label="Besarkan peta asal">↗ Besarkan peta asal</button></div>'+
 '<div class="profile-map-layout"><figure class="profile-map-figure"><div class="profile-map-image"><img src="'+esc(map.src)+'" alt="'+mapTitle+'" width="'+map.w+'" height="'+map.h+'" loading="lazy" decoding="async">'+overlay+'</div><figcaption><strong>'+mapTitle+'</strong><span>'+mapCredit+'</span></figcaption></figure>'+
 '<aside class="profile-district-panel" aria-label="Maklumat daerah"><label for="profile-district-select">Pilih daerah</label><select id="profile-district-select"><option value="">Semua daerah</option>'+rows.map((r,i)=>'<option value="'+i+'">'+esc(r.name)+'</option>').join("")+'</select><div class="profile-district-summary" aria-live="polite" aria-atomic="true"><h4 id="profile-district-name">Negeri Selangor</h4><div class="district-summary-metrics"><div><span>Keluasan (hek.)</span><strong id="profile-district-area">'+fmtArea(area)+'</strong></div><div><span>Bilangan mukim</span><strong id="profile-district-mukim">'+mukim+'</strong></div></div><h5>Pihak Berkuasa Tempatan</h5><div id="profile-district-pbts"><p>'+pbtCount+' PBT di seluruh Negeri Selangor.</p></div><p class="profile-note" id="profile-district-note" hidden>'+esc(profile.note)+'</p></div><button type="button" id="profile-district-reset" class="profile-reset" hidden>↺ Tetapkan semula</button></aside></div><p class="profile-map-note">Kawasan interaktif mengikut sempadan pada imej Rajah 1.4; peta dan petunjuk asal dikekalkan.</p></section>';
 return table+mapPanel;
}
function initProfileMap(){
 const panel=document.querySelector(".profile-map");
 const detail=DETAIL[1]?.topics.find(t=>t.profile);
 if(!panel||!detail)return;
 const rows=detail.profile.rows,select=document.querySelector("#profile-district-select"),reset=document.querySelector("#profile-district-reset");
 const paths=[...panel.querySelectorAll("[data-profile-district]")],tableRows=[...document.querySelectorAll("[data-profile-row]")];
 const fmtArea=n=>new Intl.NumberFormat("en-MY",{minimumFractionDigits:2,maximumFractionDigits:2}).format(n);
 function setDistrict(value){
  const r=value===""?null:rows[Number(value)];if(value!==""&&!r)return;
  select.value=value;
  document.querySelector("#profile-district-name").textContent=r?r.name:"Negeri Selangor";
  document.querySelector("#profile-district-area").textContent=fmtArea(r?r.area:rows.reduce((s,r)=>s+r.area,0));
  document.querySelector("#profile-district-mukim").textContent=r?r.mukim:rows.reduce((s,r)=>s+r.mukim,0);
  const pbts=document.querySelector("#profile-district-pbts");
  pbts.replaceChildren();
  if(r){const ul=document.createElement("ul");for(const name of r.pbts){const li=document.createElement("li");li.textContent=name;ul.append(li)}pbts.append(ul)}
  else{const p=document.createElement("p");p.textContent=new Set(rows.flatMap(r=>r.pbts)).size+" PBT di seluruh Negeri Selangor.";pbts.append(p)}
  document.querySelector("#profile-district-note").hidden=!(r&&["Gombak","Hulu Langat"].includes(r.name));
  reset.hidden=!r;
  for(const p of paths){const active=p.dataset.profileDistrict===value;p.classList.toggle("is-active",active);p.setAttribute("aria-pressed",String(active))}
  for(const tr of tableRows)tr.classList.toggle("is-active",tr.dataset.profileRow===value);
 }
 function activatePath(p){setDistrict(p.dataset.profileDistrict);if(matchMedia("(max-width: 920px)").matches){const info=panel.querySelector(".profile-district-panel");const rect=info.getBoundingClientRect();if(rect.top<0||rect.top>innerHeight-150)info.scrollIntoView({block:"nearest",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}}
 for(const p of paths){p.addEventListener("click",()=>activatePath(p));p.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();activatePath(p)}})}
 select.addEventListener("change",()=>setDistrict(select.value));reset.addEventListener("click",()=>{setDistrict("");select.focus()});
 setDistrict("");
}

function topicHtml(c,t,i,info){
 const detail=info.topics[i]||{};
 const items=detail.items||t[4]||[];
 const figures=(detail.figs||[]).map(slug=>info.figures.find(f=>f.src.endsWith("-"+slug+".webp"))).filter(Boolean);
 const metrics=detail.metrics||[];
 const no=c.n===11?"Tema "+(i+1):t[0];
 const emphasis=detail.leadEmphasis;
 const lead=emphasis&&t[3].startsWith(emphasis)?'<p class="intro-lead"><strong>'+esc(emphasis)+'</strong>'+esc(t[3].slice(emphasis.length))+'</p>':'<p>'+esc(t[3])+'</p>';
 const definitions=(detail.definitions||[]).map(d=>'<div class="definition-item"><p class="definition-intro">'+esc(d.intro)+'</p><blockquote class="definition-quote"><p>“'+esc(d.quote)+'”</p></blockquote></div>').join("");
 return '<section class="detail-topic'+(c.n!==11&&t[0].split(".").length>2?" subtopic":"")+'" id="'+topicId(t)+'" aria-labelledby="heading-'+topicId(t)+'"><div class="topic-heading"><span class="topic-index">'+esc(no)+'</span><h2 id="heading-'+topicId(t)+'">'+esc(t[1])+'</h2></div>'+
 (detail.objectiveIntro?'<div class="goal-card"><h3>Matlamat</h3>'+lead+'</div><p class="objective-intro">'+esc(detail.objectiveIntro)+'</p>':lead)+
 (detail.add||[]).map(x=>'<p>'+esc(x)+'</p>').join("")+
 (definitions?'<div class="definition-list">'+definitions+'</div>':'')+
 (metrics.length?'<div class="detail-metrics">'+metrics.map(([v,l])=>'<div class="metric-tile"><strong>'+esc(v)+'</strong><span>'+esc(l)+'</span></div>').join("")+'</div>':'')+
 (detail.objectiveIntro?'<ol class="objective-grid" aria-label="Enam objektif PPPNS">'+items.map((x,j)=>'<li><span class="objective-number" aria-hidden="true">'+String(j+1).padStart(2,"0")+'</span><p>'+esc(x)+'</p></li>').join("")+'</ol>':(items.length||detail.extraItems?.length?'<ul class="detail-items">'+[...items,...(detail.extraItems||[])].map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul>':''))+
 (detail.profile?profileMarkup(detail.profile,figures):figures.length?(detail.figureDisclosure?'<details class="objective-source"><summary>'+esc(detail.figureDisclosure)+'</summary>':'')+'<div class="topic-visuals">'+figures.map(f=>figureMarkup(f)).join("")+'</div>'+(detail.figureDisclosure?'</details>':''):'')+
 '<p class="source-line">Rujukan PPPNS · '+ref(t[2])+(c.n===11?' · Ringkasan tematik, bukan subtopik bernombor rasmi.':'')+'</p></section>';
}
function chapterHtml(c){
 const info=DETAIL[c.n];if(!info)return '<article class="wrap" style="padding:40px 0"><h1>Bab '+c.n+' · '+esc(c.title)+'</h1>'+c.topics.map(t=>'<section><h2>'+esc(t[1])+'</h2><p>'+esc(t[3])+'</p></section>').join("")+'</article>';
 const prev=c.n>1?C[c.n-2]:null,next=c.n<C.length?C[c.n]:null;
 return '<article class="story-section" id="bab-'+c.n+'" style="--accent:'+c.color+'"><div class="chapter-hero"><div class="wrap"><div class="breadcrumb"><a href="'+homeUrl+'">Utama</a><span>›</span><a href="'+homeUrl+'#bab-list">Terokai Bab</a><span>›</span><span>Bab '+c.n+'</span></div><div class="chapter-hero-grid"><div><span class="eyebrow">Bab '+String(c.n).padStart(2,"0")+' · PPPNS</span><h1>'+esc(c.title)+'</h1><p>'+esc(c.desc)+'</p><div class="hero-meta"><span>'+esc(ref(c.pages))+'</span><span>'+c.topics.length+(c.n===11?' tema ringkasan':' subtopik')+'</span></div></div>'+figureMarkup(info.cover,true,c)+'</div></div></div>'+
 '<div class="wrap chapter-reading"><aside class="chapter-toc"><h2>Kandungan Bab '+c.n+'</h2><nav aria-label="Subtopik bab">'+
 (c.n===2?'<a class="toc-main map-toc" href="#bab-02-zon"><span>↗</span><span>Peta zon & kategori Selangor</span></a>':'')+
 (c.n!==2?c.topics.flatMap((t,i)=>{const map=(info.topics[i]?.figs||[]).map(slug=>info.figures.find(f=>f.stateMap&&f.src.endsWith("-"+slug+".webp"))).find(Boolean);return map?['<a class="toc-main map-toc" href="#peta-negeri"><span>↗</span><span>Peta Negeri Selangor</span></a>']:[]}).join(""):"")+
 c.topics.map((t,i)=>'<a class="'+(c.n!==11&&t[0].split(".").length>2?"toc-sub":"toc-main")+'" href="#'+topicId(t)+'"><span>'+esc(c.n===11?String(i+1).padStart(2,"0"):t[0])+'</span><span>'+esc(t[1])+'</span></a>').join("")+
 (c.n===2?'<a href="#peta"><span>↗</span><span>Peta interaktif & inventori</span></a>':'')+
 '</nav><p class="toc-note">Ringkasan berpandukan dokumen PPPNS. Klik visual untuk paparan lebih besar.'+(c.n===11?' Bab 11 tidak mempunyai subtopik bernombor dalam dokumen asal; kandungan diringkaskan kepada tiga tema.':'')+'</p></aside><div class="chapter-content">'+c.topics.map((t,i)=>topicHtml(c,t,i,info)).join("")+'</div></div>'+
 (c.n===2?'<div class="wrap">'+makeDataPanel()+'</div>':'')+
 '<div class="wrap chapter-nav-bottom"><a href="'+(prev?chapterUrl(prev.n):homeUrl+'#bab-list')+'"><span aria-hidden="true">←</span><span><small>'+(prev?'Bab '+prev.n:'Utama')+'</small>'+esc(prev?prev.title:"Senarai semua bab")+'</span></a><a href="'+(next?chapterUrl(next.n):homeUrl+'#bab-list')+'"><span><small>'+(next?'Bab '+next.n:'Utama')+'</small>'+esc(next?next.title:"Senarai semua bab")+'</span><span aria-hidden="true">→</span></a></div></article>';
}
if(currentChapter&&$("#stories"))$("#stories").innerHTML=chapterHtml(C.find(c=>c.n===currentChapter));
if(currentChapter===1)initProfileMap();
let ticking=false;
function updateNav(){
 const max=document.documentElement.scrollHeight-innerHeight;
 $("#progress").style.width=(max>0?Math.min(100,window.scrollY/max*100):0)+"%";
 $("#backtop").hidden=window.scrollY<600;
 const links=$$(".chapter-toc nav a:not(.map-toc)");
 if(links.length){
  let current=links[0]; const headerBottom=$("header").getBoundingClientRect().bottom+90;
  for(const a of links){let el=document.getElementById(a.hash.slice(1));if(el&&el.getBoundingClientRect().top<=headerBottom)current=a}
  for(const a of links){a.classList.toggle("current",a===current);if(a===current)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current")}
 }
 ticking=false;
}
window.addEventListener("scroll",()=>{if(!ticking){requestAnimationFrame(updateNav);ticking=true;}},{passive:true});
$("#backtop").onclick=()=>window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});updateNav();
const stats=$("#ringkasan");
if(stats&&"IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
 const io=new IntersectionObserver(entries=>{if(!entries[0].isIntersecting)return;io.disconnect();const start=performance.now();const run=t=>{let f=Math.min((t-start)/900,1);stats.querySelectorAll("[data-count]").forEach(e=>{const n=Number(e.dataset.count);e.textContent=(n*(1-Math.pow(1-f,3))).toFixed(Number(e.dataset.decimals||0));});if(f<1)requestAnimationFrame(run);};requestAnimationFrame(run);},{threshold:.3});io.observe(stats);
}
const dlg=$("#imageDialog");
if(dlg){
 let trigger=null;
 document.addEventListener("click",e=>{const b=e.target.closest(".zoom-figure");if(!b)return;trigger=b;$("#zoomImage").src=b.dataset.src;$("#zoomImage").alt=b.querySelector("img")?.alt||"";$("#zoomCaption").textContent=b.dataset.caption;if(typeof dlg.showModal==="function")dlg.showModal();else window.open(b.dataset.src,"_blank","noopener");});
 $("#imageClose").onclick=()=>dlg.close();
 dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
 dlg.addEventListener("close",()=>{if(trigger)trigger.focus({preventScroll:true});$("#zoomImage").removeAttribute("src")});
}

if($("#peta")){
// Chart and map. Real geographic boundary outlines from existing Selangor GIS dashboard.
function decodePolyline(s){let i=0,lat=0,lng=0,out=[];while(i<s.length){let b,shift=0,res=0;do{b=s.charCodeAt(i++)-63;res|=(b&31)<<shift;shift+=5}while(b>=32);lat+=(res&1)?~(res>>1):(res>>1);shift=0;res=0;do{b=s.charCodeAt(i++)-63;res|=(b&31)<<shift;shift+=5}while(b>=32);lng+=(res&1)?~(res>>1):(res>>1);out.push([lat/1e5,lng/1e5]);}return out}
const lookup=new Map(D.pbt.map(r=>[r[1].toLowerCase(),r]));
const polygons=(window.B?.pbt||[]).map(([name,rings])=>({name,row:lookup.get(name.toLowerCase()),rings:rings.map(decodePolyline)})).filter(p=>p.row);
const districts=(window.B?.daerah||[]).map(([name,rings])=>({name,rings:rings.map(decodePolyline)}));
const canvas=$("#pbtMap"), ctx=canvas.getContext("2d");let shapes=[],hov=null,geoMap=null,geoLayers=[],geoBounds=null;
const cols=["#e2ecf8","#b0cbe5","#7aa8d1","#3e78ae","#143f6a"];
let minX=Infinity,maxX=-Infinity,minY=Infinity,maxY=-Infinity;
for(const p of polygons)for(const ring of p.rings)for(const [lat,lng] of ring){minX=Math.min(minX,lng);maxX=Math.max(maxX,lng);minY=Math.min(minY,lat);maxY=Math.max(maxY,lat);}
const metric=r=>Number($("#catFilter").value)===-1?sum(r[2]):r[2][Number($("#catFilter").value)];
const selected=()=>$("#pbtFilter").value;
function mapDraw(){
 if(geoMap){updateLeaflet();drawLegend();return;}
 if(!ctx)return;const w=canvas.clientWidth||300,h=canvas.clientHeight||300,dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);shapes=[];
 if(!polygons.length){ctx.fillStyle="#526b82";ctx.font="13px system-ui";ctx.fillText("Peta sempadan tidak tersedia.",16,35);return;}
 const pad=20,s=Math.min((w-pad*2)/(maxX-minX),(h-pad*2)/(maxY-minY));const offX=(w-(maxX-minX)*s)/2,offY=(h-(maxY-minY)*s)/2;
 const proj=([lat,lng])=>[offX+(lng-minX)*s,offY+(maxY-lat)*s];
 const max=Math.max(...D.pbt.map(metric),1),focus=selected();
 for(const p of polygons){const path=new Path2D();let big=null,bigLen=0;for(const ring of p.rings){if(!ring.length)continue;ring.forEach((point,i)=>{const [x,y]=proj(point);if(i===0)path.moveTo(x,y);else path.lineTo(x,y)});path.closePath();if(ring.length>bigLen){big=ring;bigLen=ring.length;}}
  ctx.fillStyle=cols[Math.min(4,Math.floor(metric(p.row)/max*4.999))];ctx.globalAlpha=focus&&focus!==p.row[0]?.45:1;ctx.fill(path);ctx.globalAlpha=1;ctx.strokeStyle=focus===p.row[0]||hov===p.row[0]?"#e0ad1b":"#f8fbff";ctx.lineWidth=focus===p.row[0]||hov===p.row[0]?2.8:1.3;ctx.stroke(path);
  let center=null;if(big){const points=big.map(proj);center=[sum(points.map(q=>q[0]))/points.length,sum(points.map(q=>q[1]))/points.length];}shapes.push({path,row:p.row,center});
 }
 // District dashed references; no fake site pins.
 ctx.setLineDash([3,4]);ctx.strokeStyle="#244b7355";ctx.lineWidth=.8;for(const d of districts)for(const r of d.rings){ctx.beginPath();r.forEach((v,i)=>{const [x,y]=proj(v);i===0?ctx.moveTo(x,y):ctx.lineTo(x,y)});ctx.closePath();ctx.stroke()}ctx.setLineDash([]);
 ctx.textAlign="center";ctx.textBaseline="middle";ctx.font="bold 10px system-ui";for(const shape of shapes){if(!shape.center)continue;let [x,y]=shape.center;const [cx,cy]=shape.center;if(shape.row[0]==="MBSA"){x-=20;y-=12}else if(shape.row[0]==="MBPJ"){x+=10;y-=13}if(x!==cx||y!==cy){ctx.strokeStyle="#466d91";ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(x,y+3);ctx.stroke();}ctx.lineWidth=3;ctx.strokeStyle="#f8fbff";ctx.strokeText(shape.row[0],x,y);ctx.fillStyle="#123a5c";ctx.fillText(shape.row[0],x,y);}
 ctx.textAlign="left";ctx.font="11px system-ui";ctx.fillStyle="#315577";ctx.fillText("N ↑",w-34,15);
 drawLegend();
}

function drawLegend(){const max=Math.max(...D.pbt.map(metric),1);$("#mapLegend").innerHTML='<span>0</span>'+cols.map(v=>'<i style="background:'+v+'"></i>').join("")+'<span>'+max+' produk</span>';}
function layerStyle(row){const max=Math.max(...D.pbt.map(metric),1),focus=selected(),active=focus===row[0],hover=hov===row[0];return{color:active||hover?"#f4d44e":"#f5faff",weight:active||hover?3:1.6,opacity:focus&&!active&&!hover?.67:1,fillColor:cols[Math.min(4,Math.floor(metric(row)/max*4.999))],fillOpacity:focus&&!active&&!hover?.20:active||hover?.70:.49};}
function popupContent(row){const cat=Number($("#catFilter").value);return '<div class="pbt-popup"><small>'+esc(row[0])+'</small><strong>'+esc(row[1])+'</strong><b>'+fmt(metric(row))+'</b><span>'+esc(cat<0?"Produk dalam inventori 2025":D.categories[cat])+'</span></div>';}
function updateLeaflet(){for(const item of geoLayers){item.layer.setStyle(layerStyle(item.row));if(item.layer.isPopupOpen()){if(selected()===item.row[0])item.layer.setPopupContent(popupContent(item.row));else item.layer.closePopup();}}}
function fitGeo(animate=false){if(geoMap&&geoBounds&&geoBounds.isValid())geoMap.fitBounds(geoBounds,{padding:[24,24],maxZoom:11,animate:animate&&!matchMedia("(prefers-reduced-motion: reduce)").matches});}
function initLeaflet(){
 if(!window.L||!polygons.length||geoMap)return;
 const L=window.L,host=$("#leafletPbtMap"),mapNote=$("#mapBaseNote");
 host.hidden=false;
 let map;
 try{
  map=L.map(host,{zoomControl:true,scrollWheelZoom:false,minZoom:6,maxZoom:19,zoomSnap:.25,zoomDelta:.5,fadeAnimation:true,zoomAnimation:true,preferCanvas:true});
  const sat=L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",{attribution:"Tiles © Esri — Maxar, Earthstar Geographics and the GIS User Community",maxZoom:19,maxNativeZoom:18});
  const road=L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',maxZoom:19});
  const topo=L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",{attribution:"Tiles © Esri — Esri, HERE, Garmin, USGS, NGA and contributors",maxZoom:19,maxNativeZoom:18});
  for(const layer of [sat,road,topo]){
   let good=0,failed=0;
   layer.on("tileload",()=>{good++;if(map.hasLayer(layer))mapNote.hidden=true});
   layer.on("tileerror",()=>{failed++;if(map.hasLayer(layer)&&!good&&failed>=3){mapNote.hidden=false;mapNote.textContent="Peta asas tidak dapat dimuatkan. Pilih peta asas lain; sempadan dan penapis masih tersedia.";}});
   layer.on("add",()=>{good=0;failed=0;mapNote.hidden=true});
  }
  // Each encoded ring represents an existing boundary outline, with no invented points.
  const pbtGroup=L.featureGroup(),districtGroup=L.featureGroup();
  const ringPolygons=rings=>rings.filter(r=>r.length>=3).map(r=>[r]);
  for(const p of polygons){
   const layer=L.polygon(ringPolygons(p.rings),{...layerStyle(p.row),smoothFactor:.8});
   layer.bindTooltip(p.row[0],{permanent:true,direction:"center",className:"pbt-label",opacity:1,interactive:false});
   layer.bindPopup(()=>popupContent(p.row),{maxWidth:240,minWidth:130,className:"tour-popup"});
   layer.on("click",()=>{ $("#pbtFilter").value=p.row[0];chartRender();layer.setPopupContent(popupContent(p.row));});
   layer.on("mouseover",()=>{hov=p.row[0];layer.setStyle(layerStyle(p.row));info(p.row);});
   layer.on("mouseout",()=>{hov=null;layer.setStyle(layerStyle(p.row));info(D.pbt.find(r=>r[0]===selected()));});
   pbtGroup.addLayer(layer);geoLayers.push({row:p.row,layer});
  }
  for(const d of districts)districtGroup.addLayer(L.polygon(ringPolygons(d.rings),{color:"#e4edf9",weight:1.5,opacity:.85,fill:false,dashArray:"5 5",interactive:false}));
  sat.addTo(map);pbtGroup.addTo(map);districtGroup.addTo(map);
  L.control.layers({"Satelit":sat,"Jalan":road,"Topografi":topo},{"Sempadan PBT":pbtGroup,"Sempadan Daerah":districtGroup},{position:"topright",collapsed:true}).addTo(map);
  geoBounds=pbtGroup.getBounds();geoMap=map;canvas.hidden=true;$("#fitMap").hidden=false;$("#mapSurface").classList.add("is-leaflet");
  map.invalidateSize({pan:false});fitGeo();drawLegend();updateLeaflet();
  map.on("baselayerchange",()=>{mapNote.hidden=true;});
  $("#fitMap").onclick=()=>fitGeo(true);
 }catch(err){
  if(map)map.remove();geoMap=null;geoLayers=[];geoBounds=null;canvas.hidden=false;host.hidden=true;$("#fitMap").hidden=true;$("#mapSurface").classList.remove("is-leaflet");mapDraw();
 }
}
// Load the mapping library only when the map is approached. Keep the original
// interactive Canvas map available if the dependency cannot be loaded.
function loadLeaflet(){
 const css=document.createElement("link"),script=document.createElement("script");css.rel="stylesheet";css.href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";script.src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";script.async=true;
 let styleReady=false,scriptReady=false,failed=false;
 const ready=()=>{if(!failed&&styleReady&&scriptReady)initLeaflet();};
 const fail=()=>{failed=true;$("#mapBaseNote").hidden=false;$("#mapBaseNote").textContent="Peta asas dalam talian belum tersedia; peta sempadan interaktif masih boleh digunakan.";};
 css.onload=()=>{styleReady=true;ready();};script.onload=()=>{scriptReady=true;ready();};css.onerror=script.onerror=fail;
 document.head.appendChild(css);document.head.appendChild(script);
}

function info(row){const cat=Number($("#catFilter").value);$("#mapInfo").textContent=row?row[1]+" · "+fmt(metric(row))+" "+(cat<0?"produk":D.categories[cat])+" (inventori 2025).": "Selangor · "+fmt(sum(D.pbt.map(metric)))+" "+(cat<0?"produk":D.categories[cat])+". Pilih kawasan untuk butiran."}
function chartRender(){const key=selected();const filtered=key?D.pbt.filter(r=>r[0]===key):D.pbt;const totals=D.categories.map((_,i)=>sum(filtered.map(r=>r[2][i])));const total=sum(totals);const cat=Number($("#catFilter").value);$("#chartTitle").textContent=key?"Inventori "+key:"Inventori Selangor";$("#chartTotal").textContent=fmt(cat<0?total:totals[cat]);$("#chartTotalLabel").textContent=cat<0?" produk dalam inventori 2025":" · "+D.categories[cat];const max=Math.max(...totals,1);
 $("#bars").innerHTML=D.categories.map((name,i)=>'<div class="barline" style="'+(cat>=0&&cat!==i?"opacity:.47":"")+'"><span>'+esc(name)+'</span><span class="track"><i style="width:'+(totals[i]/max*100)+'%;background:'+C[i+2].color+'"></i></span><strong>'+totals[i]+'</strong></div>').join("");
 info(filtered.length===1?filtered[0]:null);mapDraw();
}
$("#trend").innerHTML=D.visitors.map((v,i)=>'<div class="trend-col"><div class="trend-bar" style="height:'+v/8.5*100+'%"><b>'+v.toFixed(2)+'</b></div><span>'+(2019+i)+'</span></div>').join("");
function hit(ev){const r=canvas.getBoundingClientRect(),x=(ev.clientX-r.left)*(canvas.width/r.width),y=(ev.clientY-r.top)*(canvas.height/r.height);return shapes.find(p=>ctx.isPointInPath(p.path,x,y));}
canvas.addEventListener("click",ev=>{const p=hit(ev);if(p){$("#pbtFilter").value=p.row[0];chartRender();}});
canvas.addEventListener("mousemove",ev=>{const p=hit(ev);const code=p?p.row[0]:null;if(code!==hov){hov=code;mapDraw();}if(p)info(p.row);else info(D.pbt.find(r=>r[0]===selected()));});
canvas.addEventListener("mouseleave",()=>{hov=null;mapDraw();info(D.pbt.find(r=>r[0]===selected()))});
$("#pbtFilter").onchange=$("#catFilter").onchange=chartRender;
$("#resetMap").onclick=()=>{$("#pbtFilter").value="";$("#catFilter").value="-1";hov=null;chartRender();if(geoMap){geoMap.closePopup();fitGeo(true);}};
const resizeMap=()=>{if(geoMap)geoMap.invalidateSize({pan:false});else mapDraw();};
if("ResizeObserver" in window)new ResizeObserver(resizeMap).observe($("#mapSurface"));else window.addEventListener("resize",resizeMap);
chartRender();
if("IntersectionObserver" in window){const mapIO=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){mapIO.disconnect();loadLeaflet();}},{rootMargin:"600px"});mapIO.observe($("#mapSurface"));}else loadLeaflet();

}
// Preserve deep links and scroll anchors, including map and chapter subtopics.
if(location.hash){const target=document.getElementById(location.hash.slice(1));if(target)setTimeout(()=>target.scrollIntoView(),100)}
