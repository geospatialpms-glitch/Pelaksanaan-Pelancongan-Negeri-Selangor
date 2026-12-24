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
/* Gold navigation: native details dropdown, accessible keyboard and click dismissal. */
const chapterMenu=$("#chapterMenu");
if(currentChapter&&document.body.classList.contains("chapter-page")){
 const nav=document.querySelector("header.site-header .nav");
 if(nav&&!nav.querySelector(".chapter-brand")){
  const brand=document.createElement("a");
  brand.className="chapter-brand";brand.href=homeUrl;brand.setAttribute("aria-label","PLANMalaysia Selangor – Utama");
  const image=document.createElement("img");image.src="assets/planmalaysia-original.webp";image.alt="Jabatan Perancangan Bandar dan Desa Negeri Selangor (PLANMalaysia Selangor)";image.width=400;image.height=100;brand.append(image);nav.prepend(brand);
 }
}
if(chapterMenu){
 const summary=chapterMenu.querySelector("summary");
 chapterMenu.addEventListener("click",e=>{if(e.target.closest("a"))chapterMenu.open=false});
 document.addEventListener("click",e=>{if(chapterMenu.open&&!chapterMenu.contains(e.target))chapterMenu.open=false});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&chapterMenu.open){e.preventDefault();chapterMenu.open=false;summary.focus()}});
 chapterMenu.addEventListener("focusout",e=>{if(e.relatedTarget&&!chapterMenu.contains(e.relatedTarget))chapterMenu.open=false});
}else if($("#chapterNav")&&$("#mobileLinks")&&$(".mobile-menu")){
 $("#chapterNav").innerHTML='<a href="'+homeUrl+'" data-nav="0">Utama</a>'+chaptersNav;
$("#mobileLinks").innerHTML='<a href="'+homeUrl+'">Utama</a><a href="'+homeUrl+'#bab-list">Senarai Bab</a><a href="'+chapterUrl(2)+'#peta">Terokai Peta</a>'+chaptersNav;
$("#mobileLinks").addEventListener("click",()=>$(".mobile-menu").removeAttribute("open"));
document.addEventListener("click",e=>{if(!e.target.closest(".mobile-menu"))$(".mobile-menu").removeAttribute("open")});
const navActive=$('#chapterNav a[data-nav="'+currentChapter+'"]');
if(navActive){navActive.classList.add("active");navActive.setAttribute("aria-current","page");const rail=$("#chapterNav");rail.scrollLeft=Math.max(0,navActive.offsetLeft-rail.offsetLeft-rail.clientWidth/2+navActive.offsetWidth/2);}

}
if($("#cards"))$("#cards").innerHTML=C.map(c=>'<a class="chapter-card" href="'+chapterUrl(c.n)+'" style="--accent:'+c.color+';--position:'+pos(c.image)+'"><span class="number">BAB '+String(c.n).padStart(2,"0")+'</span><div class="content"><h3>'+esc(c.title)+'</h3><div class="meta"><span>'+(c.count!=null?(c.n===9?'17 program homestay MOTAC':c.count+' '+(c.n===6?'produk kesihatan':'produk')):'Muka surat '+esc(c.pages))+'</span><span class="arr" aria-hidden="true">→</span></div></div></a>').join("");
function makeDataPanel(){return '<section class="chapter2-map" id="peta" aria-labelledby="chapter2-map-title"><div id="bab-02-zon"></div><div id="chapter2-map-app"><h2 id="chapter2-map-title">Peta Interaktif Pelancongan Negeri Selangor</h2><p>Memuatkan data pelancongan Bab 2…</p></div></section>'}
function topicId(t){return "topik-"+t[0].replaceAll(".","-")}
function isPolicyPopup(c,t){return c.n===2&&["2.2.1","2.2.2","2.2.3"].includes(t[0])}
function policyPopupAttrs(id){return ' data-policy-topic="'+esc(id)+'" aria-haspopup="dialog" aria-controls="policyDialog"'}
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

