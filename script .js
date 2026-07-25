/* ============================================================
   NEXTWEB STUDIO — MAIN JS
   Loader · Theme · Nav · Reveal · Counters · Data Injection
   Cursor Glow · Ripple · Modal · Chat · Confetti · FAQ
   ============================================================ */

/* ---------- 0. DATA ---------- */
const SERVICES = [
  {i:'🌐',t:'Business Website'},{i:'📅',t:'Appointment System'},
  {i:'🎟️',t:'Booking System'},{i:'🖼️',t:'Portfolio Website'},
  {i:'🚀',t:'Landing Page'},{i:'🛒',t:'E-Commerce Store'},
  {i:'🏥',t:'Hospital Management UI'},{i:'🍽️',t:'Restaurant Website'},
  {i:'💇',t:'Salon Booking'},{i:'💪',t:'Gym Website'},
  {i:'🎓',t:'School Website'},{i:'🏠',t:'Real Estate Website'},
  {i:'⚙️',t:'Custom Web Apps'},{i:'🔍',t:'SEO Optimisation'},
  {i:'🛠️',t:'Maintenance'},{i:'🎨',t:'Website Redesign'},
  {i:'📍',t:'Google Business Setup'},{i:'💬',t:'Live Chat Setup'},
];

const INDUSTRIES = [
  {i:'🩺',t:'Doctors',d:'Appointment booking, patient portal, e-prescriptions & reviews.'},
  {i:'🦷',t:'Dentists',d:'Slot booking, before/after gallery & treatment showcase.'},
  {i:'🏥',t:'Hospitals',d:'Departments, doctors directory & emergency contact.'},
  {i:'⚕️',t:'Clinics',d:'Services, timings, online consultation & maps.'},
  {i:'💇',t:'Salons',d:'Stylist booking, packages, gallery & offers.'},
  {i:'💪',t:'Gyms',d:'Membership plans, trainers, class schedule & signup.'},
  {i:'🍽️',t:'Restaurants',d:'Digital menu, table reservation & online ordering.'},
  {i:'🏨',t:'Hotels',d:'Room booking, gallery, amenities & reviews.'},
  {i:'🎓',t:'Schools',d:'Admissions, faculty, gallery & parent portal.'},
  {i:'📚',t:'Coaching',d:'Courses, batches, results & enquiry forms.'},
  {i:'⚖️',t:'Lawyers',d:'Practice areas, case wins & consultation booking.'},
  {i:'📊',t:'CA / Finance',d:'Services, tax tools & appointment scheduling.'},
  {i:'📐',t:'Architects',d:'Project portfolio, 3D showcase & enquiries.'},
  {i:'🏗️',t:'Builders',d:'Projects, floor plans & site visit booking.'},
  {i:'💎',t:'Jewellery',d:'Catalogue, collections, gold rates & wishlist.'},
  {i:'📱',t:'Mobile Shops',d:'Product catalogue, offers & EMI enquiry.'},
  {i:'🔧',t:'Garages',d:'Service booking, packages & pickup requests.'},
  {i:'🔑',t:'Property Dealers',d:'Listings, filters, map view & lead capture.'},
  {i:'🤝',t:'NGOs',d:'Causes, donations UI, events & volunteer signup.'},
  {i:'🚀',t:'Startups',d:'Product landing, waitlist & investor deck.'},
  {i:'👨‍💻',t:'Freelancers',d:'Portfolio, services, hire-me & testimonials.'},
];

const PORTFOLIO = [
  {t:'Doctor Website',tag:'Healthcare',c:'#3b82f6,#06b6d4',ico:'🩺'},
  {t:'Salon Website',tag:'Beauty',c:'#ec4899,#f43f5e',ico:'💇'},
  {t:'Restaurant Website',tag:'Food',c:'#f97316,#ef4444',ico:'🍽️'},
  {t:'Gym Website',tag:'Fitness',c:'#8b5cf6,#6366f1',ico:'💪'},
  {t:'School Website',tag:'Education',c:'#0ea5e9,#22c55e',ico:'🎓'},
  {t:'Lawyer Website',tag:'Legal',c:'#64748b,#334155',ico:'⚖️'},
  {t:'Hotel Website',tag:'Hospitality',c:'#a855f7,#ec4899',ico:'🏨'},
  {t:'Real Estate Website',tag:'Property',c:'#14b8a6,#3b82f6',ico:'🏠'},
  {t:'Jewellery Website',tag:'Luxury',c:'#eab308,#f59e0b',ico:'💎'},
];

