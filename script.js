// ── DATA ──
const MOVIES=[
  {id:1,title:"Avengers: Doomsday",genre:"Action / Superhero",rating:9.4,dur:"2h 45m",badge:"HOT",
   director:"Anthony & Joe Russo",
   cast:"Robert Downey Jr., Chris Evans, Pedro Pascal, Benedict Cumberbatch",
   desc:"ดูมสเดย์ — จุดเปลี่ยนครั้งใหญ่ของ MCU เมื่อดร.ดูมผู้ทรงพลังประกาศสงครามกับเหล่า Avengers บทสรุปที่จะเขย่าทุกสิ่งที่แฟนมาร์เวลเคยรู้จัก",
   poster:"https://upload.wikimedia.org/wikipedia/en/e/ee/Avengers_Doomsday_poster.jpg",
   hero:"https://cdn.marvel.com/content/2x/avengersdoomsday_lob_mas_mob_02.jpg",
   prices:{std:240,vip:420}},
  {id:2,title:"Dune: Part Three",genre:"Sci-Fi / Epic",rating:9.2,dur:"2h 50m",badge:"HOT",
   director:"Denis Villeneuve",
   cast:"Timothée Chalamet, Zendaya, Austin Butler, Florence Pugh",
   desc:"บทสรุปมหากาพย์แห่ง Arrakis — Paul Atreides เดินหน้าสู่โชคชะตาสุดท้ายในฐานะ Kwisatz Haderach ขณะที่จักรวรรดิและ Bene Gesserit ยกทัพมาบดขยี้",
   poster:"https://posterspy.com/wp-content/uploads/2025/08/dune3_deviant_diamonddead3-480x723.png",
   hero:"https://www.dunemovie.com/assets/images/custom_ticketing_banner.jpg",
   prices:{std:230,vip:400}},
  {id:3,title:"Star Wars: The Mandalorian & Grogu",genre:"Sci-Fi / Adventure",rating:8.9,dur:"2h 20m",badge:"NEW",
   director:"Jon Favreau",
   cast:"Pedro Pascal, Grogu, Sigourney Weaver, Ethan Hawke",
   desc:"มันดาโลเรียนและโกรกูกลับมาบนจอใหญ่ครั้งแรก! การผจญภัยครั้งใหม่พาทั้งคู่เผชิญภัยคุกคามที่ยิ่งใหญ่ที่สุดในกาแล็กซี",
   poster:"https://www.jedinews.com/wp-content/uploads/2025/09/The-Mandalorian-And-Grogu-Japan-Full-Sept25.jpg",
   hero:"https://i0.wp.com/thefutureoftheforce.com/wp-content/uploads/2025/09/The-Mandalorian-and-Grogu-Header-FUTURE-OF-THE-FORCE.jpg?fit=1024%2C576&ssl=1",
   prices:{std:220,vip:390}},
  {id:4,title:"Toy Story 5",genre:"Animation / Family",rating:8.7,dur:"1h 50m",badge:"NEW",
   director:"Andrew Stanton",
   cast:"Tom Hanks, Tim Allen, Annie Potts, Tony Hale",
   cast:"Tom Hanks, Tim Allen, Annie Potts",
   desc:"วูดดี้และบัซกลับมาพร้อมการผจญภัยครั้งใหม่ในโลกที่ของเล่นต้องเผชิญกับยุคแห่ง AI และเทคโนโลยีที่เปลี่ยนแปลงทุกอย่าง",
   poster:"https://lumiere-a.akamaihd.net/v1/images/target_payoff_poster_united_kingdom_d19f38c5.jpeg?region=0,0,770,1100",
   hero:"https://www.laughingplace.com/uploads/media/2025/10/15/a-new-sheriff-in-town-first-glimpse-at-woody-and-buzz-lightyear-in-toy-story-5.jpg",
   prices:{std:200,vip:360}},
  {id:5,title:"The Odyssey",genre:"Epic / Adventure",rating:9.0,dur:"3h 00m",badge:"HOT",
   director:"Christopher Nolan",
   cast:"Matt Damon, Tom Holland, Zendaya, Anne Hathaway",
   desc:"คริสโตเฟอร์ โนแลนพาคุณสู่มหากาพย์กรีกโบราณ — การเดินทางอันยาวนานของโอดีสซีอุสผ่านสัตว์ประหลาด เทพเจ้า และคลื่นแห่งชะตากรรม",
   poster:"https://m.media-amazon.com/images/M/MV5BN2MyYjk2MWMtODMyZS00MDUyLWE0OGQtOTQ3MGY0MDE0ZjVmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
   hero:"https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=1600&q=85",
   prices:{std:250,vip:440}},
  {id:6,title:"Supergirl: Woman of Tomorrow",genre:"Action / Superhero",rating:8.5,dur:"2h 15m",badge:"NEW",
   director:"Craig Gillespie",
   cast:"Milly Alcock, Eva Green, Jason Momoa",
   desc:"ซูเปอร์เกิร์ลคนใหม่แห่ง DCU — Kara Zor-El ผู้เติบโตบน Krypton จนโลกล่มสลาย ออกเดินทางสู่ห้วงจักรวาลเพื่อพิสูจน์ตัวเองในฐานะฮีโร่ที่แท้จริง",
   poster:"https://m.media-amazon.com/images/I/81WCblz7GnL._AC_UF1000,1000_QL80_.jpg",
   hero:"https://images.unsplash.com/photo-1531259683007-016a7b628fc3?w=1600&q=85",
   prices:{std:220,vip:380}}
];