function policyFrameworkMarkup(levels){
 const icons={"global":"<svg viewBox=\"0 0 56 56\" aria-hidden=\"true\"><circle cx=\"28\" cy=\"28\" r=\"21\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\"/><ellipse cx=\"28\" cy=\"28\" rx=\"10\" ry=\"21\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M8 28h40M12 16h32M12 40h32\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg>","national":"<svg viewBox=\"0 0 56 56\" aria-hidden=\"true\"><!-- Simplified country boundary: Natural Earth 1:110m, public domain --><path d=\"M2.00,20.88L2.47,20.40L4.70,21.59L4.91,22.99L6.71,22.66L7.60,21.54L8.22,21.80L9.83,23.44L10.97,25.26L11.13,27.10L10.84,28.34L11.11,29.27L11.30,30.89L12.26,31.64L13.33,34.04L13.28,34.96L11.35,35.15L8.77,33.13L5.55,30.97L5.23,29.58L3.66,27.76L3.28,25.50L2.30,24.02L2.60,22.04L2.00,20.88ZM50.46,27.22L48.10,26.76L44.97,26.76L44.03,29.86L42.98,30.80L41.58,34.59L39.36,35.17L36.78,34.41L35.48,34.65L33.89,36.02L32.15,35.83L30.40,36.38L28.53,34.84L28.08,33.02L30.08,33.95L32.18,33.45L32.73,31.14L33.89,30.63L37.15,30.04L39.11,27.88L40.44,26.16L41.69,27.57L42.26,26.64L43.56,26.73L43.72,24.99L43.84,23.65L45.94,21.76L47.31,19.63L48.41,19.62L49.81,21.00L49.93,22.18L51.73,22.94L54.00,23.76L53.81,24.83L51.98,24.96L52.47,26.29L50.46,27.22Z\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\".6\" stroke-linejoin=\"round\"/></svg>","state":"<svg viewBox=\"0 0 56 56\" aria-hidden=\"true\"><path d=\"M45.2,25.1L44.6,25.9L44.1,27.2L44,28L43.6,28.8L43.9,29.9L43,29.7L42.1,29.7L41.3,29.6L41.9,29L41.8,28.2L41.3,27.6L40.5,27.5L39.8,27.2L38.9,27.2L38.2,26.9L37.7,27.5L36.9,28L36.1,28.2L35.4,27.9L34.8,27.2L33.8,27.6L33,27.4L32.4,25.6L31.3,25.6L31.3,24.7L30.4,24.7L30.7,23.4L30.7,22.6L30.6,21.2L31.4,21.1L31.9,21.9L32.5,22.5L33.3,22.8L34.4,22.9L35.1,23.2L35.9,23.1L36.6,23.7L37.5,23.7L38.3,23.4L39.1,23.2L39.9,22.8L40.2,21.7L41.3,22L42.6,22.5L42.9,23.3L43.6,23.8L44.1,24.5L45,25.1ZM43.1,40.2L42.4,39.7L41.9,38.5L41.8,37.6L41.4,36.6L41.1,35.7L40.6,35.1L41,34.4L41,33.5L41.7,32.7L41.7,31.8L41.2,31.2L41.3,30.3L42,29.7L42.7,30.1L43.6,30.1L43.6,29.1L44,28L44.1,27.2L44.6,26.6L45.2,25.3L46,25.7L46.7,26.1L47.5,26.1L48.3,26.4L48.7,27.3L48.8,28.1L48.7,29L49,29.7L49.5,30.4L49.2,31.3L49.2,32.1L49.3,33.1L49.6,33.9L49.3,34.6L48.6,34.9L48.3,35.6L48,36.5L46.5,40.3L43.1,40.2ZM26.2,7.5L26.7,6.9L27.4,6.6L28.2,6.7L28.5,7.4L29.2,7.8L29.8,8.3L30.7,8.6L31.1,9.3L31.8,9.7L32.4,10.2L33.1,10.7L33.9,10.9L34.3,10.2L35.1,9.8L35.6,9.2L35.9,8.5L36.3,7.7L37.2,7.6L37.8,8.3L38.2,9L39.1,9.4L39.8,9.8L40.6,9.9L41.3,10.3L42,10.7L42.3,11.5L43,12L43.1,12.8L43.7,13.3L44,14L43.8,14.9L43.5,15.6L42.8,15.9L42.5,16.6L42.1,17.7L42.5,18.4L42.7,19.2L43.2,20.2L42.7,20.8L42.2,21.6L41.5,21.9L40.7,21.5L40.1,22.3L39.6,23.1L38.8,23.6L38.1,23.3L37.3,23.8L36.2,23.7L35.8,23L34.9,23.1L33.4,22.9L32.5,22.5L31.9,22L31.5,21.3L31.2,19.2L31.6,18L29.4,15.7L27.4,14L27,12.1L27.3,11.2L26.9,10.3L27,9.5L26.8,8.7L26.4,8ZM23.8,39.1L22.7,39.3L22.8,37.5L23.5,36.7L24,37.3L24,38.7ZM25.4,36.9L24.5,38.3L24.1,37.4L24.7,36.9L25.4,36.4ZM25.6,36.2L25,36.8L25.6,36.2ZM24.9,34.2L24.6,35L23.6,35.9L22.7,37L22.2,38.5L21.4,38.8L21.4,37.7L21.5,36.6L21.4,35.8L21.1,35L21.8,34.5L21.9,33.6L22.3,32.4L22.5,31.6L23.7,31.5L24.6,33L24.9,34.2ZM22,32.6L21.3,33.7L21.6,32.7L20.7,32.7L20.3,31.9L21.3,30.8L21.8,31.6L22.1,32.3ZM24.9,31.6L23.9,30.9L23.6,29.2L24.4,29.2L24.7,30.1L25,31.5ZM26.6,35.2L25,36.4L24.3,37.1L24.1,36.2L24.8,35.2L25.6,35.3L26.4,35.2ZM30,28.5L31.7,29.7L31.1,30.2L31,31.2L30.6,32.1L31.5,32.1L31.8,32.8L32.3,33.9L33.2,34.3L34.1,34.1L34.8,34.7L34.6,35.5L34.8,36.3L34.5,37L33.5,37.3L31.6,37.3L29.9,37.3L30.2,36.6L29.4,36.5L29,37.3L28.5,38.4L28,39L27.2,38.2L27.2,39.1L26.2,38.6L25.3,39.6L24.4,39.7L24.7,38.9L25.3,37.8L26,36.6L26.8,35.9L27.4,35.4L27.5,33.8L27.6,33L26.7,32L25.8,31.2L25.4,29.5L26.3,29.8L27,29.2L27.9,29.2L29,28.8L30,28.5ZM26.6,34.2L26.7,35.1L24.9,35.4L25.1,34.2L25.4,33.3L25.5,32.5L26.5,32.9L26.8,33.6ZM28.6,43.6L28.1,43L28.9,42.7L28.6,43.6ZM35.4,36.2L38,41.2L38.7,41.9L37.5,44.3L37.5,45.4L36.1,45.4L36.1,46.9L36.2,48.2L35.3,48.2L34.3,47.9L31.7,46.8L30.7,45.9L30.3,45.2L29.5,44.8L30.3,44.9L29.8,43.9L29.1,43L27.9,42.5L27,42.5L26.4,41.9L25.3,41.5L24.6,40.8L25,39.9L26.1,38.7L26.9,39.3L26.7,38.4L27.5,38.7L28.3,38.9L28.6,37.8L29.3,36.6L30.2,36.6L29.9,37.3L31.5,37.2L33.5,37.3L34.4,36.8L35.4,36.2ZM18.5,17.8L21.1,16L27.4,14L29.4,15.7L31.6,18L31.2,19.2L31.2,21.1L30.6,22.6L30.7,23.4L30.1,24.5L31.3,24.7L31.3,25.6L32.4,25.6L32.4,28.8L31.5,28.5L29,28.6L27.9,28.8L27,29.2L26.3,29.8L25.4,29.5L25.3,28.3L25.2,27.5L24.9,26.8L24.7,26L23.8,25.1L23,24.5L22.1,24.2L21.1,24.2L20.7,23.3L20.6,22.3L20.1,21.4L19.4,20L18.7,19.3L17.9,18.1ZM32.4,27.2L33.2,27.6L34.3,27.6L35.4,28L36.3,28.2L37.3,28L37,29L36.8,30L37.3,30.8L38.1,31.3L38.4,32.2L37.9,32.9L38.4,33.7L39.1,34L40.1,33.7L40.8,34.1L40.8,35L40.6,35.8L39.2,36.2L35.7,36.2L34.8,36.3L34.6,35.5L34.5,34.7L33.9,34.1L33,33.9L32.3,33.2L31.8,32.4L30.6,32.1L30.9,31.4L31,30.6L31.3,29.9L30,28.5L31.4,28.5L32.2,28.6L32.4,27.2ZM8,4.7L9.5,4.6L10.5,4.6L12.1,4L12.3,5L13.3,5.6L13.8,6.2L13,6.9L13.4,7.6L14,6.8L14.8,6.6L15.6,6.5L16.1,7.1L16.7,7.6L17.6,7.4L18.2,8.4L17.2,8L17.2,8.9L18.1,8.5L18.9,8.8L19.4,7.9L19.4,8.8L20.1,9.1L20.5,8.4L20.7,9.2L21.5,9.1L20.9,9.6L21.7,9.6L22.6,9.7L23.4,9.5L23.5,10.5L23.8,11.2L24.6,11.3L25.3,11L26,10.7L26.8,10.5L27.3,11.2L27,12L27.4,14L21.1,16L18.5,17.8L17.7,17.9L17.2,16.6L16.8,15.7L16.5,14.9L16,14.1L15.3,13.2L14.4,12.6L13.6,11.7L12.6,11.5L11.5,10.8L11.3,9.7L10.2,8.6L9.4,8.1L8.2,8.2L7.6,7.7L7.1,6.6L6.4,5.9L7.2,5.4L8,4.7ZM41.4,36.3L41.7,37.3L41.9,38.1L42.3,39L43,40L41.7,40.2L42.1,46.2L41.8,46.9L41.5,47.6L41,48.3L41,49.3L40.2,49.5L40.3,50.5L39.2,50.3L38.5,49.6L37.4,49L36.4,48.9L35.7,48.4L36.1,46.9L36.1,45.4L37.5,45.4L37.5,44.3L39.2,42.2L38,41.2L35.4,36.2L39.2,36.2L40.4,36.1L40.5,35.2L41.2,35.7Z\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\".25\" stroke-linejoin=\"round\"/></svg>"};
 return '<figure class="policy-framework" aria-labelledby="policy-framework-title"><h3 id="policy-framework-title">Rajah 2.1: Rangka Kerja Dasar Perancangan Pelancongan</h3><div class="policy-flow"><div class="policy-hub"><span>ASAS</span><strong>PPPNS</strong><span>PENYEDIAAN</span></div><div class="policy-connectors" aria-hidden="true"><svg viewBox="0 0 120 300" preserveAspectRatio="none"><path d="M0 93 L36 50 H116 M0 150 H116 M0 207 L36 250 H116" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/><circle cx="2" cy="93" r="3" fill="currentColor"/><circle cx="2" cy="150" r="3" fill="currentColor"/><circle cx="2" cy="207" r="3" fill="currentColor"/><circle cx="116" cy="50" r="3" fill="currentColor"/><circle cx="116" cy="150" r="3" fill="currentColor"/><circle cx="116" cy="250" r="3" fill="currentColor"/></svg></div><div class="policy-levels">'+levels.map((l,i)=>'<a class="policy-level policy-'+esc(l.icon)+'" href="#'+esc(l.target)+'"'+policyPopupAttrs(l.target)+' aria-label="Terokai dasar perancangan '+esc(l.name)+'"><div class="policy-level-copy"><strong>'+esc(l.name)+'</strong><span>'+l.lines.map(esc).join('<br>')+'</span></div><span class="policy-emblem" aria-hidden="true">'+(icons[l.icon]||'')+'</span></a>').join('')+'</div></div><figcaption>Sumber: PPPNS (Ogos, 2025). <span>Klik peringkat dasar untuk paparan maklumat.</span></figcaption></figure>';
}
function clusterSectionsMarkup(sections){
 return '<div class="cluster-card-grid" aria-label="Dua rujukan kluster pelancongan">'+sections.map(section=>{
  const id="topik-2-2-4-"+section.letter.toLowerCase();
  return '<button type="button" class="cluster-card cluster-'+esc(section.letter.toLowerCase())+'"'+policyPopupAttrs(id)+'><span class="cluster-letter">'+esc(section.letter)+'</span><strong>'+esc(section.title)+'</strong><span class="cluster-short">'+esc(section.short)+'</span><span class="cluster-card-action">Lihat maklumat <span aria-hidden="true">↗</span></span></button>';
 }).join("")+'</div>';
}
function clusterDetailMarkup(section,id){
 const photo=section.photo;
 return '<section class="detail-topic cluster-modal-content" aria-labelledby="heading-'+esc(id)+'"><div class="topic-heading"><span class="topic-index">'+esc(section.letter)+'</span><h2 id="heading-'+esc(id)+'">'+esc(section.title)+'</h2></div><p>'+esc(section.intro)+'</p><h3 class="cluster-list-title">'+esc(section.listTitle)+'</h3><ol class="cluster-groups" type="a">'+section.groups.map(group=>'<li><strong>'+esc(group.title)+'</strong><ol type="i">'+group.items.map(item=>'<li>'+esc(item)+'</li>').join("")+'</ol></li>').join("")+'</ol>'+
 (section.after||[]).map(p=>'<p>'+esc(p)+'</p>').join("")+
 (photo?'<figure class="cluster-source-photo"><img src="'+esc(photo.src)+'" alt="'+esc(photo.caption)+'" width="'+photo.w+'" height="'+photo.h+'" decoding="async"><figcaption><strong>'+esc(photo.caption)+'</strong><span>Sumber: '+esc(photo.credit)+'</span></figcaption></figure>':'')+
 '<p class="source-line">Rujukan PPPNS · Muka surat 2-5</p></section>';
}

