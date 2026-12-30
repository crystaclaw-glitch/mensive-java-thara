// ✏️ EDIT DI SINI: nama, tanggal, foto, dan semua isi pesan
const ANNIVERSARY_CONFIG={
 partnerName:"Java", myName:"Aku",
 months:2, mensiveDate:"31 Desember 2026",
 photos:{cover:"images/photo-1.png",framed:"images/photo-2.jpg",halfBody:"images/photo-3.jpg"},
 // {pn}=nama pasangan, {my}=namamu, {days}=jumlah hari, {start}=tanggal jadian
 stats:[{n:"02",l:"MONTHS OF US",m:"Sejak {start}, sudah {days} hari aku punya kamu."},{n:"∞",l:"LITTLE MOMENTS",m:"Dihitung satu-satu pun aku bakal nyerah."},{n:"1",l:"FAVORITE PERSON",m:"Cuma satu, dan namanya {pn}."},{n:"+++",l:"MONTHS TO COME",m:"Bulan ketiga sudah antre, siap-siap ya."}],
 aboutLong:["Kita datang dengan isi kepala yang nggak selalu sama. Kadang langsung nyambung cuma dari satu kata, kadang harus pelan-pelan dulu sampai sama-sama paham. Dua bulan ini ngajarin aku kalau dua-duanya nggak apa-apa.","Buat aku, yang penting bukan selalu satu suara, tapi tetap mau saling dengar dan jalan bareng. Sampai hari ini, pilihanku masih di situ, {pn}."],
 loves:[
  ["How you look after me.","Perhatianmu nggak perlu heboh. Satu pertanyaan soal aku sudah makan atau belum, atau kamu yang ternyata masih ingat ceritaku kemarin, sudah cukup bikin aku hangat."],
  ["Your tiny quirks.","Ada kebiasaan kecilmu yang mungkin kamu sendiri nggak sadar. Aku sudah hafal, dan diam-diam suka nungguin."],
  ["How you make me laugh.","Hal biasa bisa jadi lucu kalau kamu yang cerita. Kadang aku ketawa duluan sebelum ceritanya selesai."],
  ["How you stay patient.","Di hari aku lagi rewel dan susah ditebak, kamu masih mau nemenin. Makasih, ya."],
  ["The calm you bring.","Sama kamu, aku nggak usah sok kuat atau sok asik. Jadi diri sendiri saja sudah cukup."],
  ["Your warmth.","Cara kamu sayang itu tulus. Tiap kebagian, rasanya kayak dapat hadiah tanpa harus nunggu ulang tahun."],
  ["Just you being here.","Nggak perlu ngapa-ngapain. Tahu kamu ada saja, hariku sudah lebih enteng."],
  ["The sweet things you don't notice.","Justru hal yang kamu anggap sepele itu yang paling sering bikin aku senyum sendirian."]],
 reasons:[
  ["We Don't Give Up Easily","Cara kita menghadapi masalah bisa beda, tapi kita tetap mau cari titik temunya.","Pernah nggak sepaham itu wajar. Yang aku suka, habis itu kita masih mau ngobrol lagi dan coba lagi."],
  ["We Leave Room to Breathe","Ada tempat buat senangnya, juga buat bedanya dan kurangnya masing-masing.","Punya waktu sendiri bukan berarti jauh. Kita punya dunia masing-masing, lalu balik lagi buat cerita."],
  ["The Small Stuff Counts","Sapaan pagi, obrolan receh, dan kebiasaan harian ternyata berarti banget.","Satu chat singkat di tengah hari sibuk bisa bikin aku semangat sampai malam."],
  ["We're Growing Together","Aku nggak cuma mau bertahan, aku mau kita sama-sama jadi lebih baik.","Pelan-pelan aku belajar jadi orang yang lebih enak buat kamu jadikan tempat pulang."],
  ["I Still Want You Around","Sudah dua bulan, dan aku masih penasaran sama cerita kamu berikutnya.","Jawabanku belum berubah. Ceritain lagi harimu, aku mau ada di dalamnya."]],
 requests:[
  ["Clingy Shouldn't Have a Schedule.","Manjanya jangan cuma pas mau tidur.","Aku gemas banget kalau malam kamu mulai nempel dan cari perhatian. Tapi boleh dong, versi itu muncul juga pas pagi, siang, atau jam random? Stok manjanya jangan disimpan buat malam saja."],
  ["Surprise Me with Affection.","Sayangnya boleh dadakan.","Tiba-tiba bilang kangen, tiba-tiba gandeng, tiba-tiba kirim foto langit karena ingat aku. Yang begitu boleh banget diperbanyak."],
  ["Spill Your Whole Day.","Cerita apa saja, aku dengerin.","Mau soal yang seru, yang nyebelin, atau cuma menu makan siang, ceritain saja. Dari situ aku makin kenal kamu."],
  ["Let's Go on Tiny Dates.","Nggak harus mewah.","Beli es di pinggir jalan, muter-muter sore, atau nonton sambil rebutan camilan. Asal sama kamu, itu sudah kencan."],
  ["Stay Sweet on Boring Days.","Nggak perlu nunggu tanggal spesial.","Manisnya jangan cuma tiap tanggal mensive. Hari Rabu yang datar juga butuh disayang."]],
 wishes:[["Sillier laughs.","Semoga kita selalu punya bahan buat ketawa bareng."],["New places.","Semoga makin banyak tempat yang punya cerita kita."],["Softer hearts.","Semoga kita tetap lembut, bahkan pas lagi capek."],["Better listening.","Semoga kita makin jago saling ngerti."],["Extra hugs.","Semoga jatah peluk nggak pernah dipotong."],["Fuller galleries.","Semoga galeri kita penuh sama momen berdua."],["Many more months.","Semoga {pn} dan aku masih terus bareng, lama sekali."]],
 finalNote:"{pn}, kalau kamu sudah sampai di sini, berarti semua halaman kecil buatanku sudah kamu buka. Makasih buat dua bulan ini, buat ketawanya, sabarnya, dan hal-hal kecil yang mungkin kamu kira nggak aku perhatikan.\n\nAku nggak bisa janji semuanya bakal mulus. Tapi aku mau terus usaha, terus dengerin kamu, dan terus pilih kamu.\n\nHappy 2nd mensive, sayangnya aku. Aku masih semangat banget buat bulan-bulan berikutnya.\n\n— {my}"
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
<div class="hr r" style="--i:1"><div class="stp"></div><h1 style="font-size:clamp(34px,11vw,52px)">TWO<br>MONTHS.<br>STILL US.</h1><img class="cut" id="cut" src="${C.photos.cover}" width="529" height="640" alt=""></div>
<p class="hi r" style="--i:2">Hey, my favorite human.</p>
<p class="lead r" style="--i:3">Dua bulan mungkin kedengarannya masih sebentar. Tapi buat aku, isinya sudah banyak: obrolan yang kebablasan sampai malam, ketawa nggak jelas, dan hal-hal kecil yang bikin aku makin kenal kamu. Habis semua itu, orang yang aku mau tetap sama, yaitu kamu.</p>
<button class="btn r" id="go" style="--i:4">BUKA CERITA KITA ♡</button>`);
H.push(`<span class="kk r" style="--i:0">A PEEK AT US</span><h2 class="r" style="--i:1">TWO MONTHS, A POCKETFUL OF MEMORIES.</h2>
<div class="row r" style="--i:2"><div class="fr" id="fr"><img src="${C.photos.framed}" alt=""></div><div class="sts" id="sts"></div></div>
<p class="sub r" style="--i:3">${T(C.aboutLong[0])}</p><button class="btn r" id="ab" style="--i:4">LANJUT BACA +</button>`);
H.push(`<span class="kk r" style="--i:0">WHY YOU'RE SO LOVABLE</span><h2 class="r" style="--i:1">LITTLE THINGS I ADORE IN YOU.</h2>
<div class="bento r" style="--i:2" id="bn">${C.loves.map((l,i)=>`<button class="bc c${i%3}" data-i="${i}"><small>0${i+1}</small><b>${l[0]}</b></button>`).join('')}</div>`);
H.push(`<span class="kk r" style="--i:0">WHAT KEEPS US GOING</span><h2 class="r" style="--i:1">WHY IT'S STILL US.</h2>
<div class="rvs r" style="--i:2" id="rvs">${C.reasons.map((v,i)=>`<div class="rv" data-i="${i}"><div class="s">★★★★★</div><h4>0${i+1} — ${v[0]}</h4><p>${v[1]}</p><p class="lg">${v[2]}</p></div>`).join('')}</div>`);
H.push(`<span class="kk r" style="--i:0">A TINY WISHLIST</span><h2 class="r" style="--i:1">CAN I ASK FOR SOMETHING?</h2><p class="sub r" style="--i:2"><i>Bukan protes kok, cuma maunya orang yang lagi sayang-sayangnya.</i> <b id="rc">0/${C.requests.length}</b></p>
<div class="rvs r" style="--i:3" id="rqs">${C.requests.map((v,i)=>`<div class="rq" data-i="${i}"><b>0${i+1}</b><div>${v[0]}<small>${v[1]}</small></div></div>`).join('')}</div>`);
H.push(`<span class="kk r" style="--i:0">STILL MY FAVORITE</span><h2 class="r" style="--i:1">TWO MONTHS IN, STILL CRUSHING ON YOU.</h2>
<div class="fav r" style="--i:2"><div class="ph3" id="ph3"><img src="${C.photos.halfBody}" alt=""></div><p class="sub" style="font-size:12.5px;line-height:1.55">Makasih sudah hadir dan bikin dua bulan ini terasa spesial. Makasih buat waktumu, usahamu, dan karena kamu tetap jadi diri sendiri di depanku. Kita masih sama-sama belajar, dan aku senang belajarnya bareng kamu.</p></div>
<div class="qt r" id="qt" style="--i:3">Aku nggak cuma mau bulan depan sama kamu. Aku mau semua hari biasa di antaranya juga.</div>`);
H.push(`<span class="kk r" style="--i:0">WHAT COMES NEXT</span><h2 class="r" style="--i:1">HERE'S TO MONTH THREE AND BEYOND.</h2>
<p class="sub r" style="--i:2;font-size:12.5px">Aku belum tahu bulan-bulan nanti bakal seperti apa. Pasti ada hal baru, ada yang berubah, mungkin ada juga yang bikin capek. Kalau boleh minta satu hal, aku mau kita tetap saling cari dan saling pulang, termasuk di hari yang lagi nggak gampang.</p>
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
let lg=0;$('#logo').onclick=()=>{lg++;if(lg<5)toast((5-lg)+' ketukan lagi, ada apa ya...');else{lg=0;mid();md('SECRET #1','Ketahuan, kamu kepo!',['Halo {pn}. Logo ini kamu ketuk lima kali, niat banget. Aku suka.','Bonus bisikan: aku sayang kamu, sekarang dan nanti.'])}};
let cb=0;$('#cut').onclick=e=>{const el=$('#cut');el.classList.remove('bn');void el.offsetWidth;el.classList.add('bn');setTimeout(()=>el.classList.remove('bn'),650);cb++;burst(e.clientX,e.clientY,40);toast(['Ih, dicolek 🙈','Lucu banget sih kamu.','{pn} hari ini manisnya kelewatan.'][cb%3])};
// ===== slide 2 =====
$('#sts').innerHTML=C.stats.map((s,i)=>`<div class="st" data-i="${i}"><b>${s.n}</b><small>${s.l}</small></div>`).join('');
$$('.st').forEach(s=>s.onclick=e=>{toast(C.stats[s.dataset.i].m);burst(e.clientX,e.clientY,20)});
$('#fr').onclick=e=>{burst(e.clientX,e.clientY,30);toast('Foto ini pantas banget dikasih bingkai emas.')};
$('#ab').onclick=()=>md('A PEEK AT US','Dua bulan, banyak cerita.',C.aboutLong,'UDAH BACA');
// ===== slide 3 =====
$$('.bc').forEach(b=>b.onclick=()=>{const l=C.loves[b.dataset.i];md('ADORE LIST','0'+(+b.dataset.i+1)+'. '+l[0],[l[1]],'HEHE, MAKASIH ✓')});
// ===== slide 4 =====
$$('.rv').forEach(r=>r.onclick=e=>{const o=r.classList.contains('on');$$('.rv').forEach(v=>v.classList.remove('on'));if(!o){r.classList.add('on');burst(e.clientX,e.clientY,20)}vib(10)});
// ===== slide 5 =====
let nt=0;$$('.rq').forEach(r=>r.onclick=()=>{const q=C.requests[r.dataset.i];md('TINY WISHLIST','0'+(+r.dataset.i+1)+'. '+q[0],[q[2]],r.classList.contains('ok')?'SIAP, LAGI':'IYA, DEAL ✓',()=>{if(!r.classList.contains('ok')){r.classList.add('ok');nt++;$('#rc').textContent=nt+'/'+C.requests.length;burst(innerWidth/2,innerHeight/2,60);if(nt==C.requests.length){setTimeout(mid,300);toast('Semua sudah kamu setujui. Aku tagih, lho 🤭')}}})});
// ===== slide 6 =====
$('#ph3').onclick=e=>{burst(e.clientX,e.clientY,50);toast('Yang ini sering aku lihatin diam-diam.')};
let qc=0;$('#qt').onclick=e=>{qc++;burst(e.clientX,e.clientY,30);if(qc==3){qc=0;mid();md('SECRET #2','Nemu lagi, pintar!',['Tiga kali ketuk. Teliti juga kamu.','Ingat ya, hari paling biasa pun jadi seru kalau ada kamu.'])}else toast('Coba ketuk lagi, masih ada sesuatu.')};
// ===== slide 7 =====
let wc=0;$$('.ch').forEach(h=>h.onclick=e=>{const w=C.wishes[h.dataset.i];if(!h.classList.contains('on')){h.classList.add('on');wc++;if(wc==C.wishes.length){setTimeout(mid,300)}}toast(w[1]);burst(e.clientX,e.clientY,20)});
$('#lm').onclick=()=>{mid();md('ONE LAST THING','Buat kamu, {pn}',C.finalNote.split('\n\n'),'AKU TERIMA ♡',()=>burst(innerWidth/2,innerHeight/2,150))};
// ===== ambient + cursor + tap =====
setInterval(()=>{if(document.hidden)return;const h=document.createElement('span');h.className='fd';h.textContent=rnd(['✦','○','◇']);const d=8+Math.random()*6;h.style.cssText=`left:${Math.random()*100}%;font-size:${12+Math.random()*14}px;animation-duration:${d}s;--dx:${(Math.random()-.5)*100}px`;$('#fx').appendChild(h);setTimeout(()=>h.remove(),d*1000)},1000);
addEventListener('pointerdown',e=>{if(e.target.closest('#ui,#md'))return;const p=document.createElement('span');p.className='pp';p.textContent=rnd(['✦','+','○']);p.style.left=e.clientX+'px';p.style.top=e.clientY+'px';document.body.appendChild(p);setTimeout(()=>p.remove(),900)});
const cur=$('#cur');addEventListener('pointermove',e=>{if(e.pointerType=='mouse'){cur.style.left=e.clientX+'px';cur.style.top=e.clientY+'px';cur.classList.toggle('h',!!e.target.closest('button,.st,.bc,.rv,.rq,.ch,.fr,.ph3,.qt,.cut'))}});