const CINEMAS=[
  {name:"LUMA Siam Paragon",addr:"Siam Paragon ชั้น G เขตปทุมวัน กรุงเทพฯ",facs:["IMAX","Dolby Atmos","VIP"],dist:"0.3 km"},
  {name:"LUMA CentralWorld",addr:"CentralWorld โซน A ราชประสงค์ กรุงเทพฯ",facs:["4DX","Dolby Atmos","VIP"],dist:"0.9 km"},
  {name:"LUMA Mega Bangna",addr:"Mega Bangna ชั้น 2 บางนา กรุงเทพฯ",facs:["IMAX","VIP","ScreenX"],dist:"14.2 km"},
  {name:"LUMA The Mall Ngamwongwan",addr:"The Mall งามวงศ์วาน ชั้น 3 นนทบุรี",facs:["Dolby Atmos","VIP"],dist:"8.7 km"},
  {name:"LUMA Future Park",addr:"Future Park รังสิต ชั้น 4 ปทุมธานี",facs:["IMAX","4DX","VIP"],dist:"22.1 km"},
  {name:"LUMA Terminal 21",addr:"Terminal 21 ชั้น 6 อโศก กรุงเทพฯ",facs:["Dolby Atmos","Standard"],dist:"3.4 km"}
];

const TIMES=["10:00","12:30","14:50","17:20","19:45","22:10"];
const HALLS={"10:00":"Hall 1 – Standard","12:30":"Hall 2 – VIP","14:50":"Hall 3 – Standard","17:20":"Hall 2 – VIP","19:45":"Hall 4 – IMAX","22:10":"Hall 1 – Standard"};
const SOLD_TIMES=["12:30","19:45"];
const TAKEN=["A1","A2","A3","A12","A13","B4","B5","B6","B7","C1","C2","C10","C11","D3","D4","D12","D13","E2","E3","E9","E10","F1","F6","F7","F13","G3","G4","G8","G9","H2","H5","H6","H11","I1","I7","I8","I14","J3","J9","J10"];

// ── STATE ──
let heroIdx=0, heroTimer=null, progTimer=null, progStart=null;
let selMovie=null, selDateIdx=0, selTime=null, selSeats=[];