const DASHBOARDS = [
  {t:'Doctor Dashboard',s:[['48','Patients'],['12','Today'],['9.2','Rating']]},
  {t:'Reception Dashboard',s:[['86','Queue'],['24','Booked'],['5','Rooms']]},
  {t:'Patient Portal',s:[['3','Reports'],['2','Bills'],['1','Next Appt']]},
  {t:'Admin Dashboard',s:[['1.2k','Users'],['320','Orders'],['98%','Uptime']]},
  {t:'Restaurant Dashboard',s:[['64','Orders'],['18','Tables'],['4.8','Rating']]},
  {t:'Gym Dashboard',s:[['420','Members'],['32','Trainers'],['85%','Active']]},
  {t:'School Dashboard',s:[['1.8k','Students'],['120','Staff'],['96%','Attend']]},
  {t:'Salon Dashboard',s:[['210','Clients'],['14','Staff'],['4.9','Rating']]},
  {t:'Hotel Dashboard',s:[['78%','Occupancy'],['54','Rooms'],['4.7','Rating']]},
  {t:'Analytics Dashboard',s:[['24k','Visits'],['3.1%','CTR'],['↑18%','Growth']]},
  {t:'Revenue Dashboard',s:[['₹8.4L','MRR'],['↑22%','MoM'],['312','Sales']]},
  {t:'Inventory Dashboard',s:[['1.4k','Items'],['28','Low'],['92%','Stocked']]},
];

const TESTIMONIALS = [
  {n:'Dr. Anjali Mehta',r:'City Care Clinic',t:'Our online bookings tripled within a month. The website looks stunning and patients love it!'},
  {n:'Rahul Kapoor',r:'FitZone Gym',t:'Absolutely premium work. Membership signups went up massively. Worth every rupee.'},
  {n:'Sana Sheikh',r:'Glow Salon',t:'Clients keep complimenting our new site. The booking system saves us hours daily.'},
  {n:'Vikram Rao',r:'Spice Route Restaurant',t:'The digital menu and reservation system are game-changers. Super fast delivery too.'},
  {n:'Adv. Priya Nair',r:'Nair & Associates',t:'Professional, elegant and trustworthy — exactly the image we needed. Highly recommend.'},
  {n:'Karan Shah',r:'Shah Jewellers',t:'Our catalogue looks luxurious online now. Sales enquiries have doubled. Fantastic team.'},
];

const FAQS = [
  {q:'How long does it take to build my website?',a:'Most business websites are delivered within 48 hours to 7 days depending on the plan and features you choose.'},
  {q:'Can you customise this for my specific business?',a:'Absolutely. This demo works for any industry — doctors, gyms, salons, restaurants, hotels and more. We tailor everything to your brand.'},
  {q:'Will my website work on mobile phones?',a:'Yes! Every website is mobile-first and looks pixel-perfect on phones, tablets, laptops and large screens.'},
  {q:'Do you provide booking / appointment systems?',a:'Yes. Our Professional and Enterprise plans include full booking and appointment scheduling UI.'},
  {q:'Is SEO included?',a:'Every plan includes SEO basics. Advanced plans include full on-page SEO so customers find you on Google.'},
  {q:'Do you offer support after launch?',a:'Yes, we provide ongoing maintenance and support. Enterprise clients get a lifetime maintenance plan.'},
];

const BLOGS = [
  {i:'🎨',tag:'Design',t:'10 Web Design Trends Every Business Should Follow',d:'Discover the design elements that make customers trust your brand instantly.'},
  {i:'📈',tag:'Growth',t:'How a Website Can Triple Your Local Business Leads',d:'Learn the proven strategies that turn visitors into paying customers.'},
  {i:'🔍',tag:'SEO',t:'The Complete Local SEO Checklist for 2025',d:'Rank #1 on Google Maps and get discovered by nearby customers.'},
];