function servicesMarkup(t,s){
 const id=topicId(t), total=s.districts.reduce((a,d)=>a+d[1],0);
 const group=(letter,title,body)=>'<div class="svc-group"><h3><span class="svc-letter">'+letter+'</span>'+esc(title)+'</h3>'+body+'</div>';
 const metrics=s.agencyMetrics.map(([v,l,meta])=>'<div class="svc-metric"><strong>'+esc(v)+'</strong><span>'+esc(l)+'</span><small>'+esc(meta)+'</small></div>').join("");
 const guides=s.guides.map(g=>'<div class="svc-guide"><h4>'+esc(g.title)+'</h4><div class="svc-guide-values">'+g.metrics.map(([v,l])=>'<div><strong>'+esc(v)+'</strong><span>'+esc(l)+'</span></div>').join("")+'</div><p>'+esc(g.description)+'</p></div>').join("");
 const bars=s.districts.map(([name,count],i)=>'<button class="svc-bar" type="button" data-hks-name="'+esc(name)+'" data-hks-value="'+count+'" aria-pressed="'+(i===2)+'" aria-label="'+esc(name)+': '+count+' orang, '+(count/total*100).toFixed(1)+' peratus"><span class="svc-bar-label">'+esc(name)+'</span><span class="svc-track"><span class="svc-fill" style="--bar-width:'+(count/7*100)+'%"></span></span><strong>'+count+'</strong></button>').join("");
 return '<section class="detail-topic subtopic svc-topic" id="'+id+'" aria-labelledby="heading-'+id+'"><div class="topic-heading"><span class="topic-index">2.5.2</span><h2 id="heading-'+id+'">'+esc(t[1])+'</h2></div><p>'+esc(s.intro)+'</p>'+
 group("A","Agensi Pelancongan",s.agency.map(x=>'<p>'+esc(x)+'</p>').join("")+'<div class="svc-metrics">'+metrics+'</div>')+
 group("B","Pemandu Pelancong",'<p>'+esc(s.guidesIntro)+'</p><div class="svc-guide-grid">'+guides+'</div><p class="svc-note">'+esc(s.note)+'</p>'+
 '<div class="svc-chart" id="servicesHksChart"><div class="svc-chart-head"><div><h4>Carta 2.23: Hos Komuniti Setempat Selangor Mengikut Daerah, 2024</h4><p>Bilangan HKSS (orang)</p></div><div class="svc-total"><strong>'+total+'</strong><span>HKS berdaftar</span></div></div><div class="svc-bars" role="group" aria-label="Pilih daerah untuk melihat bilangan HKS">'+bars+'</div><div class="svc-selection" aria-live="polite" aria-atomic="true"><span id="svcHksName">Hulu Selangor</span><strong id="svcHksStat">7 orang · 31.8%</strong></div><p class="svc-zero">Nota: Tiada HKS berdaftar di Petaling, Sepang dan Gombak.</p><div class="svc-chart-footer"><span>Sumber: Tourism Selangor (Julai 2025).</span><a href="#peta" id="svcHksMap">Terokai peta HKS ↗</a></div></div>')+
 group("C","Malim Gunung Perhutanan",'<div class="svc-mountain"><div><p>'+esc(s.mountain)+'</p></div><div class="svc-mountain-stat"><strong>171</strong><span>Malim Gunung Perhutanan berdaftar</span><small>2024 · Negeri Selangor</small></div></div>'+figureMarkup(s.photo))+
 '<p class="source-line">Rujukan PPPNS · Muka surat 2-42 hingga 2-43</p></section>';
}
function initServicesChart(){
 const chart=$("#servicesHksChart");if(!chart)return;
 const bars=Array.from(chart.querySelectorAll("[data-hks-name]"));
 const total=bars.reduce((sum,b)=>sum+Number(b.dataset.hksValue),0);
 let selected=bars.find(b=>b.getAttribute("aria-pressed")==="true")||bars[0];
 function show(b){const count=Number(b.dataset.hksValue);$("#svcHksName").textContent=b.dataset.hksName;$("#svcHksStat").textContent=count+" orang · "+(count/total*100).toFixed(1)+"%";}
 bars.forEach(b=>{
  b.addEventListener("click",()=>{selected=b;bars.forEach(x=>x.setAttribute("aria-pressed",String(x===b)));show(b);});
  b.addEventListener("mouseenter",()=>show(b));
  b.addEventListener("mouseleave",()=>show(selected));
  b.addEventListener("focus",()=>show(b));
  b.addEventListener("blur",()=>show(selected));
 });
 $("#svcHksMap").addEventListener("click",()=>{
  const metric=$("#m2Metric");if(!metric||!Array.from(metric.options).some(o=>o.value==="hosts"))return;
  metric.value="hosts";metric.dispatchEvent(new Event("change",{bubbles:true}));
  const area=$("#m2Area");if(area&&selected&&Array.from(area.options).some(o=>o.value===selected.dataset.hksName)){area.value=selected.dataset.hksName;area.dispatchEvent(new Event("change",{bubbles:true}));}
 });
}

