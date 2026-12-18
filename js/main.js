document.documentElement.classList.add('js');

/* ================= DATA — edit di sini ================= */
const LINKS=[
 {n:"Email",u:"mail.google.com:rakhmatpratama019@gmail.com",i:"M2 5h20v14H2zM2 6l10 7 10-7"},
 {n:"Instagram",u:"https://instagram.com/rakhmatpratama019",i:"M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 5a5 5 0 100 10 5 5 0 000-10zm5.5-2a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4z"},
 {n:"LinkedIn",u:"https://www.linkedin.com/in/rakhmatpratama019/",i:"M4 9h4v12H4zM6 3a2 2 0 110 4 2 2 0 010-4zm5 6h4v2c.6-1.2 2-2.3 4-2.3 4 0 5 2.6 5 6.3V21h-4v-5.5c0-1.6-.3-3-2-3s-3 1.2-3 3V21h-4z"},
 {n:"TikTok",u:"https://www.tiktok.com/@rakhmatpratama1/",i:"M16 2h3a5 5 0 004 4v3a8 8 0 01-4-1.2V15a7 7 0 11-7-7v3.5a3.5 3.5 0 103.5 3.5V2z"},
 {n:"GitHub",u:"https://github.com/rakhmatpratama019",i:"M9 7l-5 5 5 5M15 7l5 5-5 5M13.500 4l-3 16"},
 {n:"WhatsApp",u:"https://wa.me/6283805347567",i:"M12 2a10 10 0 00-8.600 15L2 22l5.200-1.400A10 10 0 1012 2zm5 13.500c-.2.600-1.200 1.100-1.700 1.200-.4.100-1 .1-1.600-.1-3-1.100-5-4.200-5.200-4.400-.1-.2-1.200-1.600-1.200-3s.8-2.100 1-2.400c.3-.3.600-.3.800-.3h.5c.2 0 .4 0 .6.500l.8 1.900c.1.200.1.400 0 .5l-.4.600c-.1.200-.3.300-.1.600.2.300.8 1.300 1.700 2.100 1.200 1 2.200 1.300 2.500 1.500.3.100.5.100.7-.1l.9-1.100c.2-.3.400-.2.700-.1l1.800.9c.3.100.5.200.5.300.1.300.1.800-.1 1.300z"}
];
const EXP={
 "Organisasi":[
  {t:"Pengurus Harian (Administrasi)",o:"Satria Muda Universitas Telkom",d:"2026 – sekarang",l:["Mengelola administrasi, pengarsipan, dan surat-menyurat.","Menyusun laporan kegiatan dan dokumentasi secara sistematis.","Mendukung koordinasi internal program kerja."]},
  {t:"Staff External Relations & Advocacy",o:"HMIF Telkom University Purwokerto",d:"2026 – sekarang",l:["Membangun hubungan dengan organisasi mahasiswa, komunitas, dan mitra.","Mendukung program advokasi mahasiswa dan jejaring eksternal.","Perwakilan HMIF di jaringan PERMIKOMNAS Wilayah VII Jawa Tengah."]},
  {t:"Sekretaris Paskibra",o:"SMK Negeri 2 Purbalingga",d:"2023 – 2025",l:["Mengelola administrasi, rapat, dan agenda kegiatan.","Mengatur jadwal latihan dan koordinasi kegiatan.","Mendukung pembinaan anggota dan upacara resmi sekolah."]},
  {t:"Bendahara Pramuka",o:"SMK Negeri 2 Purbalingga",d:"2023 – 2024",l:["Mengelola anggaran dan administrasi keuangan.","Menyusun laporan pemasukan dan pengeluaran berkala.","Terlibat di Dewan Kerja Ranting dan kegiatan tingkat kecamatan serta kabupaten."]}],
 "Kepanitiaan":[
  {t:"Ketua Pelaksana — Studi Banding",o:"HMIF Telkom University Purwokerto",d:"2026",l:["Memimpin perencanaan dan pelaksanaan kegiatan.","Mengoordinasikan seluruh panitia sesuai jadwal.","Menjalin komunikasi dengan pihak internal dan eksternal."]},
  {t:"Koordinator Acara — Kunjungan Industri",o:"HMIF Telkom University Purwokerto",d:"2026",l:["Menyusun dan menjalankan rangkaian acara.","Berkolaborasi lintas divisi.","Mengelola kebutuhan teknis dan operasional."]},
  {t:"Sekretaris — AKROBAT",o:"HMIF Telkom University Purwokerto",d:"2026",l:["Mengelola administrasi dan dokumentasi.","Menyusun notulensi dan laporan pelaksanaan."]},
  {t:"Administrasi — First Gathering",o:"Satria Muda Telkom University",d:"2026",l:["Mengelola pendataan peserta dan pengarsipan dokumen."]},
  {t:"Administrasi — Webinar P2MW",o:"Universitas Telkom",d:"2026",l:["Mengelola data peserta, dokumentasi, dan laporan acara."]},
  {t:"Administrasi — Webinar Satria Data",o:"Universitas Telkom",d:"2026",l:["Mengelola administrasi, pendataan, dan arsip kegiatan."]},
  {t:"Administrasi — Iftar with Idea Class",o:"Satria Muda Telkom University",d:"2026",l:["Mengelola administrasi, dokumentasi, dan data peserta."]},
  {t:"Staff Divisi Soal — Tel-U Leadermind Competition II",o:"Telkom University",d:"2025",l:["Menyusun dan mengelola materi perlombaan.","Menjaga kualitas soal bersama panitia lain."]},
  {t:"Staff Divisi PDD — ResponsIF 2025",o:"HMIF Telkom University Purwokerto",d:"2025",l:["Publikasi dan dokumentasi kegiatan melalui berbagai media."]},
  {t:"Staff Media Produksi — International Guest Lecture",o:"HMIF Telkom University Purwokerto",d:"2025",l:["Membuat materi publikasi dan dokumentasi acara."]},
  {t:"Staff Kominfo — Program Magang Generatics",o:"HMIF Telkom University Purwokerto",d:"2025",l:["Mengelola informasi dan publikasi departemen."]},
  {t:"Panitia — Dialog Keprodian IF & Temu Alumni",o:"Informatika Telkom University Purwokerto",d:"2026",l:["Terlibat dalam dialog program studi dan temu alumni periode 2026."]},
  {t:"Panitia — Studi Banding Satria Muda",o:"Satria Muda bersama ISR UPN Veteran Yogyakarta",d:"2026",l:["Mendukung pelaksanaan studi banding antar-organisasi."]},
  {t:"Panitia — Sosialisasi P2MW, Debat IFC, Radar Diskusi",o:"Telkom University Purwokerto",d:"2026",l:["Terlibat dalam rangkaian kegiatan sosialisasi, buka bersama dan debat IFC, serta diskusi mahasiswa."]},
  {t:"Panitia — Kartu Tel-Uizen & PKKMB Prodi HMIF",o:"Telkom University Purwokerto",d:"2025",l:["Membantu pembagian kartu mahasiswa angkatan 2025 dan PKKMB program studi."]},
  {t:"Panitia — Gathering Satria Muda Desember 2025",o:"Satria Muda Telkom University",d:"2025",l:["Mendukung pelaksanaan gathering anggota organisasi."]}],
 "Pengabdian":[
  {t:"Koordinator Lapangan & Desain",o:"PKM Skema Pemberdayaan Kemitraan Masyarakat",d:"2026",l:["Program: optimisasi manajemen data status kesehatan dan pangan lokal bergizi untuk pencegahan stunting di Posyandu Matahari, Desa Purwokerto Wetan.","Mengoordinasikan kegiatan lapangan dan mendesain media publikasi."]},
  {t:"Staff Lapangan",o:"Pengabdian Mahasiswa BIMA DIKTISAINTEK",d:"2026",l:["Program: penguatan pangan hewani bergizi dengan IoT dan energi terbarukan untuk pencegahan stunting.","Mendukung pendampingan masyarakat, dokumentasi, dan evaluasi."]},
  {t:"Relawan Mengajar",o:"Generasi Cerdas (Regen C) Season 3 & 4 · SAN Purwokerto",d:"2026",l:["Terlibat langsung dalam kegiatan sosial dan edukasi bersama tim relawan.","Terdaftar juga pada kepengurusan relawan Regen C Season 4."]},
  {t:"Pelatihan Spreadsheet untuk Administrasi Posyandu",o:"Tim Pengabdian Masyarakat Nasional",d:"2026",l:["Mendukung pelatihan penggunaan spreadsheet bagi kader Posyandu."]}],
 "Kompetisi & Karya":[
  {t:"Publikasi Jurnal Nasional SINTA 3",o:"Pengabdian masyarakat",d:"2026",l:["Peningkatan pengetahuan kader Posyandu Matahari melalui pelatihan teknologi pengolahan pangan berbasis komoditas lokal untuk pencegahan stunting pada balita."]},
  {t:"Pencatatan Hak Cipta Modul",o:"Hak Kekayaan Intelektual Nasional",d:"2026",l:["Modul Pengelolaan dan Pemanfaatan Data Kesehatan Balita dan Ibu."]},
  {t:"GEMATIK V Data Science",o:"Universitas Teknokrat Indonesia",d:"2025",l:["Finalis Top 5 tingkat nasional."]},
  {t:"ISLO Season 8: Matematika & Informatika",o:"Olimpiade Sains dan Bahasa Indonesia",d:"2026",l:["Peserta olimpiade nasional di dua bidang: Matematika dan Informatika."]},
  {t:"EDUFEST 2026 & Lomba Poster K3",o:"Kompetisi internasional dan nasional",d:"2025 – 2026",l:["Mengikuti kompetisi gagasan pendidikan inklusif dan lomba poster K3 era digital."]},
  {t:"PKM Internal & Lomba Inovasi Digital Mahasiswa",o:"BELMAWA Telkom University",d:"2026",l:["Mengikuti seleksi internal PKM dan kompetisi inovasi digital tingkat universitas."]}]
};
const BARS=[["Golang",65],["Java (OOP)",70],["MySQL",75],["HTML & CSS",80]];
const TOOLS=["Microsoft Word","Excel","PowerPoint","Google Docs","Sheets","Slides","Forms","Python (dasar)","Canva","Manajemen dokumen","Publikasi konten"];
const SOFT=["Kepemimpinan","Komunikasi & humas","Manajemen acara","Kerja tim","Pemecahan masalah","Adaptif"];
const CERT=[
 ["Sertifikasi BNSP Junior Programmer","BNSP · 2025 – 2027","Kompetensi nasional di bidang pemrograman dan pengembangan aplikasi."],
 ["Google AI Essentials","Google & Coursera (GCC x Telkom) · 2026","Dasar AI dan Generative AI untuk produktivitas."],
 ["Google People Management Essentials","Google & Coursera (GCC x Telkom) · 2026","Dasar manajemen tim, komunikasi, dan kepemimpinan."],
 ["Google UX Design Professional Certificate","Google · 2026","Dasar riset pengguna, wireframe, dan prototipe desain antarmuka."],
 ["Google Career Certificate: AI Specialization","Google · 2026","Program AI Specialization Batch 1 tahun 2026."],
 ["Samsung Innovation Campus Batch 8","Samsung · 2026","Stage 1 Code Kickstart: dasar pemrograman Python."],
 ["AI Ready ASEAN","ASEAN Foundation · 2026","Literasi AI dan pemanfaatannya secara etis."],
 ["Pelatihan Pengembangan Karakter Mahasiswa","Telkom University · 2025","Kepemimpinan, kerja sama, dan nilai kemahasiswaan."]];