/* ---------- 1. INJECT CONTENT ---------- */
function inject(){
  // Services
  document.getElementById('servicesGrid').innerHTML = SERVICES.map(s=>
    `<div class="glass-card service-card reveal"><span class="sc-ico">${s.i}</span><h3>${s.t}</h3></div>`).join('');

  // Industries
  document.getElementById('industriesGrid').innerHTML = INDUSTRIES.map((x,idx)=>
    `<div class="glass-card industry-card reveal" data-ind="${idx}"><span class="in-ico">${x.i}</span><h4>${x.t}</h4></div>`).join('');

  // Portfolio
  document.getElementById('portfolioGrid').innerHTML = PORTFOLIO.map((p,idx)=>
    `<div class="portfolio-card glass-card reveal" data-pf="${idx}">
      <div class="pf-visual" style="background:linear-gradient(135deg,${p.c})">
        <div class="pf-overlay"></div>
        <div><span class="pf-tag">${p.tag}</span><h3>${p.ico} ${p.t}</h3><p>Click to preview concept →</p></div>
      </div></div>`).join('');

  // Dashboards
  document.getElementById('dashGrid').innerHTML = DASHBOARDS.map(d=>{
    const stats = d.s.map(st=>`<div class="dash-stat"><b>${st[0]}</b><span>${st[1]}</span></div>`).join('');
    const bars = Array.from({length:7},()=>`<i style="height:${30+Math.random()*70}%"></i>`).join('');
    return `<div class="glass-card dash-card reveal">
      <div class="dash-top"><i></i><i></i><i></i></div>
      <div class="dash-body"><h4>${d.t}</h4><div class="dash-stats">${stats}</div><div class="dash-chart">${bars}</div></div>
    </div>`;}).join('');

  // Testimonials
  document.getElementById('testiGrid').innerHTML = TESTIMONIALS.map(t=>
    `<div class="glass-card testi-card reveal">
      <div class="testi-stars">★★★★★</div><p>"${t.t}"</p>
      <div class="testi-user"><div class="testi-avatar">${t.n.charAt(0)}</div>
        <div><b>${t.n}</b><small>${t.r}</small></div></div>
      <div class="g-review"><b>G</b> Verified Google Review</div>
    </div>`).join('');

  // FAQ
  document.getElementById('faqList').innerHTML = FAQS.map(f=>
    `<div class="glass-card faq-item"><div class="faq-q">${f.q}<span>+</span></div><div class="faq-a">${f.a}</div></div>`).join('');

  // Blog
  document.getElementById('blogGrid').innerHTML = BLOGS.map(b=>
    `<div class="glass-card blog-card reveal"><div class="blog-img">${b.i}</div>
      <div class="blog-body"><span class="tag">${b.tag}</span><h3>${b.t}</h3><p>${b.d}</p></div></div>`).join('');
}

/* ---------- 2. LOADER ---------- */
window.addEventListener('load',()=>{
  setTimeout(()=>document.getElementById('loader').classList.add('hide'),1400);
});

/* ---------- 3. THEME TOGGLE ---------- */
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('nws-theme') || 'dark';
document.documentElement.setAttribute('data-theme',savedTheme);
themeToggle.querySelector('.tt-icon').textContent = savedTheme==='dark'?'🌙':'☀️';
themeToggle.addEventListener('click',()=>{
  const cur = document.documentElement.getAttribute('data-theme');
  const next = cur==='dark'?'light':'dark';
  document.documentElement.setAttribute('data-theme',next);
  localStorage.setItem('nws-theme',next);
  themeToggle.querySelector('.tt-icon').textContent = next==='dark'?'🌙':'☀️';
});

/* ---------- 4. NAVBAR SCROLL + MOBILE MENU ---------- */
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
window.addEventListener('scroll',()=>navbar.classList.toggle('scrolled',window.scrollY>40));
hamburger.addEventListener('click',()=>{hamburger.classList.toggle('active');navLinks.classList.toggle('open');});
navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{hamburger.classList.remove('active');navLinks.classList.remove('open');}));

/* ---------- 5. SCROLL PROGRESS + BACK TO TOP ---------- */
const progress = document.getElementById('scroll-progress');
const backTop = document.getElementById('backTop');
window.addEventListener('scroll',()=>{
  const h = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = (scrollY/h*100)+'%';
  backTop.classList.toggle('show',scrollY>600);
});
backTop.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));