function natureIntroMarkup(t,detail,info){
 const id=topicId(t), figures=detail.figs.map(slug=>info.figures.find(f=>f.src.endsWith("-"+slug+".webp"))).filter(Boolean);
 const lead=esc(t[3]).replace("165 produk pelancongan alam semula jadi","<strong>165 produk pelancongan alam semula jadi</strong>");
 return '<section class="detail-topic" id="'+id+'" aria-labelledby="heading-'+id+'"><div class="topic-heading"><span class="topic-index">'+esc(t[0])+'</span><h2 id="heading-'+id+'">'+esc(t[1])+'</h2></div><p>'+lead+'</p>'+
 '<ul class="nature-categories" aria-label="Lima kategori produk pelancongan alam semula jadi">'+detail.categories.map((x,i)=>'<li class="nature-category nature-category-'+i+'"><span class="nature-icon-frame" aria-hidden="true"><span class="nature-icon"></span></span><span class="nature-category-label">'+esc(x)+'</span></li>').join("")+'</ul>'+
 detail.add.map(x=>'<p>'+esc(x)+'</p>').join("")+
 (detail.landscapePhotos?.length?'<div class="nature-photo-pair"><div class="nature-photo-grid">'+detail.landscapePhotos.map(f=>figureMarkup(f)).join("")+'</div><p class="nature-photo-caption">'+esc(detail.landscapeCaption)+'</p></div>':(figures[0]?'<div class="topic-visuals">'+figureMarkup(figures[0])+'</div>':''))+
 '<p>'+esc(detail.afterLandscape)+'</p>'+
 (figures.length>1?'<div class="topic-visuals">'+figures.slice(1).map(f=>figureMarkup(f)).join("")+'</div>':'')+
 '<p class="source-line">Rujukan PPPNS · '+ref(t[2])+'</p></section>';
}
function topicHtml(c,t,i,info){
 const detail=info.topics[i]||{};
 if(c.n===2&&t[0]==="2.5.2"&&detail.services)return servicesMarkup(t,detail.services);
 if(c.n===3&&t[0]==="3.1"&&detail.categories)return natureIntroMarkup(t,detail,info);
 const items=detail.items||t[4]||[];
 const figures=(detail.figs||[]).map(slug=>info.figures.find(f=>f.src.endsWith("-"+slug+".webp"))).filter(Boolean);
 const metrics=detail.metrics||[];
 const no=t[0];
 const emphasis=detail.leadEmphasis;
 const lead=emphasis&&t[3].startsWith(emphasis)?'<p class="intro-lead"><strong>'+esc(emphasis)+'</strong>'+esc(t[3].slice(emphasis.length))+'</p>':'<p>'+esc(t[3])+'</p>';
 const definitions=(detail.definitions||[]).map(d=>'<div class="definition-item"><p class="definition-intro">'+esc(d.intro)+'</p><blockquote class="definition-quote"><p>“'+esc(d.quote)+'”</p></blockquote></div>').join("");
 return '<section class="detail-topic'+(t[0].split(".").length>2?" subtopic":"")+'" id="'+topicId(t)+'" aria-labelledby="heading-'+topicId(t)+'"><div class="topic-heading"><span class="topic-index">'+esc(no)+'</span><h2 id="heading-'+topicId(t)+'">'+esc(t[1])+'</h2></div>'+
 (detail.clusterSections?clusterSectionsMarkup(detail.clusterSections):detail.objectiveIntro?'<div class="goal-card"><h3>Matlamat</h3>'+lead+'</div><p class="objective-intro">'+esc(detail.objectiveIntro)+'</p>':lead)+
 (detail.add||[]).map(x=>'<p>'+esc(x)+'</p>').join("")+
 (definitions?'<div class="definition-list">'+definitions+'</div>':'')+
 (metrics.length?'<div class="detail-metrics">'+metrics.map(([v,l])=>'<div class="metric-tile"><strong>'+esc(v)+'</strong><span>'+esc(l)+'</span></div>').join("")+'</div>':'')+
 (detail.objectiveIntro?'<ol class="objective-grid" aria-label="Enam objektif PPPNS">'+items.map((x,j)=>'<li><span class="objective-number" aria-hidden="true">'+String(j+1).padStart(2,"0")+'</span><p>'+esc(x)+'</p></li>').join("")+'</ol>':(items.length||detail.extraItems?.length?(detail.orderedItems?'<ol class="policy-intro-list" type="i">':'<ul class="detail-items">')+[...items,...(detail.extraItems||[])].map(x=>'<li>'+esc(x)+'</li>').join("")+(detail.orderedItems?'</ol>':'</ul>'):''))+
 (detail.afterItems||[]).map(x=>'<p>'+esc(x)+'</p>').join("")+
 (detail.framework?policyFrameworkMarkup(detail.framework):'')+
 (detail.profile?profileMarkup(detail.profile,figures):figures.length?(detail.figureDisclosure?'<details class="objective-source"><summary>'+esc(detail.figureDisclosure)+'</summary>':'')+'<div class="topic-visuals">'+figures.map(f=>figureMarkup(f)).join("")+'</div>'+(detail.figureDisclosure?'</details>':''):'')+
 '<p class="source-line">Rujukan PPPNS · '+ref(t[2])+'</p></section>';
}