const ACH=[
 ["Juara 1 LKS Kabupaten Purbalingga","IT Software Solution for Business · 2025","gold"],
 ["Medali Emas Top Student Olympiad","Matematika, UGM · 2024","gold"],
 ["Medali Emas Padjadjaran Science Olympiad","Matematika, UNPAD · 2024","gold"],
 ["Top 5 Finalist GEMATIK V Data Science","Universitas Teknokrat Indonesia · 2025",""],
 ["Finalis Duta Generasi Emas Indonesia","Provinsi Jawa Tengah · 2025",""],
 ["Top PKM Penerapan IPTEK","Telkom University Purwokerto · 2025",""],
 ["Juara 2 Cerdas Cermat Islami","Sentral Kerohanian Islam Telkom University · 2026",""],
 ["Awardee KIP-Kuliah","Telkom University · 2025 – sekarang",""]];
/* Galeri: ganti src dengan nama file foto kamu di folder assets/ */
const GAL=[["assets/galeri-1.jpg","Studi Banding HMIF"],["assets/galeri-2.jpg","Kunjungan Industri"],["assets/galeri-3.jpg","Pengabdian masyarakat"],["assets/galeri-4.jpg","Lomba LKS"],["assets/galeri-5.jpg","Organisasi"],["assets/galeri-6.jpg","Relawan mengajar"]];