/* ---------- 6. CURSOR GLOW ---------- */
const glow = document.getElementById('cursor-glow');
if(matchMedia('(pointer:fine)').matches){
  addEventListener('mousemove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';});
} else { glow.style.display='none'; }

/* ---------- 7. SCROLL REVEAL (IntersectionObserver) ---------- */
function observeReveals(){
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{ if(en.isIntersecting){en.target.classList.add('visible'); io.unobserve(en.target);} });
  },{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
}

/* ---------- 8. ANIMATED COUNTERS ---------- */
function animateCounters(){
  document.querySelectorAll('.counter').forEach(c=>{
    const target=+c.dataset.target; let cur=0;
    const step=target/60;
    const io=new IntersectionObserver((e,obs)=>{
      if(e[0].isIntersecting){
        const tick=()=>{cur+=step; if(cur<target){c.textContent=Math.ceil(cur); requestAnimationFrame(tick);} else c.textContent=target;};
        tick(); obs.disconnect();
      }
    });
    io.observe(c);
  });
}

/* ---------- 9. RIPPLE BUTTONS ---------- */
document.addEventListener('click',e=>{
  const btn=e.target.closest('.ripple');
  if(!btn)return;
  const ink=document.createElement('span');
  const rect=btn.getBoundingClientRect();
  const size=Math.max(rect.width,rect.height);
  ink.className='ripple-ink';
  ink.style.width=ink.style.height=size+'px';
  ink.style.left=e.clientX-rect.left-size/2+'px';
  ink.style.top=e.clientY-rect.top-size/2+'px';
  btn.appendChild(ink);
  setTimeout(()=>ink.remove(),600);
});

/* ---------- 10. FAQ ACCORDION ---------- */
document.addEventListener('click',e=>{
  const q=e.target.closest('.faq-q');
  if(!q)return;
  const item=q.parentElement;
  document.querySelectorAll('.faq-item').forEach(f=>{if(f!==item)f.classList.remove('open');});
  item.classList.toggle('open');
});

/* ---------- 11. MODAL SYSTEM ---------- */
const overlay=document.getElementById('modalOverlay');
const modalContent=document.getElementById('modalContent');
function openModal(html){modalContent.innerHTML=html;overlay.classList.add('open');document.body.style.overflow='hidden';}
function closeModal(){overlay.classList.remove('open');document.body.style.overflow='';}
document.getElementById('modalClose').addEventListener('click',closeModal);
overlay.addEventListener('click',e=>{if(e.target===overlay)closeModal();});
addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});

// Industry cards
document.addEventListener('click',e=>{
  const card=e.target.closest('[data-ind]');
  if(!card)return;
  const x=INDUSTRIES[card.dataset.ind];
  openModal(`
    <div class="modal-hero">${x.i}</div>
    <h2>${x.t} Website Demo</h2>
    <p>${x.d}</p>
    <p>A premium, ready-to-launch website concept designed specifically for the <b>${x.t}</b> industry. Includes:</p>
    <ul>
      <li>Custom branded hero & premium design</li>
      <li>Online booking / enquiry system</li>
      <li>Mobile-first responsive layout</li>
      <li>Google Maps, reviews & WhatsApp integration</li>
      <li>SEO optimised for local search</li>
    </ul>
    <a href="#contact" class="btn btn-primary ripple" onclick="document.getElementById('modalClose').click()">Get This For My Business 🚀</a>
  `);
});

// Portfolio cards
document.addEventListener('click',e=>{
  const card=e.target.closest('[data-pf]');
  if(!card)return;
  const p=PORTFOLIO[card.dataset.pf];
  openModal(`
    <div class="modal-hero" style="background:linear-gradient(135deg,${p.c})">${p.ico}</div>
    <h2>${p.t}</h2>
    <p><span class="pf-tag" style="display:inline-block;margin-bottom:14px">${p.tag}</span></p>
    <p>A stunning ${p.tag.toLowerCase()} website concept crafted with luxury design, smooth animations and conversion-focused layout.</p>
    <ul>
      <li>Premium glassmorphism UI</li>
      <li>Interactive gallery & sections</li>
      <li>Lead-generating contact & booking forms</li>
      <li>Blazing fast, SEO-ready & responsive</li>
    </ul>
    <a href="#contact" class="btn btn-primary ripple" onclick="document.getElementById('modalClose').click()">Request Similar Website</a>
  `);
});