function cinematicCover(f,c){
 const caption=esc(f.caption), credit=esc(f.credit)+" · "+esc(f.page);
 const count=c.count!=null?'<div class="cinematic-count"><strong>'+esc(c.count)+'</strong><span>'+esc(c.countNote||"Produk dalam inventori Ogos 2025")+'</span></div>':'';
 return '<figure class="cinematic-photo"><img class="cinematic-original" src="'+esc(f.src)+'" alt="'+caption+'" width="'+f.w+'" height="'+f.h+'" fetchpriority="high">'+count+'<div class="cinematic-credit"><figcaption><strong>'+caption+'</strong><span>'+credit+'</span></figcaption><button type="button" class="zoom-figure cinematic-expand" data-src="'+esc(f.src)+'" data-alt="'+caption+'" data-caption="'+caption+' · '+credit+'" aria-label="Besarkan gambar: '+caption+'"><span aria-hidden="true">⤢</span> Besarkan</button></div></figure>';
}

function chapterHtml(c){
 const visibleTopics=c.topics.map((t,i)=>({t,i})).filter(({t})=>c.n!==2||t[0]==="2.5.2"||!(/^(2\.4\.[123]|2\.5(?:\.|$)|2\.6(?:\.|$))/.test(t[0])));
 const info=DETAIL[c.n];if(!info)return '<article class="wrap" style="padding:40px 0"><h1>Bab '+c.n+' · '+esc(c.title)+'</h1>'+visibleTopics.map(({t})=>'<section><h2>'+esc(t[1])+'</h2><p>'+esc(t[3])+'</p></section>').join("")+'</article>';
 const prev=c.n>1?C[c.n-2]:null,next=c.n<C.length?C[c.n]:null;
 return '<article class="story-section" id="bab-'+c.n+'" style="--accent:'+c.color+'"><div class="chapter-hero hero-cinematic"><div class="wrap"><div class="chapter-hero-grid"><div class="cinematic-copy"><div class="breadcrumb"><a href="'+homeUrl+'">Utama</a><span aria-hidden="true">›</span><a href="'+homeUrl+'#bab-list">Terokai Bab</a><span aria-hidden="true">›</span><span>Bab '+c.n+'</span></div><span class="eyebrow">Bab '+String(c.n).padStart(2,"0")+' · PPPNS</span><h1>'+esc(c.title)+'</h1><p>'+esc(c.desc)+'</p><div class="hero-meta"><span>'+ref(c.pages)+'</span><span>'+visibleTopics.length+' subtopik'+'</span></div>'+ (c.n!==1&&visibleTopics.length?'<a class="chapter-scroll-link" href="#'+topicId(visibleTopics[0].t)+'">Mulakan penerokaan <span aria-hidden="true">↓</span></a>':'')+'</div>'+cinematicCover(info.cover,c)+'</div></div></div>'+
 (c.n===2?'<div class="wrap chapter2-map-wrap">'+makeDataPanel()+'</div>':'')+'<div class="wrap chapter-reading"><aside class="chapter-toc"><h2>Kandungan Bab '+c.n+'</h2><nav aria-label="Subtopik bab">'+
 (c.n===2?'<a class="toc-main map-toc" href="#peta"><span>↗</span><span>Peta interaktif Bab 2</span></a>':'')+
 (c.n!==2?c.topics.flatMap((t,i)=>{const map=(info.topics[i]?.figs||[]).map(slug=>info.figures.find(f=>f.stateMap&&f.src.endsWith("-"+slug+".webp"))).find(Boolean);return map?['<a class="toc-main map-toc" href="#peta-negeri"><span>↗</span><span>Peta Negeri Selangor</span></a>']:[]}).join(""):"")+
 visibleTopics.map(({t,i})=>'<a class="'+(t[0].split(".").length>2?"toc-sub":"toc-main")+'" href="#'+topicId(t)+'"'+(isPolicyPopup(c,t)?policyPopupAttrs(topicId(t)):"")+'><span>'+esc(t[0])+'</span><span>'+esc(t[1])+'</span></a>').join("")+
 '</nav><p class="toc-note">Ringkasan berpandukan dokumen PPPNS. Klik visual untuk paparan lebih besar.'+'</p></aside><div class="chapter-content">'+visibleTopics.map(({t,i})=>isPolicyPopup(c,t)?"":topicHtml(c,t,i,info)).join("")+'</div></div>'+
 '<div class="wrap chapter-nav-bottom"><a href="'+(prev?chapterUrl(prev.n):homeUrl+'#bab-list')+'"><span aria-hidden="true">←</span><span><small>'+(prev?'Bab '+prev.n:'Utama')+'</small>'+esc(prev?prev.title:"Senarai semua bab")+'</span></a><a href="'+(next?chapterUrl(next.n):homeUrl+'#bab-list')+'"><span><small>'+(next?'Bab '+next.n:'Utama')+'</small>'+esc(next?next.title:"Senarai semua bab")+'</span><span aria-hidden="true">→</span></a></div></article>';
}
if(currentChapter&&$("#stories"))$("#stories").innerHTML=chapterHtml(C.find(c=>c.n===currentChapter));
// Count the final visible navigation links after chapter-specific content has initialized.
if(currentChapter)document.addEventListener("DOMContentLoaded",()=>{
 const count=document.querySelector(".hero-cinematic .hero-meta span:last-child");
 const links=Array.from(document.querySelectorAll(".chapter-toc nav a:not(.map-toc)")).filter(a=>a.getClientRects().length>0);
 if(count&&links.length)count.textContent=links.length+" subtopik";
});
if(currentChapter===1)initProfileMap();
if(currentChapter===2){initPolicyPopup();initServicesChart();}