/* ================= RENDER ================= */
const $=s=>document.querySelector(s);
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const card=(h,m,body,tag)=>`<article class="card rv">${tag||''}<h3>${h}</h3><p class="meta">${m}</p>${body}</article>`;
// nama huruf per huruf
(()=>{const el=$('#name');el.innerHTML='';let k=0;["Rakhmat","Pratama"].forEach((w,wi)=>{if(wi)el.appendChild(document.createElement('br'));[...w].forEach(c=>{const s=document.createElement('span');s.textContent=c;s.style.animationDelay=(k*55)+'ms';s.style.color='hsl('+(185+k*13)+',92%,68%)';k++;s.setAttribute('aria-hidden','true');el.appendChild(s)})})})();
// typing
const roles=["Software Developer","Mahasiswa S1 Informatika","Awardee Beasiswa KIP-Kuliah","Relawan & Pengabdian Masyarakat"];
(()=>{let r=0,c=0,del=false;const t=$('#typed');if(reduce){t.textContent=roles[0];return}
 (function tick(){const w=roles[r];t.textContent=w.slice(0,c);if(!del&&c===w.length){del=true;return setTimeout(tick,1400)}
 if(del&&c===0){del=false;r=(r+1)%roles.length}c+=del?-1:1;setTimeout(tick,del?35:70)})()})();