// Legal modals
const legal={
  privacy:{t:'Privacy Policy',c:'We respect your privacy. Any information submitted through our forms is used solely to contact you regarding your enquiry. We never sell or share your data with third parties. This is a demo website. Cookies may be used to remember your theme preference.'},
  terms:{t:'Terms of Service',c:'This website is a demonstration by NextWeb Studio. All designs, layouts and content are for showcase purposes. Pricing shown is indicative and may vary based on project scope. By using this site you agree to fair use of the demo materials.'}
};
document.getElementById('privacyLink').addEventListener('click',e=>{e.preventDefault();openModal(`<h2>${legal.privacy.t}</h2><p>${legal.privacy.c}</p>`);});
document.getElementById('termsLink').addEventListener('click',e=>{e.preventDefault();openModal(`<h2>${legal.terms.t}</h2><p>${legal.terms.c}</p>`);});

/* ---------- 12. LIVE CHAT WIDGET ---------- */
const chatWidget=document.getElementById('chatWidget');
document.getElementById('chatToggle').addEventListener('click',()=>chatWidget.classList.toggle('open'));
document.getElementById('chatClose').addEventListener('click',()=>chatWidget.classList.remove('open'));
const chatBody=chatWidget.querySelector('.chat-body');
const chatInput=chatWidget.querySelector('.chat-input input');
const chatSend=chatWidget.querySelector('.chat-input button');
function sendChat(){
  const v=chatInput.value.trim(); if(!v)return;
  chatBody.insertAdjacentHTML('beforeend',`<div class="msg user">${v}</div>`);
  chatInput.value='';
  chatBody.scrollTop=chatBody.scrollHeight;
  setTimeout(()=>{
    chatBody.insertAdjacentHTML('beforeend',`<div class="msg bot">Thanks! 🙌 Our team will reach out shortly. Meanwhile, tap WhatsApp for instant reply.</div>`);
    chatBody.scrollTop=chatBody.scrollHeight;
  },800);
}
chatSend.addEventListener('click',sendChat);
chatInput.addEventListener('keydown',e=>{if(e.key==='Enter')sendChat();});

/* ---------- 13. CONFETTI ---------- */
function confetti(){
  const colors=['#8b5cf6','#3b82f6','#ec4899','#22c55e','#eab308'];
  for(let i=0;i<80;i++){
    const c=document.createElement('div');
    c.className='confetti';
    c.style.left=Math.random()*100+'vw';
    c.style.background=colors[Math.floor(Math.random()*colors.length)];
    c.style.animation=`fall ${2+Math.random()*2}s linear forwards`;
    c.style.transform=`rotate(${Math.random()*360}deg)`;
    document.body.appendChild(c);
    setTimeout(()=>c.remove(),4000);
  }
}
// inject fall keyframe once
const st=document.createElement('style');
st.textContent='@keyframes fall{to{top:105vh;transform:rotate(720deg)}}';
document.head.appendChild(st);

/* ---------- 14. FORMS (frontend only) ---------- */
document.getElementById('contactForm').addEventListener('submit',e=>{
  e.preventDefault();
  confetti();
  const btn=e.target.querySelector('button');
  const orig=btn.textContent; btn.textContent='Sent! ✓'; btn.style.background='#22c55e';
  e.target.reset();
  setTimeout(()=>{btn.textContent=orig;btn.style.background='';},2500);
});
document.getElementById('newsForm').addEventListener('submit',e=>{
  e.preventDefault();
  const btn=e.target.querySelector('button');
  btn.textContent='Subscribed ✓'; e.target.reset();
  setTimeout(()=>btn.textContent='Subscribe',2500);
});

/* ---------- 15. YEAR ---------- */
document.getElementById('year').textContent=new Date().getFullYear();

/* ---------- 16. PARALLAX ORBS ---------- */
addEventListener('scroll',()=>{
  const y=scrollY;
  document.querySelector('.orb-1').style.transform=`translateY(${y*.15}px)`;
  document.querySelector('.orb-2').style.transform=`translateY(${-y*.1}px)`;
});

/* ---------- INIT ---------- */
inject();
observeReveals();
animateCounters();