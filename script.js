// KAY Nation — Static Site JS
// ================================

const $ = (s, r=document)=>r.querySelector(s);
const $$ = (s, r=document)=>[...r.querySelectorAll(s)];

// Navbar scroll + active section
const nav = $('#siteNav');
const navLinks = $$('.nav-link');
const sections = ['home','membership','schedule','trainers','services','contact'];

function onScrollNav(){
  if(window.scrollY > 60) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');

  // active section
  let current = 'home';
  sections.forEach(id=>{
    const el = document.getElementById(id);
    if(el && window.scrollY >= el.offsetTop - 130) current = id;
  });
  navLinks.forEach(a=>{
    a.classList.toggle('active', a.dataset.section === current);
  });
}
window.addEventListener('scroll', onScrollNav, {passive:true});
onScrollNav();

// Mobile menu
const hamburger = $('#hamburger');
const mobileMenu = $('#mobileMenu');
hamburger.addEventListener('click', ()=>{
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
$$('#mobileMenu a').forEach(a=>{
  a.addEventListener('click', ()=>{
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// Smooth scroll offset (for fixed nav)
$$('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if(!el) return;
    e.preventDefault();
    const y = el.offsetTop - 68;
    window.scrollTo({ top: y, behavior: 'smooth' });
  });
});

// ================= SCHEDULE: THE GRIND =================
const scheduleData = {
  Mon: [
    { time:"05:30 AM", name:"Iron Start", coach:"Usman K.", duration:"60 min", type:"strength", intensity:3 },
    { time:"08:00 AM", name:"HIIT Inferno", coach:"Ali R.", duration:"45 min", type:"hiit", intensity:3 },
    { time:"12:00 PM", name:"Lunch Sculpt", coach:"Nadia T.", duration:"40 min", type:"cardio", intensity:2 },
    { time:"05:30 PM", name:"Power Hour", coach:"Usman K.", duration:"60 min", type:"strength", intensity:3 },
    { time:"07:30 PM", name:"MMA Conditioning", coach:"Bilal S.", duration:"60 min", type:"combat", intensity:3 },
  ],
  Tue: [
    { time:"06:00 AM", name:"Cardio Blast", coach:"Ali R.", duration:"50 min", type:"cardio", intensity:2 },
    { time:"09:30 AM", name:"Yoga Flow", coach:"Nadia T.", duration:"60 min", type:"mobility", intensity:1 },
    { time:"05:00 PM", name:"Olympic Lifting", coach:"Usman K.", duration:"75 min", type:"strength", intensity:3 },
    { time:"07:00 PM", name:"Boxing Fundamentals", coach:"Bilal S.", duration:"60 min", type:"combat", intensity:2 },
  ],
  Wed: [
    { time:"05:30 AM", name:"Full Body Forge", coach:"Usman K.", duration:"60 min", type:"strength", intensity:3 },
    { time:"08:00 AM", name:"Pilates Core", coach:"Nadia T.", duration:"50 min", type:"mobility", intensity:1 },
    { time:"12:00 PM", name:"Spin Storm", coach:"Ali R.", duration:"45 min", type:"cardio", intensity:3 },
    { time:"06:00 PM", name:"HIIT Shred", coach:"Ali R.", duration:"45 min", type:"hiit", intensity:3 },
    { time:"07:30 PM", name:"Abs & Core", coach:"Nadia T.", duration:"40 min", type:"strength", intensity:2 },
  ],
  Thu: [
    { time:"06:00 AM", name:"Deadlift Club", coach:"Usman K.", duration:"75 min", type:"strength", intensity:3 },
    { time:"09:00 AM", name:"Stretch & Restore", coach:"Nadia T.", duration:"55 min", type:"mobility", intensity:1 },
    { time:"05:00 PM", name:"Advanced HIIT", coach:"Ali R.", duration:"50 min", type:"hiit", intensity:3 },
    { time:"07:00 PM", name:"Kickboxing", coach:"Bilal S.", duration:"60 min", type:"combat", intensity:3 },
  ],
  Fri: [
    { time:"05:30 AM", name:"Squat & Press", coach:"Usman K.", duration:"70 min", type:"strength", intensity:3 },
    { time:"10:00 AM", name:"Zumba Fire", coach:"Nadia T.", duration:"55 min", type:"cardio", intensity:2 },
    { time:"05:30 PM", name:"Circuit War", coach:"Ali R.", duration:"50 min", type:"hiit", intensity:3 },
    { time:"07:30 PM", name:"Open Sparring", coach:"Bilal S.", duration:"60 min", type:"combat", intensity:3 },
  ],
  Sat: [
    { time:"07:00 AM", name:"Weekend Warrior", coach:"Usman K.", duration:"90 min", type:"strength", intensity:3 },
    { time:"09:30 AM", name:"Recovery Yoga", coach:"Nadia T.", duration:"60 min", type:"mobility", intensity:1 },
    { time:"11:30 AM", name:"Functional Fitness", coach:"Ali R.", duration:"60 min", type:"cardio", intensity:2 },
    { time:"04:00 PM", name:"Open Gym", coach:"—", duration:"Flex", type:"open", intensity:1 },
  ],
  Sun: [
    { time:"08:00 AM", name:"Active Recovery", coach:"Nadia T.", duration:"50 min", type:"mobility", intensity:1 },
    { time:"10:30 AM", name:"Open Gym", coach:"—", duration:"Flex", type:"open", intensity:1 },
    { time:"04:00 PM", name:"Team Conditioning", coach:"Bilal S.", duration:"60 min", type:"combat", intensity:2 },
  ]
};

const typeMeta = {
  strength: { label:"Strength", cls:"pill-orange" },
  cardio:   { label:"Cardio",   cls:"pill-red" },
  hiit:     { label:"HIIT",     cls:"pill-yellow" },
  combat:   { label:"Combat",   cls:"pill-purple" },
  mobility: { label:"Mobility", cls:"pill-blue" },
  open:     { label:"Open Gym", cls:"pill-gray" }
};

function renderDay(day){
  const grid = $('#classGrid');
  const classes = scheduleData[day] || [];
  grid.innerHTML = classes.map(c=>{
    const t = typeMeta[c.type] || typeMeta.open;
    const bars = [1,2,3].map(i=>`<i class="${i<=c.intensity?'on':''}"></i>`).join('');
    return `
      <article class="class-card">
        <div class="class-top">
          <span class="class-time">${c.time}</span>
          <span class="class-badge ${t.cls}">${t.label}</span>
        </div>
        <div class="class-name">${c.name}</div>
        <div class="class-coach">Coach: <strong>${c.coach}</strong></div>
        <div class="class-foot">
          <span>⏱ ${c.duration}</span>
          <div class="intensity">Intensity <div class="int-bars">${bars}</div></div>
        </div>
      </article>
    `;
  }).join('');
}

$$('.day-tab').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    $$('.day-tab').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    renderDay(btn.dataset.day);
  });
});
renderDay('Mon');