function initPolicyPopup(){
 const dialog=$("#policyDialog"), content=$("#policyDialogContent"), close=$("#policyClose");
 if(!dialog||!content||!close)return;
 const chapter=C.find(c=>c.n===2), info=DETAIL[2];
 const clusterIndex=chapter.topics.findIndex(t=>t[0]==="2.2.4");
 const clusters=info.topics[clusterIndex]?.clusterSections||[];
 const modalTitle=$("#policyModalTitle");
 let trigger=null;
 function openPolicy(id,opener){
  const index=chapter.topics.findIndex(t=>isPolicyPopup(chapter,t)&&topicId(t)===id);
  const cluster=clusters.find(section=>id==="topik-2-2-4-"+section.letter.toLowerCase());
  if(index<0&&!cluster)return false;
  trigger=opener||null;
  dialog.classList.toggle("cluster-dialog",!!cluster);
  if(modalTitle)modalTitle.textContent=cluster?"2.2.4 · Kluster Pelancongan di Negeri Selangor":"Rangka Kerja Dasar Perancangan Pelancongan";
  content.innerHTML=cluster?clusterDetailMarkup(cluster,id):topicHtml(chapter,chapter.topics[index],index,info);
  dialog.setAttribute("aria-labelledby","heading-"+id);
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
  close.focus({preventScroll:true});
  return true;
 }
 document.addEventListener("click",event=>{
  const link=event.target.closest("[data-policy-topic]");
  if(!link)return;
  event.preventDefault();
  openPolicy(link.dataset.policyTopic,link);
 });
 close.addEventListener("click",()=>dialog.close());
 dialog.addEventListener("click",event=>{
  if(event.target!==dialog)return;
  const rect=dialog.getBoundingClientRect();
  if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();
 });
 dialog.addEventListener("close",()=>{
  content.replaceChildren();
  dialog.removeAttribute("aria-labelledby");
  if(trigger&&trigger.isConnected)trigger.focus({preventScroll:true});
  trigger=null;
 });
 // Existing direct links still open the associated policy information.
 function openFromHash(){
  const id=location.hash.slice(1);
  const safe=id.replace(/[^a-z0-9-]/gi,"");
  const opener=$(".policy-level[data-policy-topic='"+safe+"'], .cluster-card[data-policy-topic='"+safe+"']");
  if(!opener||opener.dataset.policyTopic!==id)return;
  $(id.startsWith("topik-2-2-4-")?"#topik-2-2-4":"#topik-2-2").scrollIntoView({block:"start",behavior:"instant"});
  openPolicy(id,opener);
 }
 window.addEventListener("hashchange",openFromHash);
 openFromHash();
}
let ticking=false;
function updateNav(){
 const max=document.documentElement.scrollHeight-innerHeight;
 $("#progress").style.width=(max>0?Math.min(100,window.scrollY/max*100):0)+"%";
 $("#backtop").hidden=window.scrollY<600;
 const links=$(".chapter-toc nav a:not(.map-toc):not([data-policy-topic])");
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
 document.addEventListener("click",e=>{const b=e.target.closest(".zoom-figure");if(!b)return;trigger=b;$("#zoomImage").src=b.dataset.src;$("#zoomImage").alt=b.dataset.alt||b.querySelector("img")?.alt||"";$("#zoomCaption").textContent=b.dataset.caption;if(typeof dlg.showModal==="function")dlg.showModal();else window.open(b.dataset.src,"_blank","noopener");});
 $("#imageClose").onclick=()=>dlg.close();
 dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
 dlg.addEventListener("close",()=>{if(trigger)trigger.focus({preventScroll:true});$("#zoomImage").removeAttribute("src")});
}

// Preserve deep links and scroll anchors, including map and chapter subtopics.
if(location.hash){const target=document.getElementById(location.hash.slice(1));if(target)setTimeout(()=>target.scrollIntoView(),100)}