// tabs
$('#tabs').innerHTML='';
Object.keys(EXP).forEach((k,i)=>{const b=document.createElement('button');b.textContent=`${k} (${EXP[k].length})`;b.role='tab';if(!i)b.className='on';b.onclick=()=>{document.querySelectorAll('#tabs button').forEach(x=>x.className='');b.className='on';showExp(k)};$('#tabs').appendChild(b)});
function showExp(k){$('#exp').innerHTML=EXP[k].map(e=>card(e.t,e.o,`<ul>${e.l.map(x=>`<li>${x}</li>`).join('')}</ul>`,`<span class="tag ${k==='Pengabdian'?'r':''}">${e.d}</span>`)).join('');bind()}
$('#bars').innerHTML='<h3 style="margin-bottom:16px">Teknis</h3>'+BARS.map(([n,v])=>`<div class="bar"><div><span>${n}</span><span>${v}%</span></div><div class="tr"><i data-w="${v}"></i></div></div>`).join('');
$('#tools').innerHTML=TOOLS.map(x=>`<span>${x}</span>`).join('');
$('#soft').innerHTML=SOFT.map(x=>`<span>${x}</span>`).join('');
$('#certs').innerHTML=CERT.map(c=>card(c[0],c[1],`<p style="color:#c4cbe4;font-size:.92rem">${c[2]}</p>`)).join('');
$('#ach').innerHTML=ACH.map(a=>card(a[0],a[1],'',`<span class="tag ${a[2]?'r':''}">${a[2]?'🥇 Juara':'Penghargaan'}</span>`)).join('');
$('#gal').innerHTML=GAL.map(g=>`<figure class="rv"><span class="ph"><b>FOTO KOSONG</b>ganti file<br><code>${g[0]}</code></span><img src="${g[0]}" alt="${g[1]}" loading="lazy" onerror="this.style.display='none'"><figcaption>${g[1]}</figcaption></figure>`).join('');
$('#soc').innerHTML=LINKS.map(l=>`<a href="${l.u}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" ${l.n==="Email"||l.n==="GitHub"?'style="fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"':''}><path d="${l.i}"/></svg>${l.n}</a>`).join('');

/* ================= INTERAKSI ================= */
$('#burger').onclick=()=>$('#menu').classList.toggle('open');
$('#menu').onclick=()=>$('#menu').classList.remove('open');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');
 e.target.querySelectorAll?.('[data-w]').forEach(i=>i.style.width=i.dataset.w+'%');
 const n=e.target.querySelector?.('[data-n]');if(n&&!n.done){n.done=1;const to=+n.dataset.n,d=+(n.dataset.d||0),s=n.dataset.s||'';let t0=null;
  const f=ts=>{t0??=ts;const p=Math.min((ts-t0)/1200,1);n.textContent=(to*p).toFixed(d).replace('.',',')+(p===1?s:'');p<1&&requestAnimationFrame(f)};requestAnimationFrame(f)}
 io.unobserve(e.target)}),{threshold:.15});
function bind(){document.querySelectorAll('.rv:not(.seen)').forEach(e=>{e.classList.add('seen');io.observe(e)});
 if(reduce)return;document.querySelectorAll('.card:not(.tl8)').forEach(c=>{c.classList.add('tl8');
  c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*8+'deg');c.style.setProperty('--rx',-((e.clientY-r.top)/r.height-.5)*8+'deg')});
  c.addEventListener('mouseleave',()=>{c.style.setProperty('--ry','0deg');c.style.setProperty('--rx','0deg')})})}
showExp("Organisasi"); // (memanggil bind) harus setelah io dibuat
// foto tilt
const ph=$('#photo');if(!reduce)ph.addEventListener('mousemove',e=>{const r=ph.getBoundingClientRect();ph.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*18+'deg');ph.style.setProperty('--rx',-((e.clientY-r.top)/r.height-.5)*18+'deg')}),ph.addEventListener('mouseleave',()=>{ph.style.setProperty('--ry','0deg');ph.style.setProperty('--rx','0deg')});
// nav aktif
const secs=[...document.querySelectorAll('main section')],links=[...document.querySelectorAll('#menu a')];
addEventListener('scroll',()=>{let cur='';secs.forEach(s=>{if(scrollY>=s.offsetTop-200)cur=s.id});links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+cur))},{passive:true});