// ── HERO ──
function buildHero(){
  const sc=document.getElementById('slides-container');
  const th=document.getElementById('hero-thumbs');
  MOVIES.slice(0,4).forEach((m,i)=>{
    const s=document.createElement('div');
    s.className='slide'+(i===0?' on':'');
    s.innerHTML=`<div class="slide-bg" style="background-image:url('${m.hero}')"></div>
    <div class="slide-content">
      <div class="now-badge"><span class="blink"></span>${m.badge||'Now Playing'}</div>
      <h1 class="slide-title">${m.title}</h1>
      <div class="slide-meta">
        <span class="rating-star">★ ${m.rating}</span>
        ${m.genre.split('/').map(g=>`<span class="gtag">${g.trim()}</span>`).join('')}
        <span class="gtag">${m.dur}</span>
      </div>
      <div style="font-size:12px;color:var(--tx3);margin-bottom:4px">🎬 กำกับโดย: <span style="color:var(--tx2);font-weight:500">${m.director||'—'}</span></div>
      ${m.cast?`<div style="font-size:12px;color:var(--tx3);margin-bottom:12px">🌟 นำแสดง: <span style="color:var(--tx2);font-weight:400">${m.cast}</span></div>`:''}
      <p class="slide-desc">${m.desc}</p>
      <div class="slide-btns">
        <button class="btn-book-hero" onclick="openModal(${m.id})">🎟 จองตั๋วเลย</button>
        <button class="btn-trailer">▶ ดูตัวอย่าง</button>
      </div>
    </div>`;
    sc.appendChild(s);

    const t=document.createElement('div');
    t.className='hthumb'+(i===0?' on':'');
    t.style.backgroundImage=`url('${m.poster}')`;
    t.onclick=()=>{clearTimers();goHero(i);startHeroTimer();};
    th.appendChild(t);
  });

  document.getElementById('prev-btn').onclick=()=>{clearTimers();goHero(heroIdx-1);startHeroTimer();};
  document.getElementById('next-btn').onclick=()=>{clearTimers();goHero(heroIdx+1);startHeroTimer();};
}

function goHero(i){
  const slides=document.querySelectorAll('.slide');
  const thumbs=document.querySelectorAll('.hthumb');
  heroIdx=(i+slides.length)%slides.length;
  slides.forEach(s=>s.classList.remove('on'));
  thumbs.forEach(t=>t.classList.remove('on'));
  slides[heroIdx].classList.add('on');
  thumbs[heroIdx].classList.add('on');
}

const HERO_DUR=5000;
function startHeroTimer(){
  progStart=Date.now();
  heroTimer=setInterval(()=>{goHero(heroIdx+1);progStart=Date.now();},HERO_DUR);
  progTimer=setInterval(()=>{
    const p=Math.min(((Date.now()-progStart)/HERO_DUR)*100,100);
    document.getElementById('prog-bar').style.width=p+'%';
  },50);
}
function clearTimers(){clearInterval(heroTimer);clearInterval(progTimer);}

// ── MOVIES ──
function renderMovies(f='all'){
  const data=f==='all'?MOVIES:f==='now'?MOVIES.filter(m=>m.badge!=='SOON'):
    f==='soon'?MOVIES.filter(m=>m.badge==='SOON'):
    f==='hot'?MOVIES.filter(m=>m.badge==='HOT'):
    MOVIES.filter(m=>m.genre.toLowerCase().includes(f));
  document.getElementById('movies-grid').innerHTML=data.map(m=>`
    <div class="mcard" onclick="openModal(${m.id})">
      <div class="mposter" style="background-image:url('${m.poster}')">
        ${m.badge?`<span class="mbadge mb-${m.badge.toLowerCase()}">${m.badge}</span>`:''}
        <div class="mposter-overlay"><div class="play-circle">▶</div></div>
      </div>
      <div class="minfo">
        <div class="mtitle">${m.title}</div>
        <div class="mmeta"><span class="mgenre">${m.genre.split('/')[0].trim()}</span><span class="mrating">★ ${m.rating}</span></div>
        <div class="mdur">⏱ ${m.dur}</div>
        ${m.director?`<div style="font-size:11px;color:var(--tx3);margin-bottom:8px">🎬 ${m.director}</div>`:''}
        <button class="btn-bk" onclick="event.stopPropagation();openModal(${m.id})">${m.badge==='SOON'?'จองล่วงหน้า':'จองตั๋ว →'}</button>
      </div>
    </div>`).join('');
}

