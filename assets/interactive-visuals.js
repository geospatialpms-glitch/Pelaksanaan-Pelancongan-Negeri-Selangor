/* PPPNS native visualisations. Data transcribed from the supplied PPPNS figures. */
(() => {
'use strict';
const diagrams={
  "bab-03-skop": {
    "title": "Rajah 3.11: Skop panduan alam semula jadi",
    "items": [
      [
        "Taman Eko Rimba (TER)",
        "Rekreasi, pendidikan alam sekitar dan pelancongan berimpak rendah.",
        "TER Kanching (Ulu Yam), TER Sungai Tua (Ulu Yam), TER Sungai Tekala (Semenyih)."
      ],
      [
        "Taman Negeri",
        "Perlindungan biodiversiti, konservasi dan pembelajaran alam semula jadi.",
        "Taman Warisan Negeri Selangor."
      ],
      [
        "Sungai dan tasik",
        "Rekreasi air, ekopelancongan dan penghayatan landskap secara terkawal.",
        "Sungai Congkak, Sungai Gabai dan Tasik Biru (Kundang)."
      ],
      [
        "Gua",
        "Nilai geologi, ekologi, sejarah, pengembaraan dan pendidikan.",
        "Gua Damai Extreme Park (Batu Caves), Gua Batu Maloi (Hulu Langat)."
      ],
      [
        "Kawasan tanah tinggi",
        "Rekreasi, pendakian, pemerhatian flora dan fauna serta iklim lebih sejuk.",
        "Bukit Broga, Bukit Kutu dan Bukit Batu Pahat."
      ],
      [
        "Pulau dan kawasan pesisir pantai",
        "Pelancongan marin, rekreasi pantai dan pemuliharaan ekosistem pesisir.",
        "Pulau Ketam, Pantai Remis dan Pantai Morib."
      ]
    ]
  },
  "bab-05-skop": {
    "title": "Rajah 5.11: Skop panduan sukan dan rekreasi",
    "items": [
      [
        "Sukan acara / Event based",
        "Mendaki, berbasikal, berkhemah, berkayak, memancing dan berenang.",
        "FRIM Kepong, Kanching Eco Forest Park dan Taman Botani Negara Shah Alam."
      ],
      [
        "Sukan lasak / pengembaraan",
        "Abseiling, paragliding, flying fox, rock climbing, stand-up paddle dan aktiviti kembara ekstrem.",
        "Batu Caves & Gua Damai Selayang, Bukit Jugra Kuala Langat, Tasik Shah Alam dan Bukit Broga."
      ],
      [
        "Sukan rekreasi",
        "Marathon, triathlon, regatta, kejohanan sukan air dan perlumbaan basikal.",
        "Shah Alam International Run, Cyberjaya Night Run dan Kejohanan Perahu Naga Antarabangsa Selangor."
      ]
    ],
    "note": "Label dan contoh mengikut Rajah 5.11 dalam PPPNS."
  },
  "bab-06-definisi": {
    "title": "Hubungan pelancongan kesihatan",
    "root": "Pelancongan kesihatan",
    "items": [
      [
        "Pelancongan perubatan",
        "Aktiviti penyembuhan perubatan berasaskan bukti.",
        "Perubatan moden merupakan subkategori kesihatan dalam pengelasan ini."
      ],
      [
        "Pelancongan kesejahteraan",
        "Aktiviti pencegahan dan peningkatan gaya hidup sihat.",
        "Fokus panduan PPPNS adalah pelancongan kesejahteraan."
      ]
    ]
  },
  "bab-06-kategori": {
    "title": "Rajah 6.2: Tujuh bidang amalan yang diiktiraf",
    "items": [
      [
        "Perubatan Tradisional Melayu",
        "Amalan holistik berteraskan elemen jasmani dan rohani."
      ],
      [
        "Perubatan Tradisional Cina",
        "Herba Cina, akupunktur, moksibusi, bekam Cina dan tuina."
      ],
      [
        "Perubatan Tradisional India",
        "Ayurveda, siddha, unani, yoga dan naturopati."
      ],
      [
        "Homeopati",
        "Dalam rajah sumber: prinsip keserupaan dan penggunaan dos minima."
      ],
      [
        "Osteopati",
        "Dalam rajah sumber: amalan pelarasan anatomi."
      ],
      [
        "Kiropratik",
        "Pelarasan tulang belakang atau manipulasi sendi dan tisu lembut."
      ],
      [
        "Amalan Pengubatan Islam",
        "Kaedah dan bahan yang dibenarkan syarak."
      ]
    ],
    "note": "Ringkasan kategori dalam dokumen PPPNS, bukan nasihat atau pengesahan keberkesanan rawatan."
  },
  "bab-07-skop": {
    "title": "Rajah 7.11: Skop pelancongan bandar dan gaya hidup",
    "items": [
      [
        "Membeli-belah",
        "Kompleks perniagaan (mall), hypermarket, kedai bebas cukai, arked dan bazar.",
        "One Utama Shopping Centre, Elmina Lakeside Mall, IOI City Mall, GM Klang dan Setia City Mall."
      ],
      [
        "Kulinari",
        "Restoran, medan selera, kafe, kiosk dan gerai.",
        "Selera Kampung Kite, Restoran Village Park, Sepetang Café, Restoran Seng Huat dan Restoran Sate Kajang Hj. Samuri."
      ],
      [
        "MICE",
        "Pusat konvensyen, hotel dengan kemudahan persidangan, dewan serba guna dan pusat pameran.",
        "Sunway Pyramid Convention Centre, MAEPS dan Setia City Convention Centre."
      ],
      [
        "Taman tema",
        "Taman tema air, taman hiburan antarabangsa, adventure park dan taman hiburan budaya tempatan.",
        "Sunway Lagoon, KidZania, Bangi Wonderland dan i-City."
      ]
    ]
  },
  "bab-09-skop": {
    "title": "Rajah 9.2: Skop inap desa, inap dusun dan homestay",
    "items": [
      [
        "Inap desa",
        "Premis penginapan pelancongan di kawasan perkampungan; tidak berdaftar dengan MOTAC, hanya menawarkan lojing.",
        "Inap Desa R’Sawit (Sabak Bernam), Inap Desa Putrajaya Guest House (Kajang)."
      ],
      [
        "Inap dusun",
        "Tanah pertanian (dusun) dengan satu atau lebih rumah dusun; 50% pokok buah-buahan, terletak di dusun.",
        "The Sticks, Inap Dusun Carpe Diem dan Rumah Hutan Bonda Rozita."
      ],
      [
        "Homestay MOTAC",
        "Program berdaftar MOTAC, lojing dan aktiviti CBT; kebanyakannya rumah tradisional, termasuk kampungstay.",
        "Homestay Banghuris, Homestay Kg. Sg. Hj. Dorani dan Homestay Kg. Batu Laut."
      ]
    ]
  },
  "bab-10-tadbir-urus": {
    "title": "Rajah 10.1: Struktur tadbir urus pelancongan Selangor",
    "root": "Struktur tadbir urus pelancongan",
    "items": [
      [
        "Peringkat negeri",
        "Pengurusan dan pelaksanaan pembangunan pelancongan peringkat negeri.",
        "Lihat peranan jawatankuasa negeri, UPEN dan Tourism Selangor.",
        "#topik-10-2-1"
      ],
      [
        "Peringkat tempatan",
        "Pengurusan dan pelaksanaan pembangunan pelancongan peringkat tempatan.",
        "Lihat peranan PBT dalam pelaksanaan, lesen dan penyelarasan.",
        "#topik-10-2-2"
      ],
      [
        "Pengawal selia",
        "Pengawal selia pembangunan tanah dan aktiviti pelancongan.",
        "Lihat peranan PDT serta agensi teknikal.",
        "#topik-10-2-3"
      ]
    ]
  },
  "bab-10-teknologi": {
    "title": "Rajah 10.2: Kebaikan sistem AR/VR dalam pembangunan pelancongan",
    "items": [
      [
        "Daya tarikan pelancong",
        "Menjadikan destinasi lebih interaktif dan moden."
      ],
      [
        "Promosi berkesan",
        "Membolehkan lawatan maya sebelum lawatan secara fizikal."
      ],
      [
        "Pengalaman informatif",
        "Mendapatkan maklumat pelancongan dengan segera."
      ],
      [
        "Pelancongan mampan",
        "Mengurangkan kesesakan di destinasi sensitif atau perlindungan."
      ],
      [
        "Mesra pelancong kurang upaya",
        "Menikmati pengalaman pelancongan secara maya."
      ]
    ]
  },
  "bab-02-kategori": {
    "title": "Rajah 2.18: Tujuh kategori pelancongan PPPNS",
    "items": [
      [
        "Alam Semula Jadi",
        "Produk eko dan aktiviti di kawasan alam semula jadi.",
        "",
        "bab-03.html"
      ],
      [
        "Warisan & Budaya",
        "Lawatan dan penghayatan warisan ketara dan tidak ketara serta makanan tradisi.",
        "",
        "bab-04.html"
      ],
      [
        "Sukan & Rekreasi",
        "Sukan lasak, acara tahunan, riadah dan pelayaran.",
        "",
        "bab-05.html"
      ],
      [
        "Kesejahteraan (Kesihatan)",
        "Pemulihan dan penjagaan fizikal, mental atau minda; panduan tidak termasuk perubatan moden.",
        "",
        "bab-06.html"
      ],
      [
        "Bandar & Gaya Hidup",
        "Membeli-belah, kulinari, MICE dan taman tema.",
        "",
        "bab-07.html"
      ],
      [
        "Agro",
        "Tarikan pertanian termasuk resort agro di dusun atau sawah padi.",
        "",
        "bab-08.html"
      ],
      [
        "Inap Desa & Inap Dusun",
        "Penginapan di kampung tradisi atau baharu; bukan Program Pengalaman Homestay MOTAC.",
        "",
        "bab-09.html"
      ]
    ]
  },
  "bab-02-kluster": {
    "title": "Tiga zon kluster pelancongan",
    "items": [
      [
        "Zon Eko Pelancongan dan Perdagangan Agro",
        "Sebahagian Sabak Bernam, Kuala Selangor, Hulu Selangor, Gombak, Hulu Langat, Sepang dan Kuala Langat."
      ],
      [
        "Zon Pelancongan Warisan",
        "Klang dan Kuala Langat."
      ],
      [
        "Zon Pelancongan Sukan, Membeli-belah, Gastronomi dan MICE",
        "Sepang dan Petaling."
      ]
    ],
    "note": "Ringkasan lokasi daripada PPPNS. Untuk sempadan zon dan petunjuk lengkap, rujuk Rajah 2.2 asal."
  }
};
const D=window.TOUR_DATA;
const fmt=n=>new Intl.NumberFormat('en-MY').format(n);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sum=a=>a.reduce((s,v)=>s+v,0);
const names=new Map(D.pbt.map(r=>[r[0],r[1]]));
const suffix=(f)=>f.querySelector('.zoom-figure')?.dataset.src?.split('/').pop()?.replace('.webp','');
const create=(html)=>{const t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstElementChild};
let uid=0;
const refButton=f=>{const b=f.querySelector('.zoom-figure');return b?'<button type="button" class="zoom-figure live-source" data-src="'+esc(b.dataset.src)+'" data-caption="'+esc(b.dataset.caption)+'">↗ Peta / visual rujukan PPPNS</button>':''};
function frame(title,content,caption,extra=''){
 return create('<section class="live-visual" aria-label="'+esc(title)+'"><div class="live-heading"><h3>'+esc(title)+'</h3><span class="live-indicator">Interaktif</span></div>'+content+'<div class="live-footer"><span>'+esc(caption)+'</span>'+extra+'</div></section>');
}
function diagram(f,key,o){
 const id='live-diagram-'+(++uid), n=o.items.length;
 const body=(o.root?'<div class="live-root">'+esc(o.root)+'</div>':'')+
 '<div class="live-diagram-grid" style="--columns:'+Math.min(n,3)+'">'+o.items.map((it,i)=>'<button type="button" class="live-node" data-node="'+i+'" aria-pressed="false" aria-controls="'+id+'"><span class="live-node-dot">'+String(i+1).padStart(2,'0')+'</span><strong>'+esc(it[0])+'</strong><span>'+esc(it[1])+'</span><span class="live-node-action">Lihat butiran →</span></button>').join('')+'</div><div class="live-node-detail" id="'+id+'" aria-live="polite"></div>'+(o.note?'<p class="live-note">'+esc(o.note)+'</p>':'');
 let pre='';
 if(key==='bab-10-teknologi')pre='<button type="button" class="zoom-figure live-photo-crop" data-src="'+esc(f.querySelector('.zoom-figure').dataset.src)+'" data-caption="Integrasi teknologi pintar · PPPNS">'+
 '<img src="'+esc(f.querySelector('img').src)+'" alt="Ilustrasi teknologi pintar dan augmented reality" loading="lazy"><span class="photo-expand">↗ Besarkan</span></button>';
 const section=frame(o.title,pre+body,f.querySelector('figcaption')?.innerText||'PPPNS (2025)',key==='bab-02-kluster'||key==='bab-10-teknologi'?refButton(f):'');
 function select(i){const it=o.items[i];section.querySelectorAll('[data-node]').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));section.querySelector('.live-node-detail').innerHTML='<strong>'+esc(it[0])+'</strong><p>'+esc(it[2]||it[1])+'</p>'+(it[3]?'<a href="'+esc(it[3])+'">Terokai bahagian berkaitan ↗</a>':'');}
 section.querySelectorAll('[data-node]').forEach(b=>b.addEventListener('click',()=>select(Number(b.dataset.node))));select(0);return section;
}
const rooms=[['MBSA',3758],['MBPJ',5351],['MBSJ',6556],['MBDK',3185],['MPKj',2172],['MPAJ',1005],['MPS',565],['MPSp',4630],['MPHS',339],['MPKL',737],['MPKS',449],['MDSB',550]];
function roomsChart(f){
 const total=sum(rooms.map(r=>r[1])), max=7000;
 const section=frame('Carta 2.22: Bilik penginapan mengikut PBT, 2024',
 '<div class="live-stats"><div><span>Jumlah bilik</span><strong>'+fmt(total)+'</strong></div><div><span>PBT</span><strong>12</strong></div><div><span>Bilik tertinggi · MBSJ</span><strong>6,556</strong></div></div>'+
 '<div class="live-controls"><label>Susunan <select class="live-sort"><option value="original">Mengikut PBT</option><option value="desc">Bilik terbanyak</option><option value="asc">Bilik terendah</option></select></label><button type="button" class="live-reset">↺ Tetapkan semula</button></div>'+
 '<p class="live-help">Klik bar untuk memilih PBT; layangkan tetikus untuk melihat nilai.</p><div class="live-chart-scroll"><div class="live-bar-chart" role="group" aria-label="Bilik penginapan mengikut PBT"><div class="live-axis">'+[7000,6000,5000,4000,3000,2000,1000,0].map(v=>'<span>'+fmt(v)+'</span>').join('')+'</div><div class="live-plot"><div class="live-gridlines"></div><div class="live-columns"></div></div></div></div>'+
 '<div class="live-readout" aria-live="polite"></div>',
 'Sumber: Tourism Selangor · Prestasi Kedatangan Pelancong ke Negeri Selangor 2024 (PPPNS, muka surat 2-41).');
 let picked='';
 const readout=section.querySelector('.live-readout');
 function show(code){const r=rooms.find(r=>r[0]===code);readout.innerHTML=r?'<div><small>'+esc(names.get(code))+'</small><strong>'+fmt(r[1])+' bilik</strong></div><span>'+((r[1]/total)*100).toFixed(1)+'% daripada jumlah negeri</span>':'<div><small>Seluruh Negeri Selangor</small><strong>'+fmt(total)+' bilik</strong></div><span>12 pihak berkuasa tempatan</span>';}
 function render(){let list=rooms.slice();const order=section.querySelector('.live-sort').value;if(order==='desc')list.sort((a,b)=>b[1]-a[1]);if(order==='asc')list.sort((a,b)=>a[1]-b[1]);const columns=section.querySelector('.live-columns');columns.innerHTML=list.map(([code,v])=>'<button type="button" data-room="'+code+'" class="live-bar" style="--value:'+v/max*100+'%;--bar:'+ (code==='MBSJ'?'#c09215':'#267ab6')+'" aria-label="'+esc(names.get(code))+': '+fmt(v)+' bilik" aria-pressed="'+String(picked===code)+'"><span class="live-bar-track"><span class="live-bar-fill"><b>'+fmt(v)+'</b></span></span><span class="live-bar-label">'+code+'</span></button>').join('');columns.querySelectorAll('button').forEach(b=>{const k=b.dataset.room;b.addEventListener('mouseenter',()=>show(k));b.addEventListener('mouseleave',()=>show(picked));b.addEventListener('focus',()=>show(k));b.addEventListener('blur',()=>show(picked));b.addEventListener('click',()=>{picked=picked===k?'':k;columns.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.room===picked)));show(picked)});});show(picked);}
 section.querySelector('.live-sort').addEventListener('change',render);section.querySelector('.live-reset').addEventListener('click',()=>{picked='';section.querySelector('.live-sort').value='original';render()});render();return section;
}
function trendChart(){
 const rows=D.visitors.map((v,i)=>[2019+i,v]), changes=['','−56.2%','−4.7%','+40.1%','+46.4%','+18.1%'];
 const section=frame('Carta 2.15: Trend kedatangan pelancong Selangor, 2019–2024',
 '<p class="live-help">Pilih titik tahun untuk melihat kedatangan dan perubahan tahunan.</p><div class="live-chart-scroll"><div class="live-line-chart"><div class="live-axis">'+[9,8,7,6,5,4,3,2].map(v=>'<span>'+v+'</span>').join('')+'</div><div class="live-line-plot"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M '+rows.map((r,i)=>(5+i*18)+','+(100-(r[1]-2)/7*100)).join(' L ')+'" fill="none" stroke="#277cba" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>'+rows.map((r,i)=>'<button type="button" class="live-point" data-year="'+i+'" style="left:'+(5+i*18)+'%;bottom:'+((r[1]-2)/7*100)+'%" aria-pressed="false" aria-label="'+r[0]+': '+r[1].toFixed(2)+' juta orang"><b>'+r[1].toFixed(2)+'</b><span></span></button><span class="live-year" style="left:'+(5+i*18)+'%">'+r[0]+'</span>').join('')+'</div></div></div><div class="live-readout" aria-live="polite"></div>',
 'Sumber: Tourism Selangor · Prestasi Kedatangan Pelancong ke Negeri Selangor 2019–2024 (PPPNS, muka surat 2-37).');
 let picked=5;function show(i){const r=rows[i];section.querySelector('.live-readout').innerHTML='<div><small>Tahun '+r[0]+'</small><strong>'+r[1].toFixed(2)+' juta orang</strong></div><span>'+ (changes[i]?changes[i]+' berbanding tahun sebelumnya':'Tahun asas dalam siri')+'</span>';}function pick(i){picked=i;section.querySelectorAll('[data-year]').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));show(i);}
 section.querySelectorAll('[data-year]').forEach((b,i)=>{b.addEventListener('mouseenter',()=>show(i));b.addEventListener('mouseleave',()=>show(picked));b.addEventListener('focus',()=>show(i));b.addEventListener('blur',()=>show(picked));b.addEventListener('click',()=>pick(i));});pick(5);return section;
}
function decode(s){let i=0,lat=0,lng=0,out=[];while(i<s.length){let b,k=0,v=0;do{b=s.charCodeAt(i++)-63;v|=(b&31)<<k;k+=5}while(b>=32&&i<=s.length);lat+=(v&1)?~(v>>1):(v>>1);k=0;v=0;do{b=s.charCodeAt(i++)-63;v|=(b&31)<<k;k+=5}while(b>=32&&i<=s.length);lng+=(v&1)?~(v>>1):(v>>1);out.push([lat/1e5,lng/1e5]);}return out}
function geography(){
 if(!window.B?.pbt)return null;
 const lookup=new Map(D.pbt.map(r=>[r[1].toLowerCase(),r]));
 const polygons=window.B.pbt.map(([name,rings])=>({row:lookup.get(name.toLowerCase()),rings:rings.map(decode)})).filter(p=>p.row);
 if(polygons.length!==12)return null;
 let minX=Infinity,maxX=-Infinity,minY=Infinity,maxY=-Infinity;
 for(const p of polygons)for(const r of p.rings)for(const [y,x] of r){minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y);}
 const k=Math.min(340/(maxX-minX),490/(maxY-minY));const ox=(400-(maxX-minX)*k)/2,oy=(550-(maxY-minY)*k)/2;
 const xy=([y,x])=>[ox+(x-minX)*k,oy+(maxY-y)*k];
 const path=rings=>rings.filter(r=>r.length>=3).map(r=>'M'+r.map(p=>xy(p).map(v=>v.toFixed(2)).join(',')).join('L')+'Z').join(' ');
 return {paths:polygons.map(p=>{const ring=p.rings.slice().sort((a,b)=>b.length-a.length)[0];const center=ring.map(xy);return {row:p.row,shape:path(p.rings),x:sum(center.map(p=>p[0]))/center.length,y:sum(center.map(p=>p[1]))/center.length}}),districts:(window.B.daerah||[]).map(([_,rings])=>path(rings.map(decode)))};
}
function mapVisual(f,cat,all=false,dashboard=false){
 const g=geography();if(!g)return null;const id='live-map-'+(++uid);
 const col=['#dceaf7','#a8c9e5','#75a7d1','#337caf','#123e66'];
 const title=dashboard?'Contoh dashboard inventori Selangor':('Inventori '+(all?'produk pelancongan':D.categories[cat])+' mengikut PBT');
 const section=frame(title,
 '<p class="live-help">'+(dashboard?'Paparan setempat berdasarkan inventori PPPNS; bukan dashboard Mallorca dalam rajah rujukan.':'Klik sempadan PBT atau gunakan pilihan PBT untuk melihat taburan jumlah inventori.')+'</p>'+
 '<div class="live-map-filters">'+(all?'<label>Kategori <select class="live-cat"><option value="-1">Semua kategori</option>'+D.categories.map((n,i)=>'<option value="'+i+'">'+esc(n)+'</option>').join('')+'</select></label>':'')+'<label>PBT <select class="live-pbt"><option value="">Semua PBT</option>'+D.pbt.map(r=>'<option value="'+r[0]+'">'+r[0]+' · '+esc(r[1])+'</option>').join('')+'</select></label><button class="live-reset" type="button">↺ Tetapkan semula</button></div>'+
 '<div class="live-map-layout"><div class="live-map-stage"><svg viewBox="0 0 400 550" aria-label="Peta sempadan PBT Selangor"><text x="350" y="29" fill="#274f72" font-size="13">U ↑</text>'+g.paths.map(p=>'<path class="live-region" data-pbt="'+p.row[0]+'" d="'+p.shape+'" tabindex="0" role="button" aria-pressed="false" fill-rule="evenodd"><title>'+esc(p.row[1])+'</title></path>').join('')+'<g class="live-district-lines">'+g.districts.map(shape=>'<path d="'+shape+'"/>').join('')+'</g><g class="live-map-labels">'+g.paths.map(p=>'<text x="'+(p.x+(p.row[0]==='MBPJ'?8:p.row[0]==='MBSA'?-10:0))+'" y="'+(p.y+(p.row[0]==='MBPJ'?-12:p.row[0]==='MBSA'?-8:0))+'">'+p.row[0]+'</text>').join('')+'</g></svg><div class="live-legend"><span>0</span>'+col.map(c=>'<i style="background:'+c+'"></i>').join('')+'<span class="live-legend-max"></span></div></div><aside class="live-map-side"><div class="live-map-summary" aria-live="polite"></div><div class="live-map-rank" aria-label="Senarai PBT"></div></aside></div>'+
 '<p class="live-note">Inventori selepas penyesuaian, Jadual 2.14 (Ogos 2025). Warna ialah bilangan agregat PBT, bukan koordinat produk atau sempadan zon; sempadan rujukan daripada dashboard Kemudahan Kesihatan Selangor.</p>',
 'Sumber: PPPNS (2025), Jadual 2.14, muka surat 2-36. '+(f?.querySelector('figcaption')?.innerText||''),f?refButton(f):'');
 const select=section.querySelector('.live-pbt'), cs=section.querySelector('.live-cat');if(cs)cs.value=String(cat);
 const category=()=>cs?Number(cs.value):cat;
 const metric=r=>category()<0?sum(r[2]):r[2][category()];
 function info(code){const row=D.pbt.find(r=>r[0]===code),total=sum(D.pbt.map(metric));section.querySelector('.live-map-summary').innerHTML='<small>'+esc(row?row[1]:'Seluruh Negeri Selangor')+'</small><strong>'+fmt(row?metric(row):total)+'</strong><span>'+esc(category()<0?'Produk pelancongan':D.categories[category()])+'</span>'+(row?'<span>'+((metric(row)/(total||1))*100).toFixed(1)+'% daripada jumlah negeri</span>':'<span>12 PBT dalam inventori</span>');}
 function paint(){const max=Math.max(...D.pbt.map(metric),1);const code=select.value;section.querySelector('.live-legend-max').textContent=max+' produk';for(const p of section.querySelectorAll('[data-pbt]')){const r=D.pbt.find(r=>r[0]===p.dataset.pbt);p.style.fill=col[Math.min(4,Math.floor(metric(r)/max*4.999))];p.setAttribute('aria-pressed',String(code===r[0]));p.classList.toggle('is-muted',!!code&&code!==r[0]);p.setAttribute('aria-label',r[1]+': '+metric(r)+' produk');p.querySelector('title').textContent=r[1]+' · '+metric(r);}
 section.querySelector('.live-map-rank').innerHTML=D.pbt.slice().sort((a,b)=>metric(b)-metric(a)).map(r=>'<button type="button" data-rank="'+r[0]+'" aria-pressed="'+String(code===r[0])+'"><span>'+r[0]+'</span><span class="live-rank-track"><i style="width:'+metric(r)/max*100+'%"></i></span><b>'+metric(r)+'</b></button>').join('');info(code);}
 function choose(code){select.value=select.value===code?'':code;paint();}
 section.querySelectorAll('[data-pbt]').forEach(p=>{p.addEventListener('click',()=>choose(p.dataset.pbt));p.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose(p.dataset.pbt)}});p.addEventListener('mouseenter',()=>info(p.dataset.pbt));p.addEventListener('mouseleave',()=>info(select.value));p.addEventListener('focus',()=>info(p.dataset.pbt));p.addEventListener('blur',()=>info(select.value));});
 section.querySelector('.live-map-rank').addEventListener('click',e=>{const b=e.target.closest('[data-rank]');if(b){const code=b.dataset.rank;choose(code);section.querySelector('[data-rank="'+code+'"]')?.focus({preventScroll:true})}});select.addEventListener('change',paint);if(cs)cs.addEventListener('change',paint);section.querySelector('.live-reset').addEventListener('click',()=>{select.value='';if(cs)cs.value=String(cat);paint()});paint();return section;
}
const catByChapter={3:0,4:1,5:2,7:4,8:5,9:6};
for(const f of document.querySelectorAll('figure.topic-figure')){
 const key=suffix(f);if(!key)continue;
 let next=null;
 if(key==='bab-02-penginapan')next=roomsChart(f);
 else if(diagrams[key])next=diagram(f,key,diagrams[key]);
 else if(key==='bab-02-zon')next=mapVisual(f,-1,true);
 else if(key==='bab-10-dashboard')next=mapVisual(f,-1,true,true);
 else if(key.endsWith('-peta')){const n=Number(key.split('-')[1]);if(n in catByChapter)next=mapVisual(f,catByChapter[n]);}
 if(next){if(f.id)next.id=f.id;f.replaceWith(next);}
}
if(document.body.dataset.chapter==='2'){const target=document.querySelector('#topik-2-4 .source-line');if(target)target.before(trendChart());}
document.querySelectorAll('figure.topic-figure,figure.chapter-photo').forEach(f=>f.classList.add('live-photo'));
})();