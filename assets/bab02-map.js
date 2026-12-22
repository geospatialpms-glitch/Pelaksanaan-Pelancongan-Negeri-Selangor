(()=>{
"use strict";
const root=document.getElementById("chapter2-map-app"),D=window.TOUR_DATA,B=window.B;
if(!root||!D||!B)return;
const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const sum=arr=>arr.reduce((a,b)=>a+b,0);
const fmt=(x,dec=0)=>Number(x).toLocaleString("en-MY",{minimumFractionDigits:dec,maximumFractionDigits:dec});
const q=s=>root.querySelector(s),qa=s=>[...root.querySelectorAll(s)];
// Sources: PPPNS Jadual 2.1, 2.14 and Carta 2.20–2.23. Keys are PBT codes, not positional joins.
const education={MBSA:11,MBPJ:28,MBSJ:20,MBDK:6,MPKj:6,MPAJ:7,MPS:7,MPSp:9,MPKL:1,MPHS:11,MPKS:8,MDSB:0};
const visits={MBSA:474.58,MBPJ:1424.10,MBSJ:2241.59,MBDK:629.22,MPKj:755.98,MPAJ:338.15,MPS:113.40,MPSp:1198.55,MPHS:62.33,MPKL:110.66,MPKS:59.48,MDSB:41.03};
const spending={MBSA:1149.03,MBPJ:2853.75,MBSJ:4430.32,MBDK:1186.70,MPKj:1146.76,MPAJ:523.72,MPS:132.85,MPSp:2265.87,MPHS:57.36,MPKL:80.69,MPKS:63.09,MDSB:41.93};
const rooms={MBSA:3758,MBPJ:5351,MBSJ:6556,MBDK:3185,MPKj:2172,MPAJ:1005,MPS:565,MPSp:4630,MPHS:339,MPKL:737,MPKS:449,MDSB:550};
const hosts={"Gombak":0,"Hulu Langat":1,"Hulu Selangor":7,"Klang":6,"Kuala Langat":4,"Kuala Selangor":1,"Petaling":0,"Sabak Bernam":3,"Sepang":0};
const districtLabels={"Gombak":"Gombak","Hulu Langat":"H. Langat","Hulu Selangor":"H. Selangor","Klang":"Klang","Kuala Langat":"K. Langat","Kuala Selangor":"K. Selangor","Petaling":"Petaling","Sabak Bernam":"S. Bernam","Sepang":"Sepang"};
function decode(s){let i=0,y=0,x=0,out=[];while(i<s.length){let b,k=0,v=0;do{b=s.charCodeAt(i++)-63;v|=(b&31)<<k;k+=5}while(b>=32&&i<=s.length);y+=(v&1)?~(v>>1):(v>>1);k=0;v=0;do{b=s.charCodeAt(i++)-63;v|=(b&31)<<k;k+=5}while(b>=32&&i<=s.length);x+=(v&1)?~(v>>1):(v>>1);out.push([y/1e5,x/1e5]);}return out}
const byName=new Map(D.pbt.map(r=>[r[1].toLowerCase(),r]));
const pbt=(B.pbt||[]).map(([name,rings])=>{const r=byName.get(name.toLowerCase());return r?{key:r[0],name:r[1],label:r[0],categories:r[2],rings:rings.map(decode)}:null}).filter(Boolean);
const districts=(B.daerah||[]).map(([name,rings])=>({key:name,name,label:districtLabels[name]||name,rings:rings.map(decode)}));
const metrics={
 products:{label:"Produk pelancongan · diselaraskan",year:"Ogos 2025",unit:"produk",dec:0,category:true,source:"Jadual 2.14 · muka surat 2-36",note:"Inventori selepas penyesuaian, 7 kategori. Kesihatan termasuk perubatan moden; homestay ialah Program Pengalaman Homestay MOTAC."},
 initial:{label:"Produk pelancongan · inventori awal",year:"Ogos 2025",unit:"produk",dec:0,category:true,source:"Jadual 2.1 · muka surat 2-11",note:"Inventori awal, 8 kategori termasuk pendidikan; sebelum penyesuaian PPPNS."},
 visitors:{label:"Kedatangan pelancong",year:"2024",unit:"ribu orang",dec:2,source:"Carta 2.20 · muka surat 2-40",note:"Jumlah 12 PBT dalam carta adalah 7,449.07 ribu orang. Jumlah negeri yang dilaporkan berasingan ialah 7.72 juta orang; perbezaan ini tidak diagihkan secara andaian."},
 spending:{label:"Perbelanjaan pelancongan",year:"2024",unit:"RM juta",dec:2,source:"Carta 2.21 · muka surat 2-40",note:"Anggaran berdasarkan perbelanjaan per kapita pelancong domestik dan antarabangsa."},
 rooms:{label:"Bilik penginapan",year:"2024",unit:"bilik",dec:0,source:"Carta 2.22 · muka surat 2-41",note:"Bilangan bilik mengikut PBT; bukan jumlah premis penginapan."},
 hosts:{label:"Hos Komuniti Setempat (HKS)",year:"2024",unit:"orang",dec:0,district:true,source:"Carta 2.23 · muka surat 2-43",note:"Bilangan hos komuniti berdaftar mengikut 9 daerah. Petaling, Sepang dan Gombak tiada HKS berdaftar."}
};
const palettes={
 products:["#eaf2fe","#bfd7f4","#83b2e6","#407fbe","#104b82"],
 initial:["#e7f1fa","#c0d9f0","#88b4db","#427bad","#123c68"],
 visitors:["#e7f8f7","#b1e4df","#66c3bd","#218d92","#07575f"],
 spending:["#fff5d9","#f9db91","#e4b650","#b87c24","#89511c"],
 rooms:["#f0ecfa","#d8c7ef","#b39cde","#805fbb","#4d348a"],
 hosts:["#eaf5e7","#c9e4c0","#91c58c","#499c62","#21643e"]
};
let mode="products",category="-1",selected="",hover="",largeMap=null,geoGroup=null,boundaryGroup=null,activeLayers=[],svgBox=[0,0,620,600],baseFailed=false;
const current=()=>metrics[mode],features=()=>current().district?districts:pbt;
function categories(){return mode==="initial"?[...D.categories,"Pendidikan"]:D.categories;}
function value(f,m=mode,cat=category){
 if(m==="hosts")return hosts[f.key]??0;
 if(m==="visitors")return visits[f.key];
 if(m==="spending")return spending[f.key];
 if(m==="rooms")return rooms[f.key];
 const v=m==="initial"?[...f.categories,education[f.key]]:f.categories;
 return cat==="-1"?sum(v):v[Number(cat)];
}
function format(v){return fmt(v,current().dec)}
function max(){return Math.max(1,...features().map(f=>value(f)))}
function color(f){return palettes[mode][Math.min(4,Math.floor(value(f)/max()*4.999))]}
const selectedFeature=()=>features().find(f=>f.key===selected);
const one=(name,v,unit)=>'<div class="m2-stat"><span>'+esc(name)+'</span><strong>'+esc(v)+'</strong><small>'+esc(unit)+'</small></div>';
const stateStats=one("Produk pelancongan","711","Inventori Ogos 2025")+one("Kedatangan pelancong","7.72 juta","Tahun 2024 · jumlah negeri")+one("Perbelanjaan","RM13.93 bilion","Tahun 2024 · anggaran")+one("Bilik penginapan","29,297","Tahun 2024");
const opt=Object.entries(metrics).map(([k,m])=>'<option value="'+k+'">'+esc(m.label)+' ('+esc(m.year)+')</option>').join("");
root.innerHTML='<div class="m2-head"><div><h2 id="chapter2-map-title">Peta Interaktif Pelancongan Negeri Selangor</h2><p>Terokai taburan data Bab 2 mengikut PBT dan daerah.</p></div><span class="m2-scope">12 PBT · 9 daerah</span></div><div class="m2-stats">'+stateStats+'</div>'+
 '<div class="m2-filters"><label>Lapisan data<select id="m2Metric">'+opt+'</select></label><label id="m2CategoryLabel">Kategori produk<select id="m2Category"></select></label><label id="m2AreaLabel"><span id="m2AreaTitle">PBT</span><select id="m2Area"></select></label><button type="button" id="m2Reset">↺ Tetapkan semula</button></div>'+
 '<div class="m2-content"><div class="m2-map-card"><div class="m2-bar"><strong id="m2LayerTitle"></strong><span id="m2LayerYear"></span></div><div class="m2-map-stage" id="m2MapStage"><div id="m2SVGHost"><svg id="m2SVG" viewBox="0 0 620 600" role="group" aria-label="Peta interaktif sempadan Selangor"></svg><div class="m2-map-controls"><button type="button" id="m2Plus" aria-label="Zum masuk">+</button><button type="button" id="m2Minus" aria-label="Zum keluar">−</button><button type="button" id="m2Fit" aria-label="Papar seluruh negeri">⌂</button></div></div><div id="m2Leaflet" hidden aria-label="Peta interaktif Negeri Selangor"></div></div><div class="m2-legend"><span id="m2LegendLeft">0</span><div id="m2LegendScale"></div><strong id="m2LegendRight"></strong><button type="button" id="m2FitGeo" hidden>⌂ Papar semua</button></div><div id="m2MapInfo" class="m2-map-info" aria-live="polite"></div><p id="m2BaseNote" class="m2-note" hidden></p></div>'+
 '<aside class="m2-insight"><div class="m2-selected" id="m2Selected" aria-live="polite"></div><div class="m2-profile" id="m2Profile"></div><div class="m2-rank-head"><strong id="m2RankTitle">Perbandingan PBT</strong><button type="button" id="m2All">Papar semua</button></div><div class="m2-rank" id="m2Rank"></div><p class="m2-note" id="m2Source"></p></aside></div>'+
 '<div class="m2-source"><p id="m2Note"></p><p>Sempadan rujukan daripada dashboard Kemudahan Kesihatan Selangor; bukan sempadan ukur rasmi. Nilai merupakan agregat kawasan, bukan titik lokasi produk.</p><div class="m2-ref-links"><button type="button" class="zoom-figure" data-src="assets/pdf/bab-02-zon.webp" data-caption="Rajah 2.3 · Cadangan Zon dan Kategori Pelancongan Negeri Selangor · PPPNS, muka surat 2-7">↗ Peta zon dan kategori asal</button><button type="button" class="zoom-figure" data-src="assets/pdf/bab-02-kluster.webp" data-caption="Rajah 2.2 · Cadangan Zon dan Aktiviti Pelancongan Negeri Selangor · PPPNS, muka surat 2-6">↗ Peta kluster asal</button></div></div>'+
 '<details class="m2-details"><summary>Jadual data lapisan terpilih <span id="m2TableCount"></span></summary><div class="m2-table-wrap" id="m2Table"></div></details>'+
 '<details class="m2-details"><summary>Ringkasan data peringkat negeri <span>2024–2025</span></summary><div class="m2-state-grid"><section><h3>Prestasi pelancongan 2024</h3><div class="m2-state-metrics">'+one("Antarabangsa","2.64 juta","RM10.79 bilion")+one("Domestik","5.08 juta","RM3.14 bilion")+one("Pertumbuhan","18.1%","Berbanding 2023")+'</div><p>Pasaran antarabangsa utama: China (22.1%), Singapura (12.4%) dan Indonesia (6.9%). Pasaran domestik utama: Sarawak (36.8%), W.P. Kuala Lumpur (10.3%) dan Johor (8.5%).</p><h4>Trend kedatangan negeri (juta orang)</h4><div class="m2-trend">'+D.visitors.map((v,i)=>'<div><strong>'+v.toFixed(2)+'</strong><i style="--h:'+v/8.5*100+'%"></i><span>'+(2019+i)+'</span></div>').join("")+'</div><p>Sumber: Carta 2.15–2.19, muka surat 2-37–2-39.</p></section><section><h3>Penginapan dan perkhidmatan</h3><div class="m2-state-metrics">'+one("Premis penginapan","353","2024")+one("Kadar penginapan","55%","2024")+one("Bilik bertaraf bintang","12,521","2024")+one("Bilik bertaraf orkid","506","2024")+one("Bilik tiada penarafan","16,270","2024")+one("Agensi TOBTAB","1,121","2025")+one("Ibu pejabat","976","2025")+one("Cawangan","145","2025")+one("Hos komuniti","22","2024")+one("Malim gunung","171","2024")+'</div><p>Sumber: PPPNS, muka surat 2-41–2-43. Data ini pada peringkat negeri dan tidak diagihkan secara anggaran kepada PBT.</p></section></div></details>';
// Both rendering methods use the same geometry and values; Leaflet progressively replaces the SVG fallback.
let minX=Infinity,maxX=-Infinity,minY=Infinity,maxY=-Infinity;
for(const f of [...pbt,...districts])for(const ring of f.rings)for(const [lat,lng] of ring){minX=Math.min(minX,lng);maxX=Math.max(maxX,lng);minY=Math.min(minY,lat);maxY=Math.max(maxY,lat);}
const k=Math.min(558/(maxX-minX),540/(maxY-minY)),ox=(620-(maxX-minX)*k)/2,oy=(600-(maxY-minY)*k)/2;
const xy=([lat,lng])=>[ox+(lng-minX)*k,oy+(maxY-lat)*k];
const path=rings=>rings.filter(r=>r.length>=3).map(r=>"M"+r.map(p=>xy(p).map(v=>v.toFixed(2)).join(",")).join("L")+"Z").join(" ");
function center(f){const ring=f.rings.slice().sort((a,b)=>b.length-a.length)[0].map(xy);return [sum(ring.map(p=>p[0]))/ring.length,sum(ring.map(p=>p[1]))/ring.length]}
function regionTitle(f){return f.name+" · "+format(value(f))+" "+current().unit}
function drawSVG(){
 const svg=q("#m2SVG");
 svg.innerHTML='<g class="m2-svg-regions">'+features().map(f=>'<path class="m2-region" data-area="'+esc(f.key)+'" d="'+path(f.rings)+'" fill="'+color(f)+'" fill-rule="evenodd" tabindex="0" role="button" aria-label="'+esc(regionTitle(f))+'" aria-pressed="'+String(selected===f.key)+'"><title>'+esc(regionTitle(f))+'</title></path>').join("")+'</g>'+
 (current().district?'':'<g class="m2-district-lines">'+districts.map(d=>'<path d="'+path(d.rings)+'"/>').join("")+'</g>')+
 '<g class="m2-svg-labels">'+features().map(f=>{const [x,y]=center(f),dx=f.key==="MBSA"?-10:f.key==="MBPJ"?10:0,dy=f.key==="MBSA"?-9:f.key==="MBPJ"?-12:0;return '<text x="'+(x+dx)+'" y="'+(y+dy)+'">'+esc(f.label)+'</text>'}).join("")+'</g><text x="580" y="30" class="m2-north">U ↑</text>';
 qa(".m2-region").forEach(el=>{
  const key=el.dataset.area;
  el.addEventListener("click",()=>choose(key));
  el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();choose(key);}});
  el.addEventListener("mouseenter",()=>hoverRegion(key));el.addEventListener("mouseleave",()=>hoverRegion(""));
  el.addEventListener("focus",()=>hoverRegion(key));el.addEventListener("blur",()=>hoverRegion(""));
 });
 syncHighlight();
}
function syncHighlight(){
 qa(".m2-region").forEach(p=>{const key=p.dataset.area;p.classList.toggle("is-active",key===selected);p.classList.toggle("is-hover",key===hover);p.classList.toggle("is-muted",!!selected&&key!==selected&&key!==hover);p.setAttribute("aria-pressed",String(key===selected));});
 for(const {feature:f,layer} of activeLayers)layer.setStyle(leafStyle(f));
}
function leafStyle(f){const hot=f.key===selected||f.key===hover,muted=!!selected&&!hot;return {color:hot?"#ffce3a":"#f7fbff",weight:hot?3:1.5,opacity:muted?.65:1,fillColor:color(f),fillOpacity:muted?.30:hot?.84:.58,smoothFactor:.8};}
function leafPopup(f){return '<div class="m2-popup"><strong>'+esc(f.name)+'</strong><b>'+format(value(f))+'</b><span>'+esc(current().unit)+' · '+esc(current().year)+'</span><small>'+esc(activeLabel())+'</small></div>'}
function rebuildLeaflet(fit=false){
 if(!largeMap)return;
 const L=window.L;activeLayers=[];geoGroup.clearLayers();boundaryGroup.clearLayers();
 for(const f of features()){
  const layer=L.polygon(f.rings.filter(r=>r.length>=3).map(r=>[r]),leafStyle(f));
  layer.bindTooltip(f.label,{permanent:true,direction:"center",className:"m2-leaf-label",opacity:1,interactive:false});
  layer.bindPopup(()=>leafPopup(f),{maxWidth:250,className:"m2-leaf-popup"});
  layer.on("click",()=>{choose(f.key,false);layer.setPopupContent(leafPopup(f));});
  layer.on("mouseover",()=>hoverRegion(f.key));layer.on("mouseout",()=>hoverRegion(""));
  geoGroup.addLayer(layer);activeLayers.push({feature:f,layer});
 }
 if(!current().district)for(const d of districts)boundaryGroup.addLayer(L.polygon(d.rings.filter(r=>r.length>=3).map(r=>[r]),{color:"#e7f0ff",weight:1.4,opacity:.85,fill:false,dashArray:"5 5",interactive:false}));
 if(fit)fitGeo();
 syncHighlight();
}
function fitGeo(){if(largeMap&&geoGroup.getBounds().isValid())largeMap.fitBounds(geoGroup.getBounds(),{padding:[24,24],maxZoom:11,animate:false});}
function initLeaflet(){
 if(!window.L||largeMap)return;
 let map=null;try{
  q("#m2Leaflet").hidden=false;q("#m2SVGHost").hidden=true;
  const L=window.L;map=L.map(q("#m2Leaflet"),{zoomControl:true,scrollWheelZoom:false,minZoom:6,maxZoom:19,zoomSnap:.25,zoomDelta:.5,preferCanvas:false});
  const satellite=L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",{maxZoom:19,maxNativeZoom:18,attribution:"Tiles © Esri — Maxar and the GIS User Community"});
  const roads=L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"© OpenStreetMap contributors"});
  const topo=L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",{maxZoom:19,maxNativeZoom:18,attribution:"Tiles © Esri, HERE, Garmin, USGS"});
  for(const tile of [satellite,roads,topo]){let fail=0,ok=0;tile.on("add",()=>{fail=0;ok=0;q("#m2BaseNote").hidden=true});tile.on("tileload",()=>{ok++;if(map.hasLayer(tile))q("#m2BaseNote").hidden=true});tile.on("tileerror",()=>{fail++;if(!ok&&fail>=3&&map.hasLayer(tile)){q("#m2BaseNote").hidden=false;q("#m2BaseNote").textContent="Peta asas tidak dapat dimuatkan. Sempadan dan penapis masih boleh digunakan; pilih basemap lain."}})}
  satellite.addTo(map);geoGroup=L.featureGroup().addTo(map);boundaryGroup=L.featureGroup().addTo(map);
  L.control.layers({"Satelit":satellite,"Jalan":roads,"Topografi":topo},{"Sempadan daerah":boundaryGroup},{collapsed:true,position:"topright"}).addTo(map);
  largeMap=map;q("#m2FitGeo").hidden=false;map.invalidateSize({pan:false});rebuildLeaflet(true);
  if("ResizeObserver" in window)new ResizeObserver(()=>map.invalidateSize({pan:false})).observe(q("#m2MapStage"));
 }catch(e){if(map)map.remove();largeMap=null;activeLayers=[];q("#m2Leaflet").hidden=true;q("#m2SVGHost").hidden=false;q("#m2FitGeo").hidden=true;drawSVG();}
}
function loadLeaflet(){
 const css=document.createElement("link"),script=document.createElement("script");css.rel="stylesheet";css.href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";script.src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";script.async=true;
 let a=false,b=false,failed=false;const ready=()=>{if(!failed&&a&&b)initLeaflet();};
 const fail=()=>{if(failed)return;failed=true;baseFailed=true;q("#m2BaseNote").hidden=false;q("#m2BaseNote").textContent="Peta asas dalam talian belum tersedia; peta sempadan interaktif tetap berfungsi.";};
 css.onload=()=>{a=true;ready()};script.onload=()=>{b=true;ready()};css.onerror=script.onerror=fail;document.head.append(css,script);
}
function activeLabel(){return current().category&&category!=="-1"?categories()[Number(category)]:current().label}
function hoverRegion(key){hover=key;syncHighlight();updateMapInfo()}
function updateMapInfo(){const f=features().find(r=>r.key===hover)||selectedFeature();q("#m2MapInfo").textContent=f?regionTitle(f):"Seluruh Selangor · "+format(sum(features().map(f=>value(f))))+" "+current().unit+" — Klik kawasan untuk maklumat."}
function drawFilters(){
 const m=current(),cs=q("#m2Category"),as=q("#m2Area");
 q("#m2CategoryLabel").hidden=!m.category;
 cs.innerHTML='<option value="-1">Semua kategori</option>'+categories().map((n,i)=>'<option value="'+i+'">'+esc(n)+'</option>').join("");cs.value=category;
 q("#m2AreaTitle").textContent=m.district?"Daerah":"Pihak berkuasa tempatan (PBT)";
 as.innerHTML='<option value="">'+(m.district?"Semua daerah":"Semua PBT")+'</option>'+features().slice().sort((a,b)=>a.label.localeCompare(b.label)).map(f=>'<option value="'+esc(f.key)+'">'+esc(m.district?f.name:f.key+" · "+f.name)+'</option>').join("");as.value=selected;
}
function showProfile(f){
 if(!f){q("#m2Profile").innerHTML='<p class="m2-hint">Pilih kawasan pada peta atau senarai untuk melihat profil data Bab 2.</p>';return}
 if(current().district){q("#m2Profile").innerHTML='<p class="m2-hint">Data HKS pada peringkat daerah. Lapisan produk, kedatangan, perbelanjaan dan bilik menggunakan sempadan PBT.</p>';return}
 const cards=one("Produk diselaraskan",fmt(value(f,"products","-1")),"Ogos 2025")+one("Produk awal",fmt(value(f,"initial","-1")),"Ogos 2025")+one("Kedatangan",fmt(visits[f.key],2),"ribu orang · 2024")+one("Perbelanjaan",fmt(spending[f.key],2),"RM juta · 2024")+one("Bilik penginapan",fmt(rooms[f.key]),"2024");
 q("#m2Profile").innerHTML='<div class="m2-profile-grid">'+cards+'</div><details class="m2-category-detail"><summary>Pecahan kategori produk diselaraskan</summary>'+D.categories.map((n,i)=>'<div><span>'+esc(n)+'</span><b>'+fmt(f.categories[i])+'</b></div>').join("")+'</details>';
}
function showContent(){
 const f=selectedFeature(),m=current(),total=sum(features().map(f=>value(f))),count=features().length,x=f?value(f):total;
 q("#m2LayerTitle").textContent=activeLabel();q("#m2LayerYear").textContent=m.year+" · "+(m.district?"9 daerah":"12 PBT");
 q("#m2Selected").innerHTML='<small>'+esc(f?f.name:"Seluruh Selangor")+'</small><strong>'+format(x)+'</strong><span>'+esc(m.unit)+' · '+esc(m.year)+'</span><p>'+esc(activeLabel())+(f&&total>0?' · '+fmt(x/total*100,1)+'% daripada jumlah lapisan':'')+'</p>';
 showProfile(f);
 q("#m2RankTitle").textContent="Perbandingan "+(m.district?"daerah":"PBT");
 const list=features().slice().sort((a,b)=>value(b)-value(a));
 q("#m2Rank").innerHTML=list.map(f=>'<button type="button" data-rank="'+esc(f.key)+'" class="m2-rank-row'+(selected===f.key?' active':'')+'" aria-pressed="'+String(selected===f.key)+'"><span>'+esc(f.label)+'</span><span class="m2-rank-track"><i style="--w:'+Math.max(0,value(f)/max()*100)+'%;background:'+color(f)+'"></i></span><b>'+format(value(f))+'</b></button>').join("");
 q("#m2Source").textContent="Sumber: PPPNS · "+m.source;
 q("#m2Note").textContent=m.note;q("#m2LegendScale").innerHTML=palettes[mode].map(x=>'<i style="background:'+x+'"></i>').join("");q("#m2LegendRight").textContent=format(max())+" "+m.unit;
 q("#m2TableCount").textContent=count+" kawasan";q("#m2Table").innerHTML='<table><thead><tr><th>Kawasan</th><th>'+esc(activeLabel())+' ('+esc(m.unit)+')</th></tr></thead><tbody>'+list.map(f=>'<tr><td>'+esc(f.name)+'</td><td>'+format(value(f))+'</td></tr>').join("")+'</tbody><tfoot><tr><th>Jumlah</th><th>'+format(total)+'</th></tr></tfoot></table>';
 updateMapInfo();syncHighlight();
}
function choose(key,toggle=true){selected=toggle&&selected===key?"":key;hover="";q("#m2Area").value=selected;if(largeMap&&!selected)largeMap.closePopup();showContent();}
function setMode(key){if(largeMap){largeMap.closePopup();activeLayers=[];}mode=key;category="-1";selected="";hover="";drawFilters();drawSVG();if(largeMap)rebuildLeaflet(true);showContent();}
function setCategory(key){category=key;hover="";drawSVG();if(largeMap){largeMap.closePopup();rebuildLeaflet(false)}showContent();}
function reset(){q("#m2Metric").value="products";setMode("products");svgBox=[0,0,620,600];q("#m2SVG").setAttribute("viewBox",svgBox.join(" "));if(largeMap)fitGeo()}
q("#m2Metric").addEventListener("change",e=>setMode(e.target.value));
q("#m2Category").addEventListener("change",e=>setCategory(e.target.value));
q("#m2Area").addEventListener("change",e=>choose(e.target.value,false));
q("#m2Rank").addEventListener("click",e=>{const btn=e.target.closest("[data-rank]");if(btn)choose(btn.dataset.rank)});
q("#m2Reset").addEventListener("click",reset);
q("#m2All").addEventListener("click",()=>choose("",false));
q("#m2FitGeo").addEventListener("click",fitGeo);
function zoom(scale){const [x,y,w,h]=svgBox,newW=Math.min(620,Math.max(135,w*scale)),newH=newW*600/620;svgBox=[Math.max(0,Math.min(620-newW,x+(w-newW)/2)),Math.max(0,Math.min(600-newH,y+(h-newH)/2)),newW,newH];q("#m2SVG").setAttribute("viewBox",svgBox.join(" "))}
q("#m2Plus").addEventListener("click",()=>zoom(.75));q("#m2Minus").addEventListener("click",()=>zoom(1.333333));q("#m2Fit").addEventListener("click",()=>{svgBox=[0,0,620,600];q("#m2SVG").setAttribute("viewBox","0 0 620 600")});
drawFilters();drawSVG();showContent();
if("IntersectionObserver" in window){let observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();loadLeaflet()}},{rootMargin:"450px"});observer.observe(q("#m2MapStage"))}else loadLeaflet();
})();