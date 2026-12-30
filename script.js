// ✏️ EDIT DI SINI: nama, tanggal, foto, dan semua isi pesan
const ANNIVERSARY_CONFIG={
 partnerName:"Java", myName:"Aku",
 months:2, mensiveDate:"31 Desember 2026",
 photos:{cover:"images/photo-1.png",framed:"images/photo-2.jpg",halfBody:"images/photo-3.jpg"},
 // {pn}=nama pasangan, {my}=namamu, {days}=jumlah hari, {start}=tanggal jadian
 stats:[{n:"02",l:"BULAN",m:"Udah {days} hari nih kaka sama adek, dari {start}."},{n:"∞",l:"CERITA",m:"Ngomong sama kamu tuh ada aja bahasannya."},{n:"1",l:"ORANG",m:"Ya adek doang."},{n:"+++",l:"NANTI",m:"Kaka masih mau lama sama kamu."}],
 aboutLong:["Kita ga selalu sepemikiran, tapi masih bisa diomongin bareng.","Buat kaka, adek masih mau cerita dan dengerin aku aja udah cukup."],
 loves:[
  ["Perhatiannya adek.","Kamu suka nanyain aku udah makan belum. Simpel sih, tapi kaka suka ditanyain gitu."],
  ["Kebiasaan kamu.","Aku udah mulai hafal nih."],
  ["Lucunya kamu.","Kadang kamu ga niat ngelucu juga aku tetep ketawa."],
  ["Sabarnya adek.","Kaka tau aku kadang ngeselin, makasih ya adek masih sabar."],
  ["Bikin tenang.","Kalo sama kamu tuh aku bisa santai aja, ga usah jaim."],
  ["Cara kamu sayang.","Ga selalu diomongin, tapi kaka berasa kok."],
  ["Ada adek.","Lagi capek terus ada kamu tuh rasanya mendingan."],
  ["Hal kecil.","Mungkin adek udah lupa, tapi aku masih inget."]],
 reasons:[
  ["Masih mau usaha","Kalo lagi beda pendapat, kita tetep cari jalannya.","Diem dulu bentar gapapa, abis itu ngomong lagi."],
  ["Ga saling ngekang","Adek punya kesibukan, kaka juga punya.","Nanti kalo udah senggang, cerita lagi."],
  ["Yang receh aja","Chat biasa, bahas hal random.","Keliatannya gitu doang, tapi kaka nungguin loh."],
  ["Sama sama belajar","Aku belum selalu bener, kamu juga.","Pelan pelan aja ya dek, kaka juga lagi belajar ngertiin kamu."],
  ["Masih mau adek","Udah dua bulan, kaka masih pengen kenal kamu.","Masih banyak yang pengen aku tau."]],
 requests:[
  ["Manjanya jangan sesuai mood.","Setiap saat juga boleh.","Manjanya ga usah nunggu mood dulu ya. Setiap saat juga boleh, aku malahan suka."],
  ["Chat aku duluan.","Sesekali aja.","Kalo lagi kepikiran kaka, chat aja. Ga usah nunggu ada perlunya."],
  ["Cerita yang banyak.","Apa aja boleh.","Lagi kesel, lagi seneng, ceritain aja ke aku."],
  ["Bagi lagu dong.","Satu aja gapapa.","Kalo ada lagu yang lagi sering kamu dengerin, kirim ke aku ya. Aku pengen dengerin juga."],
  ["Gini terus ya.","Jangan pas tanggal 31 doang.","Hari biasa juga kaka mau dimanisin sama adek."]],
 wishes:[["Banyak ketawa.","Semoga kita ga kehabisan bahan."],["Banyakin nobar.","Filmnya apa aja gapapa, yang penting nontonnya bareng."],["Lebih sabar.","Kaka juga, bukan adek doang."],["Saling ngerti.","Biar ga gampang salah paham."],["Chat terus.","Semoga kita ga kehabisan topik."],["Banyak SS.","Nanti kita liatin lagi bareng."],["Lama bareng.","Semoga adek sama kaka awet ya."]],
 finalNote:"Makasih ya dek udah baca sampe sini.\n\nMakasih juga buat dua bulan ini. Kamu udah sabar, udah dengerin, udah nemenin aku.\n\nKalo nanti ada ribut dikit, kita omongin baik baik ya.\n\nHappy 2nd mensive, adek.\n\n— {my}"
};
// ===== helpers =====
const C=ANNIVERSARY_CONFIG,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],rnd=a=>a[Math.random()*a.length|0],vib=n=>navigator.vibrate&&navigator.vibrate(n);
const MO=['januari','februari','maret','april','mei','juni','juli','agustus','september','oktober','november','desember'];
const pd=s=>{const p=s.split(' ');return new Date(+p[2],MO.indexOf(p[1].toLowerCase()),+p[0])};
const st=pd(C.mensiveDate);st.setMonth(st.getMonth()-C.months);
const days=Math.max(0,Math.floor((Date.now()-st)/864e5)),fmt=d=>d.toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});
const T=s=>s.replace(/{(\w+)}/g,(m,k)=>({pn:C.partnerName,my:C.myName,days,start:fmt(st)})[k]??m);
const toast=m=>{const t=$('#toast');t.textContent=T(m);t.classList.add('show');clearTimeout(t.h);t.h=setTimeout(()=>t.classList.remove('show'),3200)};
// ===== confetti =====
const cv=$('#cf'),x=cv.getContext('2d');let Q=[],run=0;const rs=()=>{cv.width=innerWidth;cv.height=innerHeight};rs();addEventListener('resize',rs);
function burst(px,py,n=80){const cols=['#6a1a22','#b8d3ee','#fbf3dc','#c9892b','#8aa9c9'];for(let i=0;i<n;i++)Q.push({x:px,y:py,vx:(Math.random()-.5)*14,vy:-Math.random()*12-3,r:Math.random()*7+4,c:cols[i%5],a:1,t:Math.random()*6,vt:(Math.random()-.5)*.3,k:i%3});if(!run){run=1;loop()}}
function loop(){x.clearRect(0,0,cv.width,cv.height);Q=Q.filter(p=>p.a>.02);Q.forEach(p=>{p.vy+=.28;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.t+=p.vt;p.a-=.007;x.save();x.globalAlpha=Math.max(p.a,0);x.translate(p.x,p.y);x.rotate(p.t);x.fillStyle=p.c;if(p.k)x.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);else{x.beginPath();x.arc(0,0,p.r/2.5,0,7);x.fill()}x.restore()});Q.length?requestAnimationFrame(loop):run=0}
const mid=()=>burst(innerWidth/2,innerHeight/2,130);
// ===== build sections =====
const H=[];
H.push(`<span class="chip r" style="--i:0">${days} DAYS WITH YOU</span>
<div class="hr r" style="--i:1"><div class="stp"></div><h1>TWO<br>MONTHS.<br>STILL US.</h1><img class="cut" id="cut" src="${C.photos.cover}" width="529" height="640" alt=""></div>
<p class="hi r" style="--i:2">Hai adek.</p>
<p class="lead r" style="--i:3">Udah dua bulan aja. Banyak cerita yang udah kita lewatin, dari yang lucu sampe yang random. Dan kaka masih seneng sama adek.</p>
<button class="btn r" id="go" style="--i:4">BUKA CERITA KITA ♡</button>`);
H.push(`<span class="kk r" style="--i:0">TENTANG KITA</span><h2 class="r" style="--i:1">BARU DUA BULAN, CERITANYA UDAH BANYAK.</h2>
<div class="row r" style="--i:2"><div class="fr" id="fr"><img src="${C.photos.framed}" alt=""></div><div class="sts" id="sts"></div></div>
<p class="sub r" style="--i:3">${T(C.aboutLong[0])}</p>
<p class="sub r" style="--i:3">${T(C.aboutLong[1])}</p>
<p class="sub r" style="--i:3">Kalo diinget inget, dua bulan ini isinya macem macem. Ada hari yang rame banget sama cerita, ada juga yang cuma saling bales pendek karena lagi capek. Tapi aku tetep seneng kalo ada notif dari kamu.</p>
<p class="sub r" style="--i:3">Kaka juga jadi tau banyak soal adek. Kapan kamu lagi semangat, kapan lagi pengen diem, sama hal apa yang bikin kamu mendadak bawel. Aku suka tau itu semua.</p>
<p class="sub r" style="--i:3">Jadi makasih ya, dek. Buat yang kemarin, yang hari ini, sama yang nanti. Pelan pelan aja, yang penting kita masih mau bareng.</p><button class="btn r" id="ab" style="--i:4">LANJUT BACA +</button>`);
H.push(`<span class="kk r" style="--i:0">SOAL KAMU</span><h2 class="r" style="--i:1">YANG AKU SUKA DARI KAMU.</h2>
<div class="bento r" style="--i:2" id="bn">${C.loves.map((l,i)=>`<button class="bc c${i%3}" data-i="${i}"><small>0${i+1}</small><b>${l[0]}</b></button>`).join('')}</div>`);
H.push(`<span class="kk r" style="--i:0">SOAL KITA</span><h2 class="r" style="--i:1">KENAPA MASIH KITA.</h2>
<div class="rvs r" style="--i:2" id="rvs">${C.reasons.map((v,i)=>`<div class="rv" data-i="${i}"><div class="s">★★★★★</div><h4>0${i+1}. ${v[0]}</h4><p>${v[1]}</p><p class="lg">${v[2]}</p></div>`).join('')}</div>`);
H.push(`<span class="kk r" style="--i:0">TITIPAN KECIL</span><h2 class="r" style="--i:1">BOLEH MINTA NGGAK?</h2><p class="sub r" style="--i:2"><i>Ga komplain kok, kaka cuma mau nitip.</i> <b id="rc">0/${C.requests.length}</b></p>
<div class="rvs r" style="--i:3" id="rqs">${C.requests.map((v,i)=>`<div class="rq" data-i="${i}"><b>0${i+1}</b><div>${v[0]}<small>${v[1]}</small></div></div>`).join('')}</div>`);
H.push(`<span class="kk r" style="--i:0">TETAP FAVORIT</span><h2 class="r" style="--i:1">MASIH KAMU.</h2>
<div class="fav r" style="--i:2"><div class="ph3" id="ph3"><img src="${C.photos.halfBody}" alt=""></div><p class="sub" style="font-size:12.5px;line-height:1.55">Makasih ya dek udah nemenin dan nyempetin waktu buat aku. Kita pelan pelan aja.</p></div>
<p class="sub r" style="--i:2">Sampe sekarang adek masih jadi yang paling kaka cari. Abis bangun, pas lagi senggang, sama kalo ada hal lucu yang pengen langsung diceritain.</p>
<p class="sub r" style="--i:2">Kaka suka cara kamu ngetik, cara kamu cerita, bahkan pas kamu lagi ga jelas. Ada aja yang bikin aku senyum sendiri liat layar.</p>
<p class="sub r" style="--i:2">Kalo kamu lagi capek atau lagi ga mood, gapapa kok. Ga usah pura pura seneng di depan aku. Bilang aja, nanti kaka temenin pelan pelan.</p>
<p class="sub r" style="--i:2">Jadi tenang aja ya dek, dua bulan ini ga bikin kaka bosen. Malah makin pengen tau kamu.</p>
<div class="qt r" id="qt" style="--i:3">Ga ngapa ngapain juga gapapa, asal sama adek.</div>`);
H.push(`<span class="kk r" style="--i:0">HABIS INI</span><h2 class="r" style="--i:1">LANJUT BULAN KETIGA.</h2>
<p class="sub r" style="--i:2;font-size:12.5px">Ke depannya kita belum tau bakal gimana. Kalo ada apa apa, omongin aja ya, jangan ngilang.</p>
<div class="chs r" style="--i:3" id="chs">${C.wishes.map((w,i)=>`<button class="ch" data-i="${i}">${w[0]}</button>`).join('')}</div>
<p class="fin r" style="--i:4">Happy 2nd Mensive, Java.<i>Two down, lots more to go. ♡</i></p>
<button class="btn r" id="lm" style="--i:5">BUKA PESAN TERAKHIR</button>`);
const NAV=[['Start','HOME'],['About Us','01'],['Adore List','02'],['Why Us','03'],['Wishlist','04'],['Still You','05'],['Next Month','06']];
$('#deck').innerHTML=H.map((h,i)=>`<section class="slide${i==3?' blue':''}" data-i="${i}">${h}${i==0?'<b class="fl2" style="left:8%;bottom:30%">✦</b>':''}</section>`).join('');
const S=$$('.slide');
// ===== modal =====
function md(k,t,b,ac,fn){$('#kk').textContent=T(k);$('#tt').textContent=T(t);$('#bd').innerHTML=b.map(p=>`<p>${T(p)}</p>`).join('');const a=$('#ac');a.style.display=ac?'':'none';a.textContent=ac||'';a.onclick=()=>{close();fn&&fn()};$('#md').classList.add('on');$('#sh').scrollTop=0;vib(15)}
function close(){$('#md').classList.remove('on')}$('#x').onclick=close;$('#md').onclick=e=>{if(e.target.id=='md')close()};
// ===== navigation =====
let c=0;const dots=$('#dots');S.forEach((_,i)=>{const b=document.createElement('b');b.onclick=()=>go(i);dots.appendChild(b)});
$('#ml').innerHTML=NAV.map((n,i)=>`<li data-i="${i}">${n[0]}<small>${n[1]}</small></li>`).join('');
const wp=$('#wipe');wp.innerHTML=Array.from({length:8},(_,i)=>`<i style="--k:${i}"></i>`).join('');
function show(n){c=n;S.forEach((s,i)=>s.classList.toggle('active',i==n));[...dots.children].forEach((b,i)=>b.classList.toggle('on',i==n));$('#prev').disabled=n==0;$('#next').disabled=n==S.length-1;$('#prog i').style.width=((n+1)/S.length*100)+'%'}
function go(n){if(n<0||n>=S.length||n==c)return;$('#menu').classList.remove('on');wp.classList.remove('go');void wp.offsetWidth;wp.classList.add('go');vib(10);setTimeout(()=>show(n),480)}
$('#prev').onclick=()=>go(c-1);$('#next').onclick=()=>go(c+1);$('#go').onclick=e=>{burst(e.clientX,e.clientY,50);go(1)};
$('#mb').onclick=()=>$('#menu').classList.add('on');$('#mx').onclick=()=>$('#menu').classList.remove('on');$$('#ml li').forEach(l=>l.onclick=()=>go(+l.dataset.i));
addEventListener('keydown',e=>{if(e.key=='ArrowRight')go(c+1);if(e.key=='ArrowLeft')go(c-1)});
let tx=0;addEventListener('touchstart',e=>tx=e.target.closest('#md,#menu')?null:e.touches[0].clientX,{passive:true});addEventListener('touchend',e=>{if(tx==null)return;const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>70)go(c+(d<0?1:-1))});
show(0);
// ===== slide 1: easter eggs =====
let lg=0;$('#logo').onclick=()=>{lg++;if(lg<5)toast((5-lg)+' ketukan lagi.');else{lg=0;mid();md('SECRET #1','Ketahuan, kamu kepo!',['Ih adek nemu aja.','Yaudah, kaka sayang kamu.'])}};
let cb=0;$('#cut').onclick=e=>{const el=$('#cut');el.classList.remove('bn');void el.offsetWidth;el.classList.add('bn');setTimeout(()=>el.classList.remove('bn'),650);cb++;burst(e.clientX,e.clientY,40);toast(['Iya dek, halo.','Dipencet mulu nih.','Udah, lanjut baca sana.'][cb%3])};
// ===== slide 2 =====
$('#sts').innerHTML=C.stats.map((s,i)=>`<div class="st" data-i="${i}"><b>${s.n}</b><small>${s.l}</small></div>`).join('');
$$('.st').forEach(s=>s.onclick=e=>{toast(C.stats[s.dataset.i].m);burst(e.clientX,e.clientY,20)});
$('#fr').onclick=e=>{burst(e.clientX,e.clientY,30);toast('Kaka suka foto ini.')};
$('#ab').onclick=()=>md('TENTANG KITA','Kaka sama adek, dua bulan.',['Awalnya kita cuma ngobrol biasa. Lama lama jadi kebiasaan, terus sekarang rasanya ada yang kurang kalo belum chat kamu.','Makasih ya dek udah bikin dua bulan ini enak buat diinget.'],'UDAH BACA');
// ===== slide 3 =====
$$('.bc').forEach(b=>b.onclick=()=>{const l=C.loves[b.dataset.i];md('SOAL KAMU','0'+(+b.dataset.i+1)+'. '+l[0],[l[1]],'OKE ✓')});
// ===== slide 4 =====
$$('.rv').forEach(r=>r.onclick=e=>{const o=r.classList.contains('on');$$('.rv').forEach(v=>v.classList.remove('on'));if(!o){r.classList.add('on');burst(e.clientX,e.clientY,20)}vib(10)});
// ===== slide 5 =====
let nt=0;$$('.rq').forEach(r=>r.onclick=()=>{const q=C.requests[r.dataset.i];md('TITIPAN KECIL','0'+(+r.dataset.i+1)+'. '+q[0],[q[2]],r.classList.contains('ok')?'SIAP, LAGI':'IYA, DEAL ✓',()=>{if(!r.classList.contains('ok')){r.classList.add('ok');nt++;$('#rc').textContent=nt+'/'+C.requests.length;burst(innerWidth/2,innerHeight/2,60);if(nt==C.requests.length){setTimeout(mid,300);toast('Udah kaka catet semua ya dek.')}}})});
// ===== slide 6 =====
$('#ph3').onclick=e=>{burst(e.clientX,e.clientY,50);toast('Yang ini juga aku suka.')};
let qc=0;$('#qt').onclick=e=>{qc++;burst(e.clientX,e.clientY,30);if(qc==3){qc=0;mid();md('SECRET #2','Nemu lagi, pintar!',['Ketemu juga kan.','Kaka kangen adek nih.'])}else toast('Coba lagi.')};
// ===== slide 7 =====
let wc=0;$$('.ch').forEach(h=>h.onclick=e=>{const w=C.wishes[h.dataset.i];if(!h.classList.contains('on')){h.classList.add('on');wc++;if(wc==C.wishes.length){setTimeout(mid,300)}}toast(w[1]);burst(e.clientX,e.clientY,20)});
$('#lm').onclick=()=>{mid();md('ONE LAST THING','Buat adek',C.finalNote.split('\n\n'),'AKU TERIMA ♡',()=>burst(innerWidth/2,innerHeight/2,150))};
// ===== ambient + cursor + tap =====
setInterval(()=>{if(document.hidden)return;const h=document.createElement('span');h.className='fd';h.textContent=rnd(['✦','○','◇']);const d=8+Math.random()*6;h.style.cssText=`left:${Math.random()*100}%;font-size:${12+Math.random()*14}px;animation-duration:${d}s;--dx:${(Math.random()-.5)*100}px`;$('#fx').appendChild(h);setTimeout(()=>h.remove(),d*1000)},1000);
addEventListener('pointerdown',e=>{if(e.target.closest('#ui,#md'))return;const p=document.createElement('span');p.className='pp';p.textContent=rnd(['✦','+','○']);p.style.left=e.clientX+'px';p.style.top=e.clientY+'px';document.body.appendChild(p);setTimeout(()=>p.remove(),900)});
const cur=$('#cur');addEventListener('pointermove',e=>{if(e.pointerType=='mouse'){cur.style.left=e.clientX+'px';cur.style.top=e.clientY+'px';cur.classList.toggle('h',!!e.target.closest('button,.st,.bc,.rv,.rq,.ch,.fr,.ph3,.qt,.cut'))}});