// ================= CONTACT FORM =================
const goalChips = $$('#goalChips button');
const goalInput = $('#goalInput');
goalChips.forEach(b=>{
  b.addEventListener('click', ()=>{
    goalChips.forEach(x=>x.classList.remove('active'));
    b.classList.add('active');
    goalInput.value = b.dataset.goal;
  });
});

const contactForm = $('#contactForm');
const formSuccess = $('#formSuccess');
const successName = $('#successName');

contactForm.addEventListener('submit', e=>{
  e.preventDefault();
  const fd = new FormData(contactForm);
  const name = fd.get('name')?.trim() || 'Athlete';
  successName.textContent = name;
  contactForm.style.display = 'none';
  formSuccess.hidden = false;
  formSuccess.style.display = 'block';
  // scroll to success
  formSuccess.scrollIntoView({behavior:'smooth', block:'center'});
});

$('#sendAnother').addEventListener('click', ()=>{
  contactForm.reset();
  goalChips.forEach(x=>x.classList.remove('active'));
  goalInput.value='';
  formSuccess.hidden = true;
  formSuccess.style.display = 'none';
  contactForm.style.display = '';
});

// year
$('#year').textContent = new Date().getFullYear();

console.log('%c🔥 KAY Nation — Forged in Iron', 'color:#ff6a00;font-size:18px;font-weight:900');