// ── CINEMAS ──
function renderCinemas(){
  document.getElementById('cinema-list').innerHTML=CINEMAS.map(c=>`
    <div class="ccard">
      <div class="cname">🎬 ${c.name}</div>
      <div class="caddr">${c.addr}</div>
      <div class="cfacs">${c.facs.map(f=>`<span class="cfac">${f}</span>`).join('')}</div>
      <div class="cdist">📍 ${c.dist}</div>
    </div>`).join('');
}

// ── DATES ──
function buildDates(){
  const con=document.getElementById('date-row');
  const days=['อา','จ','อ','พ','พฤ','ศ','ส'];
  const now=new Date();
  for(let i=0;i<7;i++){
    const d=new Date(now);d.setDate(now.getDate()+i);
    const b=document.createElement('button');
    b.className='dbtn'+(i===0?' on':'');
    b.dataset.i=i;
    b.innerHTML=`<span class="dy">${i===0?'วันนี้':days[d.getDay()]}</span><span class="dn">${d.getDate()}</span>`;
    b.onclick=function(){
      document.querySelectorAll('.dbtn').forEach(x=>x.classList.remove('on'));
      this.classList.add('on');
      selDateIdx=+this.dataset.i;
      selTime=null;selSeats=[];
      document.querySelectorAll('.tbtn').forEach(x=>x.classList.remove('on'));
      renderSeats();updateSum();updateSteps();
    };
    con.appendChild(b);
  }
}

// ── MODAL ──
function openModal(id){
  selMovie=MOVIES.find(m=>m.id===id);
  if(!selMovie)return;
  selSeats=[];selTime=null;
  document.getElementById('m-title').textContent=selMovie.title;
  document.getElementById('m-sub').textContent=`${selMovie.genre} · ${selMovie.dur}${selMovie.director?' · กำกับโดย '+selMovie.director:''}`;

  // Times
  document.getElementById('time-row').innerHTML=TIMES.map(t=>{
    const sold=SOLD_TIMES.includes(t);
    return `<button class="tbtn${sold?' sold':''}" data-t="${t}" onclick="selTimeFunc('${t}')">${t}<span class="hall">${HALLS[t]}</span></button>`;
  }).join('');

  renderSeats();updateSum();updateSteps();
  document.getElementById('modal-bg').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeModal(){
  document.getElementById('modal-bg').classList.remove('open');
  document.body.style.overflow='';
}
function selTimeFunc(t){
  selTime=t;selSeats=[];
  document.querySelectorAll('.tbtn').forEach(b=>b.classList.remove('on'));
  document.querySelector(`.tbtn[data-t="${t}"]`)?.classList.add('on');
  renderSeats();updateSum();updateSteps();
}

// ── SEAT MAP (SVG chair icons) ──
const ROWS=['A','B','C','D','E','F','G','H','I','J'];
const VIP_ROWS=['E','F','G'];

function chairSvg(id,isVip,taken,selected){
  let symbol;
  if(taken){
    symbol=isVip?'#chair-vip-taken':'#chair-taken';
  } else if(selected){
    symbol=isVip?'#chair-vip-mine':'#chair-mine';
  } else {
    symbol=isVip?'#chair-vip':'#chair-empty';
  }
  const cls=['seat',isVip?'vip':'',taken?'taken':'',selected?'mine':''].filter(Boolean).join(' ');
  const tip=`${id}${isVip?' (VIP)':''}${taken?' — จองแล้ว':selected?' — เลือกแล้ว':''}`;
  const onclick=taken?'':` onclick="toggleSeat('${id}','${isVip?'vip':'std'}')"`; 
  return `<div class="${cls}" title="${tip}"${onclick}>
    <svg viewBox="0 0 30 28"><use href="${symbol}"/></svg>
  </div>`;
}

function renderSeats(){
  const map=document.getElementById('seat-map');
  let html='';
  ROWS.forEach((row,ri)=>{
    const isVip=VIP_ROWS.includes(row);
    if(isVip && ri===ROWS.indexOf('E'))
      html+=`<div class="zone-label" style="margin-bottom:4px"><span class="zone-dot" style="background:#7c3aed"></span>โซน VIP (฿${selMovie?.prices.vip||380})</div>`;
    if(!isVip && ri===0)
      html+=`<div class="zone-label"><span class="zone-dot" style="background:rgba(255,255,255,0.15)"></span>โซน Standard (฿${selMovie?.prices.std||200})</div>`;
    if(!isVip && row==='H')
      html+=`<div class="zone-label"><span class="zone-dot" style="background:rgba(255,255,255,0.15)"></span>โซน Standard</div>`;
    html+=`<div class="seat-row-wrap"><span class="row-id">${row}</span>`;
    for(let i=1;i<=14;i++){
      if(i===4)html+=`<div class="aisle"></div>`;
      if(i===12)html+=`<div class="aisle"></div>`;
      const sid=`${row}${i}`;
      html+=chairSvg(sid,isVip,TAKEN.includes(sid),selSeats.includes(sid));
    }
    html+=`</div>`;
  });
  map.innerHTML=html;
}

function toggleSeat(id,type){
  if(selSeats.includes(id)){
    selSeats=selSeats.filter(s=>s!==id);
  } else {
    if(selSeats.length>=10){showToast('เลือกได้สูงสุด 10 ที่นั่ง');return;}
    selSeats.push(id);
  }
  renderSeats();updateSum();updateSteps();
}

// ── SUMMARY ──
function updateSum(){
  if(!selMovie)return;
  const vip=selSeats.filter(s=>VIP_ROWS.includes(s[0])).length;
  const std=selSeats.length-vip;
  const total=std*selMovie.prices.std+vip*selMovie.prices.vip;
  const now=new Date();now.setDate(now.getDate()+selDateIdx);
  const dstr=now.toLocaleDateString('th-TH',{day:'numeric',month:'short',year:'numeric'});
  document.getElementById('s-movie').textContent=selMovie.title;
  document.getElementById('s-date').textContent=selDateIdx===0?'วันนี้':dstr;
  document.getElementById('s-time').textContent=selTime||'—';
  document.getElementById('s-seats').textContent=selSeats.length?selSeats.join(', '):'—';
  document.getElementById('s-total').textContent=`฿${total.toLocaleString()}`;
  document.getElementById('conf-btn').disabled=!selSeats.length||!selTime;
}

function updateSteps(){
  const s1=document.getElementById('st1');
  const s2=document.getElementById('st2');
  const s3=document.getElementById('st3');
  [s1,s2,s3].forEach(s=>s.classList.remove('active','done'));
  if(!selTime){s1.classList.add('active');}
  else if(!selSeats.length){s1.classList.add('done');s2.classList.add('active');}
  else{s1.classList.add('done');s2.classList.add('done');s3.classList.add('active');}
}

// ── CONFIRM ──
function doConfirm(){
  if(!selSeats.length||!selTime)return;
  closeModal();
  const vip=selSeats.filter(s=>VIP_ROWS.includes(s[0])).length;
  const std=selSeats.length-vip;
  const total=std*selMovie.prices.std+vip*selMovie.prices.vip;
  const now=new Date();now.setDate(now.getDate()+selDateIdx);
  const dstr=now.toLocaleDateString('th-TH',{day:'numeric',month:'long',year:'numeric'});
  const bid='LM'+Math.random().toString(36).substr(2,8).toUpperCase();
  document.getElementById('tk-movie').textContent=selMovie.title;
  document.getElementById('tk-dt').textContent=`${dstr} · ${selTime}`;
  document.getElementById('tk-seats').textContent=selSeats.join(', ');
  document.getElementById('tk-total').textContent=`฿${total.toLocaleString()}`;
  document.getElementById('tk-id').textContent=`#${bid}`;
  document.getElementById('tk-bc').textContent=bid.split('').join(' ');
  document.getElementById('suc-bg').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeSuc(){
  document.getElementById('suc-bg').classList.remove('open');
  document.body.style.overflow='';
}

// ── SEARCH ──
document.getElementById('srch').addEventListener('input',function(){
  const q=this.value.toLowerCase().trim();
  if(!q){renderMovies();return;}
  const r=MOVIES.filter(m=>m.title.toLowerCase().includes(q)||m.genre.toLowerCase().includes(q));
  document.getElementById('movies-grid').innerHTML=r.length?r.map(m=>`
    <div class="mcard" onclick="openModal(${m.id})">
      <div class="mposter" style="background-image:url('${m.poster}')">
        ${m.badge?`<span class="mbadge mb-${m.badge.toLowerCase()}">${m.badge}</span>`:''}
        <div class="mposter-overlay"><div class="play-circle">▶</div></div>
      </div>
      <div class="minfo">
        <div class="mtitle">${m.title}</div>
        <div class="mmeta"><span class="mgenre">${m.genre.split('/')[0].trim()}</span><span class="mrating">★ ${m.rating}</span></div>
        <div class="mdur">⏱ ${m.dur}</div>
        ${m.director?`<div style="font-size:11px;color:var(--tx3);margin-bottom:8px">🎬 ${m.director}</div>`:''}
        <button class="btn-bk" onclick="event.stopPropagation();openModal(${m.id})">จองตั๋ว →</button>
      </div>
    </div>`).join('')
    :`<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--tx3)">ไม่พบภาพยนตร์ที่ค้นหา</div>`;
});

// filter tabs
document.querySelectorAll('.ftab').forEach(btn=>{
  btn.onclick=function(){
    document.querySelectorAll('.ftab').forEach(b=>b.classList.remove('on'));
    this.classList.add('on');
    renderMovies(this.dataset.f);
  };
});

// close on backdrop
document.getElementById('modal-bg').addEventListener('click',function(e){if(e.target===this)closeModal();});
document.getElementById('suc-bg').addEventListener('click',function(e){if(e.target===this)closeSuc();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();closeSuc();}});

// toast
function showToast(msg){
  const t=document.createElement('div');
  t.style.cssText='position:fixed;bottom:28px;left:50%;transform:translateX(-50%);background:var(--card3);border:1px solid var(--border2);color:var(--tx);padding:11px 22px;border-radius:22px;z-index:9999;font-size:13px;font-family:var(--ff);box-shadow:var(--shadow)';
  t.textContent=msg;document.body.appendChild(t);setTimeout(()=>t.remove(),2500);
}

// ── INIT ──
buildHero();
renderMovies();
renderCinemas();
buildDates();
startHeroTimer();

// ── AUTH & ACCOUNT SYSTEM ──
let currentUser = JSON.parse(localStorage.getItem('luma_user') || 'null');

// Set logo in auth modal
document.addEventListener('DOMContentLoaded', () => {
  const navLogo = document.querySelector('.logo-img');
  if(navLogo) document.getElementById('auth-logo-img').src = navLogo.src;
});

function updateNavAuth(){
  const loggedIn = !!currentUser;
  document.getElementById('nav-login-btn').style.display = loggedIn ? 'none' : '';
  document.getElementById('nav-register-btn').style.display = loggedIn ? 'none' : '';
  document.getElementById('nav-user-widget').style.display = loggedIn ? '' : 'none';
  if(loggedIn){
    const initials = (currentUser.fname[0]+(currentUser.lname[0]||'')).toUpperCase();
    document.getElementById('nav-avatar').textContent = initials;
    document.getElementById('nav-username').textContent = currentUser.fname;
    document.getElementById('dd-name').textContent = currentUser.fname+' '+currentUser.lname;
    document.getElementById('dd-email').textContent = currentUser.email;
  }
}

function openAuth(tab='login'){
  switchAuthTab(tab);
  document.getElementById('auth-bg').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeAuth(){
  document.getElementById('auth-bg').classList.remove('open');
  document.body.style.overflow='';
}
function switchAuthTab(tab){
  document.getElementById('form-login').style.display = tab==='login'?'':'none';
  document.getElementById('form-register').style.display = tab==='register'?'':'none';
  document.getElementById('tab-login').classList.toggle('on', tab==='login');
  document.getElementById('tab-register').classList.toggle('on', tab==='register');
}

function doLogin(){
  const email = document.getElementById('login-email').value.trim();
  const pass  = document.getElementById('login-pass').value;
  if(!email||!pass){showToast('กรุณากรอกอีเมลและรหัสผ่าน');return;}
  // Check saved users
  const users = JSON.parse(localStorage.getItem('luma_users')||'[]');
  const user = users.find(u=>u.email===email && u.password===pass);
  if(!user){showToast('อีเมลหรือรหัสผ่านไม่ถูกต้อง');return;}
  currentUser = user;
  localStorage.setItem('luma_user', JSON.stringify(user));
  updateNavAuth();
  closeAuth();
  showToast('ยินดีต้อนรับกลับมา '+user.fname+' 👋');
}

function doRegister(){
  const fname  = document.getElementById('reg-fname').value.trim();
  const lname  = document.getElementById('reg-lname').value.trim();
  const email  = document.getElementById('reg-email').value.trim();
  const phone  = document.getElementById('reg-phone').value.trim();
  const pass   = document.getElementById('reg-pass').value;
  const pass2  = document.getElementById('reg-pass2').value;
  if(!fname||!lname||!email||!pass){showToast('กรุณากรอกข้อมูลให้ครบถ้วน');return;}
  if(pass.length < 8){showToast('รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร');return;}
  if(pass !== pass2){showToast('รหัสผ่านไม่ตรงกัน');return;}
  const users = JSON.parse(localStorage.getItem('luma_users')||'[]');
  if(users.find(u=>u.email===email)){showToast('อีเมลนี้ถูกใช้งานแล้ว');return;}
  const newUser = {fname,lname,email,phone,password:pass,points:500,joined:new Date().toLocaleDateString('th-TH')};
  users.push(newUser);
  localStorage.setItem('luma_users', JSON.stringify(users));
  currentUser = newUser;
  localStorage.setItem('luma_user', JSON.stringify(newUser));
  updateNavAuth();
  closeAuth();
  showToast('สมัครสมาชิกสำเร็จ! ยินดีต้อนรับ '+fname+' 🎉');
}

function doLogout(){
  currentUser = null;
  localStorage.removeItem('luma_user');
  updateNavAuth();
  closeUserDropdown();
  showToast('ออกจากระบบแล้ว');
}

function toggleUserDropdown(){
  document.getElementById('user-dropdown').classList.toggle('open');
}
function closeUserDropdown(){
  document.getElementById('user-dropdown').classList.remove('open');
}
document.addEventListener('click', e=>{
  const widget = document.getElementById('nav-user-widget');
  if(widget && !widget.contains(e.target)) closeUserDropdown();
});

// ── ACCOUNT MODAL ──
function openAccount(tab='profile'){
  if(!currentUser){openAuth('login');return;}
  // populate fields
  document.getElementById('acc-avatar-big').textContent = (currentUser.fname[0]+(currentUser.lname[0]||'')).toUpperCase();
  document.getElementById('acc-fullname').textContent = currentUser.fname+' '+currentUser.lname;
  document.getElementById('acc-email-show').textContent = currentUser.email;
  document.getElementById('acc-fname').value = currentUser.fname;
  document.getElementById('acc-lname').value = currentUser.lname;
  document.getElementById('acc-email').value = currentUser.email;
  document.getElementById('acc-phone').value = currentUser.phone||'';
  document.getElementById('pts-display').textContent = (currentUser.points||0).toLocaleString();
  // booking history (demo)
  const bookings=[
    {movie:'Avengers: Doomsday',date:'20 เม.ย. 2569',seats:'E5, E6',total:'฿760',done:false},
    {movie:'Project Hail Mary',date:'12 เม.ย. 2569',seats:'C3, C4',total:'฿400',done:true},
    {movie:'Dune: Part Three',date:'5 เม.ย. 2569',seats:'F7',total:'฿400',done:true},
  ];
  document.getElementById('booking-list').innerHTML = bookings.map(b=>`
    <div class="bh-item">
      <div>
        <div class="bh-movie">${b.movie}</div>
        <div class="bh-detail">📅 ${b.date} · 💺 ${b.seats} · ${b.total}</div>
      </div>
      <span class="bh-badge ${b.done?'bh-done':'bh-upcoming'}">${b.done?'เสร็จสิ้น':'กำลังจะมา'}</span>
    </div>`).join('');
  // show correct tab
  showAccTab(tab);
  const titles = {profile:'โปรไฟล์ของฉัน',history:'ประวัติการจอง',points:'แต้มสะสม',settings:'ตั้งค่าบัญชี'};
  document.getElementById('account-title').textContent = titles[tab]||'บัญชีของฉัน';
  document.getElementById('account-bg').classList.add('open');
  document.body.style.overflow='hidden';
  closeUserDropdown();
}
function showAccTab(tab){
  ['profile','history','points','settings'].forEach(t=>{
    document.getElementById('acc-'+t).style.display = t===tab?'':'none';
  });
}
function closeAccount(){
  document.getElementById('account-bg').classList.remove('open');
  document.body.style.overflow='';
}
function saveProfile(){
  if(!currentUser)return;
  currentUser.fname = document.getElementById('acc-fname').value.trim()||currentUser.fname;
  currentUser.lname = document.getElementById('acc-lname').value.trim()||currentUser.lname;
  currentUser.phone = document.getElementById('acc-phone').value.trim();
  localStorage.setItem('luma_user', JSON.stringify(currentUser));
  // update in users array
  const users = JSON.parse(localStorage.getItem('luma_users')||'[]');
  const idx = users.findIndex(u=>u.email===currentUser.email);
  if(idx>-1){users[idx]=currentUser;localStorage.setItem('luma_users',JSON.stringify(users));}
  updateNavAuth();
  document.getElementById('acc-fullname').textContent = currentUser.fname+' '+currentUser.lname;
  showToast('บันทึกข้อมูลเรียบร้อย ✓');
}
function openChangePassword(){showToast('ระบบส่งลิงก์เปลี่ยนรหัสผ่านไปยังอีเมลของคุณแล้ว');}
function saveSettings(){showToast('บันทึกการตั้งค่าแล้ว ✓');}

// close account on backdrop
document.getElementById('account-bg').addEventListener('click',function(e){if(e.target===this)closeAccount();});
document.getElementById('auth-bg').addEventListener('click',function(e){if(e.target===this)closeAuth();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeAuth();closeAccount();}});

// init nav state
updateNavAuth();
// ── MOBILE NAVIGATION ──
function toggleMobileMenu(){
  const menu = document.getElementById('nav-mobile');
  const hamburger = document.getElementById('nav-hamburger');
  const isOpen = menu.classList.contains('open');
  if(isOpen){
    menu.classList.remove('open');
    hamburger.style.transform = '';
  } else {
    menu.classList.add('open');
    hamburger.style.transform = 'rotate(90deg)';
    // focus search on open
    setTimeout(()=>{ const s=document.getElementById('srch-mobile'); if(s) s.focus(); }, 100);
  }
}

function closeMobileMenu(){
  const menu = document.getElementById('nav-mobile');
  const hamburger = document.getElementById('nav-hamburger');
  menu.classList.remove('open');
  hamburger.style.transform = '';
}

// Sync mobile search with desktop search
document.addEventListener('DOMContentLoaded', () => {
  const mobileInput = document.getElementById('srch-mobile');
  const desktopInput = document.getElementById('srch');
  if(mobileInput && desktopInput){
    mobileInput.addEventListener('input', function(){
      desktopInput.value = this.value;
      desktopInput.dispatchEvent(new Event('input'));
    });
  }
});

// Close mobile menu on resize to desktop
window.addEventListener('resize', () => {
  if(window.innerWidth > 900) closeMobileMenu();
});

// Close mobile menu on outside click
document.addEventListener('click', e => {
  const menu = document.getElementById('nav-mobile');
  const hamburger = document.getElementById('nav-hamburger');
  if(menu && !menu.contains(e.target) && !hamburger.contains(e.target)){
    closeMobileMenu();
  }
});

// ── SCROLL TO TOP ──
const scrollTopBtn = document.getElementById('scroll-top');
window.addEventListener('scroll', () => {
  if(window.scrollY > 400){
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }
});