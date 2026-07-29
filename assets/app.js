// ---------- Shared header & footer (single source of truth for every page) ----------
const SET_NAV = [
  {label:"Home", href:"index.html", sub:[
    {label:"About Us", href:"about.html"},
    {label:"CEO's Message", href:"ceo-message.html"}
  ]},
  {label:"Partners", href:"partners.html"},
  {label:"Services", href:"services.html"},
  {label:"Products", href:"products.html", sub:[
    {label:"Certiport", href:"products.html#certiport"},
    {label:"Promethean", href:"products.html#promethean"},
    {label:"Elmo", href:"products.html#elmo"},
    {label:"Junction", href:"products.html#junction"}
  ]},
  {label:"Our Work", href:"our-work.html", sub:[
    {label:"All Projects", href:"our-work.html"},
    {label:"Success Stories", href:"success-stories.html"}
  ]},
  {label:"News & Updates", href:"news.html"},
  {label:"Contact Us", href:"contact.html"},
  {label:"My Account", href:"account.html", sub:[
    {label:"Cart", href:"cart.html"},
    {label:"Checkout", href:"checkout.html"}
  ]}
];

function renderHeader(){
  const mount = document.getElementById('site-header');
  if(!mount) return;
  const current = document.body.getAttribute('data-page') || '';
  const linksHtml = SET_NAV.map(item=>{
    const isActive = item.href.split('#')[0] === current ? ' class="active"' : '';
    const subHtml = item.sub ? `<div class="dropdown"><ul>${item.sub.map(s=>`<li><a href="${s.href}">${s.label}</a></li>`).join('')}</ul></div>` : '';
    const arrowHtml = item.sub ? `<span class="dd-arrow" aria-hidden="true"></span>` : '';
    return `<li${isActive}><a href="${item.href}">${item.label}</a>${arrowHtml}${subHtml}</li>`;
  }).join('');

  const mobileLinksHtml = SET_NAV.map(item=>{
    const subHtml = item.sub ? `<div class="mobile-sub">${item.sub.map(s=>`<a href="${s.href}">${s.label}</a>`).join('')}</div>` : '';
    return `<div class="mobile-nav-item"><a href="${item.href}">${item.label}</a>${subHtml}</div>`;
  }).join('');

  mount.innerHTML = `
  <div class="nav-outer">
    <div class="nav glass">
      <a href="index.html" class="brand">
        <img src="assets/img/set-logo-1.png" alt="Socio Engineering Technologies">
        <span class="brand-title">
          <span class="brand-title-main">Socio Engineering</span>
          <span class="brand-title-sub">Technologies Pvt Ltd</span>
        </span>
      </a>
      <ul class="navlinks">${linksHtml}</ul>
      <div class="nav-right">
        <button id="theme-toggle" class="theme-btn magnetic" aria-label="Toggle dark mode">
          <svg id="icon-sun" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--red)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"></path></svg>
          <svg id="icon-moon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:none;"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
        </button>
        <a href="contact.html" class="navcta magnetic">Get A Quote</a>
        <button id="mobile-toggle" class="mobile-toggle" aria-label="Open menu">
          <svg id="icon-burger" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"></path></svg>
          <svg id="icon-close" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" style="display:none;"><path d="M6 6l12 12M18 6L6 18"></path></svg>
        </button>
      </div>
    </div>
    <div id="mobile-drawer" class="mobile-drawer">
      ${mobileLinksHtml}
    </div>
  </div>`;

  const toggleBtn = document.getElementById('mobile-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const burger = document.getElementById('icon-burger');
  const close = document.getElementById('icon-close');
  toggleBtn.addEventListener('click', ()=>{
    const isOpen = drawer.classList.toggle('open');
    burger.style.display = isOpen ? 'none' : 'block';
    close.style.display = isOpen ? 'block' : 'none';
  });
  drawer.querySelectorAll('.mobile-nav-item > a').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const item = a.parentElement;
      const sub = item.querySelector('.mobile-sub');
      if(sub && window.innerWidth <= 980){
        e.preventDefault();
        item.classList.toggle('open');
      }
    });
  });
}

function renderFooter(){
  const mount = document.getElementById('site-footer');
  if(!mount) return;
  mount.innerHTML = `
  <div class="wrap">
    <div class="foot-glass glass">
      <div class="foot-grid">
        <div>
          <h5>Socio Engineering Technologies</h5>
          <p style="max-width:320px;">Head Office: Islamabad, Pakistan &middot; also in Lahore, Karachi, Dubai &amp; London.</p>
          <p>contact@setpakistan.com<br>+92 334 4967167 &middot; 051 2726978</p>
        </div>
        <div>
          <h5>Company</h5>
          <a href="about.html">About Us</a>
          <a href="services.html">Services</a>
          <a href="products.html">Products</a>
          <a href="our-work.html">Our Work</a>
          <a href="success-stories.html">Success Stories</a>
          <a href="news.html">News &amp; Updates</a>
        </div>
        <div>
          <h5>Follow</h5>
          <a href="http://facebook.com/setpakistan" target="_blank">Facebook</a>
          <a href="http://twitter.com/pakistanset" target="_blank">X (Twitter)</a>
          <a href="http://instagram.com/socioengineeringtechnologies" target="_blank">Instagram</a>
        </div>
      </div>
      <div class="foot-bottom">
        <span>&copy; 2026 Socio Engineering Technologies. All Rights Reserved.</span>
        <span>Website by the SET Pakistan Team</span>
      </div>
    </div>
  </div>`;
}

function renderWhatsApp(){
  if(document.getElementById('whatsapp-launcher')) return;
  const wa = document.createElement('a');
  wa.id = 'whatsapp-launcher';
  wa.href = 'https://wa.me/923105167551';
  wa.target = '_blank';
  wa.rel = 'noopener noreferrer';
  wa.setAttribute('aria-label','Chat with us on WhatsApp');
  wa.innerHTML = `<svg width="26" height="26" viewBox="0 0 24 24" fill="#fff"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.198.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"></path><path d="M12.017 2c-5.518 0-9.997 4.478-9.997 9.997 0 1.763.462 3.486 1.34 5.005L2 22l5.146-1.341a9.96 9.96 0 0 0 4.871 1.241h.005c5.518 0 9.997-4.478 9.997-9.997C22.019 6.478 17.535 2 12.017 2zm5.845 15.842a8.28 8.28 0 0 1-5.85 2.423h-.004a8.3 8.3 0 0 1-4.229-1.158l-.303-.18-3.153.823.842-3.075-.198-.315a8.27 8.27 0 0 1-1.27-4.402c0-4.582 3.73-8.312 8.317-8.312a8.26 8.26 0 0 1 5.878 2.436 8.26 8.26 0 0 1 2.436 5.878 8.28 8.28 0 0 1-2.466 5.882z"></path></svg>`;
  document.body.appendChild(wa);
}

function renderAIWidget(){
  if(document.getElementById('ai-launcher')) return;
  const launcher = document.createElement('button');
  launcher.id = 'ai-launcher';
  launcher.setAttribute('aria-label','Open Mera AI assistant');
  launcher.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>`;
  document.body.appendChild(launcher);

  const panel = document.createElement('div');
  panel.id = 'ai-panel';
  panel.innerHTML = `
    <div class="ai-head">
      <div class="dot"></div>
      <div><b>Mera AI</b><span>Ask about services, products or projects</span></div>
    </div>
    <div id="ai-messages">
      <div class="msg bot">Hi! I'm Mera AI, your SET Pakistan assistant. Ask me about our Certiport certifications, Promethean panels, Elmo visualisers, our team, or any past project.</div>
    </div>
    <div class="ai-suggest">
      <button type="button" data-q="What certifications do you offer?">Certifications?</button>
      <button type="button" data-q="Tell me about Promethean interactive panels">Interactive panels?</button>
      <button type="button" data-q="How do I contact SET Pakistan?">Contact info</button>
    </div>
    <form id="ai-form">
      <input id="ai-input" type="text" placeholder="Type your question..." autocomplete="off">
      <button id="ai-send" type="submit">Send</button>
    </form>`;
  document.body.appendChild(panel);

  const messages = document.getElementById('ai-messages');
  const form = document.getElementById('ai-form');
  const input = document.getElementById('ai-input');

  launcher.addEventListener('click', ()=> panel.classList.toggle('open'));
  panel.querySelectorAll('.ai-suggest button').forEach(btn=>{
    btn.addEventListener('click', ()=>{ input.value = btn.dataset.q; form.dispatchEvent(new Event('submit')); });
  });

  const SYSTEM_PROMPT = `You are the on-site assistant for Socio Engineering Technologies Pvt Ltd (SET Pakistan), an Islamabad-based EdTech and interactive-technology company with offices in Islamabad, Lahore, Karachi, Dubai and London. Answer visitor questions ONLY using the facts below. Be concise, friendly, professional. If something isn't covered, tell the visitor to contact the team directly rather than guessing.

ABOUT: Socio Engineering Technologies Pvt Ltd has a multi-dimensional approach to strengthening civil society institutions in Pakistan, especially in EdTech, through internationally recognized skill certifications and interactive technology. Founder & CEO is Dr. Sonia Saleem. COO/CMO is Dr. Jibran Ali Khan.

MEMBER AFFILIATIONS & PARTNERS: PSEB, PASHA, PECB, PITB, Tech Destination Pakistan, ICCI, PBBC, IWCCI, Certiport/Pearson VUE, Promethean, Elmo, Hexnode, Microsoft, Boxlight, OneScreen, Blackboard.

SERVICES: International Skill Certifications via Certiport; Certification Learning Content & Training; Certiport Authorized Testing Centres; Education Research & Consulting; Market Research; Sales Services; Strategic Consulting; Capacity Building & Training; Community Led Interventions; IT Consulting; IT Academies; Tech Innovation.

PRODUCTS: Promethean (ActivPanel interactive panels, interactive whiteboards); Elmo (visualisers / document cameras like the MX-1); Junction (LED outdoor displays).

PAST PROJECTS: Interactive Learning Solution at Army Public School; 11 Certiport Testing Centres at Punjab Group of Colleges; E-Learning at Sheikh Khalifa Bin Zayed Arab Pakistani School; E-Learning Facility at OPF; Interactive Screen at Pakistan International School Riyadh; 100 ActivPanels at BEAM Schools Dubai & Sharjah.

CONTACT: Main Office - 305 c, 3rd Floor, Evacuee Trust Complex, F-5/1, Islamabad. Also offices in Lahore, Karachi, Dubai (UAE) and London (UK). Phone: +92 51 2726978, Cell: +92 334 4967167. Email: contact@setpakistan.com (general), productsupport@setpakistan.com (product support), partners@setpakistan.com (partnerships).

Keep answers under 80 words unless asked for detail. End with a light nudge to contact the team for quotes or demos when relevant.`;

  function addMessage(text, cls){
    const div = document.createElement('div');
    div.className = 'msg ' + cls;
    div.textContent = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
    return div;
  }
  function addTyping(){
    const div = document.createElement('div');
    div.className = 'typing-dots';
    div.innerHTML = '<span></span><span></span><span></span>';
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
    return div;
  }

  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const q = input.value.trim();
    if(!q) return;
    addMessage(q, 'user');
    input.value = '';
    const typing = addTyping();
    try{
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: [{ role: "user", content: q }]
        })
      });
      const data = await response.json();
      typing.remove();
      const text = (data.content || []).map(b=>b.text||'').join('\n').trim() || "Sorry, I couldn't find that — please contact contact@setpakistan.com.";
      addMessage(text, 'bot');
    }catch(err){
      typing.remove();
      addMessage("I'm having trouble connecting right now. Please reach us at contact@setpakistan.com or +92 334 4967167.", 'bot');
    }
  });
}

const THEME_KEY = 'set-pakistan-theme';

function getStoredTheme(){
  try{ return localStorage.getItem(THEME_KEY); }catch(e){ return null; }
}
function setStoredTheme(theme){
  try{ localStorage.setItem(THEME_KEY, theme); }catch(e){ /* storage unavailable, theme just won't persist */ }
}

// Applied immediately (before header renders) so there's no flash of the wrong theme on load.
(function bootTheme(){
  const stored = getStoredTheme();
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = stored || (prefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', theme);
})();

function initTheme(){
  const root = document.documentElement;
  const btn = document.getElementById('theme-toggle');
  if(!btn) return;
  const sunIcon = document.getElementById('icon-sun');
  const moonIcon = document.getElementById('icon-moon');
  function applyTheme(theme){
    root.setAttribute('data-theme', theme);
    sunIcon.style.display = theme === 'dark' ? 'none' : 'block';
    moonIcon.style.display = theme === 'dark' ? 'block' : 'none';
    setStoredTheme(theme);
  }
  // sync icons with whatever bootTheme() already applied
  applyTheme(root.getAttribute('data-theme') || 'light');
  btn.addEventListener('click', ()=>{
    const cur = root.getAttribute('data-theme');
    applyTheme(cur === 'dark' ? 'light' : 'dark');
  });
}

function initCursor(){
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if(!dot || !ring) return;
  let mx=0,my=0, rx=0,ry=0;
  window.addEventListener('mousemove', e=>{
    mx=e.clientX; my=e.clientY;
    dot.style.left=mx+'px'; dot.style.top=my+'px';
  });
  function loop(){
    rx += (mx-rx)*0.18; ry += (my-ry)*0.18;
    ring.style.left=rx+'px'; ring.style.top=ry+'px';
    requestAnimationFrame(loop);
  }
  loop();
  function bindHoverTargets(){
    document.querySelectorAll('a, button, .s-card, .prod-card, .work-card, .news-card, .team-card, input, textarea, select').forEach(el=>{
      el.addEventListener('mouseenter', ()=>document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', ()=>document.body.classList.remove('cursor-hover'));
    });
  }
  setTimeout(bindHoverTargets, 300);
}

function initMagnetic(){
  document.querySelectorAll('.magnetic').forEach(btn=>{
    btn.addEventListener('mousemove', e=>{
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width/2;
      const y = e.clientY - r.top - r.height/2;
      btn.style.transform = `translate(${x*0.22}px, ${y*0.3}px)`;
    });
    btn.addEventListener('mouseleave', ()=>{ btn.style.transform='translate(0,0)'; });
  });
}

function initReveal(){
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  },{threshold:0.15});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
}

function initTabs(){
  document.querySelectorAll('[data-tabs]').forEach(group=>{
    const buttons = group.querySelectorAll('.tab-btn');
    const panels = group.querySelectorAll('.tab-panel');
    buttons.forEach(btn=>{
      btn.addEventListener('click', ()=>{
        buttons.forEach(b=>b.classList.remove('active'));
        panels.forEach(p=>p.classList.remove('active'));
        btn.classList.add('active');
        const target = group.querySelector(`.tab-panel[data-panel="${btn.dataset.tab}"]`);
        if(target) target.classList.add('active');
      });
    });
  });
}

// ---------- Shared project & success story data (single source for list + detail pages) ----------
const PROJECTS = [
  {
    slug:"army-public-school",
    title:"Interactive Learning Solution at Army Public School",
    image:"https://www.setpakistan.com/wp-content/uploads/2021/01/apsc.jpg",
    categories:["Hardware Solutions"],
    status:"Completed",
    locations:["Chaklala, Rwp","Bagh, AJK","Rawlakot, AJK"],
    points:[
      "Installation of Interactive Touch Board and Projectors, Laptop, Speakers and Webcam",
      "Provided teachers IT training on the usage of content and Active Inspire",
      "Monitoring and evaluation of trainings."
    ],
    skills:["ActivInspire","Interactive Board","Promethean","Promethean Certified Trainer"]
  },
  {
    slug:"certiport-pgc",
    title:"Establishment of 11 Certiport Authorized Testing Centre at Punjab Group of Colleges",
    image:"https://www.setpakistan.com/wp-content/uploads/2021/01/pgcstudents.jpg",
    categories:["Branding","IT Enabled Services","Software Solution"],
    status:"Completed",
    points:[
      "Establishment of 11 Certiport Authorized Testing Centre (CATC) at Punjab Group of Colleges (PGC)."
    ],
    skills:["Certiport Certified Trainer","Compass","Microsoft Office Specialist"]
  },
  {
    slug:"skbzaps",
    title:"OPF Supply of E-Learning at Sheikh Khalifa Bin Zayed Arab Pakistani School",
    image:"https://www.setpakistan.com/wp-content/uploads/2021/01/SKBZAPS-Campus-934x653-1.jpg",
    categories:["Hardware Solutions"],
    status:"Completed",
    client:"OPF Schools, Pakistan",
    address:"Shahrah-e-Jamhuriyat, G-5/2",
    phone:"051-9202457",
    period:"Jan 2020 \u2013 Sept 2020",
    points:[
      "Installation of Interactive Touch Board and Projectors, Laptop, Speakers and Webcam",
      "Provided teachers IT training on the usage of content and Active Inspire",
      "Provided teachers IT training on the usage of meeting software (Teams/Skype)",
      "Provision of Office 365",
      "Monitoring and evaluation of trainings."
    ],
    skills:["ActivInspire","E-Learning","Interactive Board","Office 365","Promethean","Promethean Certified Trainer"]
  },
  {
    slug:"opf-elearning-facility",
    title:"Implementing E-Learning Facility at OPF",
    image:"https://www.setpakistan.com/wp-content/uploads/2021/01/73108749_1421459854686379_3292363242956914688_n.jpg",
    categories:["Hardware Solutions","IT Enabled Services"],
    status:"Completed 100%",
    points:[
      "Installation of Interactive Touch Board and Projectors, Laptop, Speakers and Webcam",
      "Provided teachers IT training on the usage of content and Active Inspire",
      "Provided teachers IT training on the usage of meeting software (Teams/Skype)",
      "Provision of Office 365",
      "Monitoring and evaluation of trainings."
    ],
    skills:["ActivInspire","Cloud","Interactive Panel","Office 365","Promethean","Promethean Certified Trainer"]
  },
  {
    slug:"opf-elearning-equipment",
    title:"Supply and Installation of E-Learning Equipment at Overseas Pakistanis Foundation",
    image:"https://www.setpakistan.com/wp-content/uploads/2021/01/72852736_1423638071135224_5802847691339726848_n.jpg",
    categories:["Hardware Solutions"],
    status:"Completed 100%",
    client:"OPF Schools, Pakistan",
    address:"Shahrah-e-Jamhuriyat, G-5/2",
    phone:"051-9202457",
    period:"Oct 2019 \u2013 Jan 2020",
    points:[
      "Installation of Interactive Touch Board and Projectors, Laptop, Speakers and Webcam",
      "Provided teachers IT training on the usage of content and Active Inspire",
      "Provided teachers IT training on the usage of meeting software (Teams/Skype)",
      "Provision of Office 365",
      "Monitoring and evaluation of trainings."
    ],
    skills:["Boxlight","Boxlight Certified Trainer","Interactive Frames","Mimio Boxlight"]
  },
  {
    slug:"pisr",
    title:"Supply and Installation of Interactive Screen and Webcam at Pakistan International School Riyadh, Saudi Arabia",
    image:"https://www.setpakistan.com/wp-content/uploads/2021/01/pisr.jpg",
    categories:["Hardware Solutions"],
    client:"Pakistan International School, Riyadh",
    address:"Shahrah-e-Jamhuriyat, G-5/2",
    phone:"051-9202457",
    period:"May 2019 \u2013 Aug 2019",
    points:[
      "Installation of Interactive Panel and Webcam",
      "Provided teachers IT training on the usage of content and Active Inspire",
      "Provided teachers IT training on the usage of meeting software (Teams/Skype)",
      "Provision of Office 365",
      "Monitoring and evaluation of trainings."
    ],
    skills:["ActivInspire","E-Learning","Interactive Panel","Promethean","Promethean Certified Trainer"]
  },
  {
    slug:"tevta-mos-academies",
    title:"TEVTA Punjab Microsoft IT (Imagine) Academies and Microsoft Vouchers for MOS Certification and Training",
    image:"https://www.setpakistan.com/wp-content/uploads/2021/01/MOS-Flash-Your-Badge-Website-Slider_1.jpg",
    categories:["IT Enabled Services"],
    points:[
      "39 Microsoft Imagine Academy and Certiport Centre: subscription period 1 year for Imagine Academy and Certiport Testing Centre along with installation and activation",
      "5250 Microsoft Office Vouchers: subscription period 1 year from date of supply",
      "Training related to MOS certifications, use of Imagine Academy and Certiport Testing Centre, its activation and registration provided to the nominated personnel of TEVTA"
    ],
    skills:[]
  },
  {
    slug:"tevta-erozgaar-office365",
    title:"E-Learning Via Office 365 at Tevta Punjab (E-Rozgaar | Hunarmand Jawan)",
    image:"https://www.setpakistan.com/wp-content/uploads/2021/01/office365.jpg",
    categories:["IT Enabled Services"],
    status:"Completed 100%",
    client:"TEVTA PUNJAB, Pakistan",
    address:"TEVTA Secretariat, 96-H Gulberg Road, Lahore",
    phone:"042-99263055-59",
    period:"Aug 2020 \u2013 Oct 2020",
    points:["Successful provision","Implementation","Training","Support"],
    skills:["Cloud"]
  }
];

const SUCCESS_STORIES = [
  {
    slug:"transforming-education-through-technology",
    title:"Transforming Education through Technology",
    image:"https://www.setpakistan.com/wp-content/uploads/2018/10/HED-training-photo.jpg",
    subtitle:"Training at HED College for women, Rawalpindi",
    date:"October 22, 2018",
    paragraphs:[
      "The SEC training has given teachers the confidence and skills to use the ActivBoard in a variety of ways. They now focus on relating learning to real-life situations by using the board to access various resources on the internet, including downloading interactive flipcharts from PrometheanPlanet.com, and incorporating these into their lessons.",
      "\u201cIn addition, some teachers scan students' work, display it on-screen, and edit it with the help of the whole class. Teachers also like being able to bring up 'yesterday's' lesson to begin 'today's' lesson, as it helps students to reflect more easily on their previous learning.\u201d",
      "An arts teacher who was computer illiterate and unaware of the use of technology in education has, since SEC incorporated Promethean technology into teaching and learning, been engaged and motivated to learn about it. The SEC training gave her the opportunity to use the IWB, and with the help of a fellow teacher she can now utilize a range of interactive software tools and relate learning to real-life situations. In evaluation, she demonstrated her own comprehensive lesson plan as per TPACK criteria.",
      "\u201cInteractive whiteboard has given a whole new dimension to the teaching and learning experience. Now, virtually all lessons are introduced using interactive flipcharts that can be highlighted and manipulated using an innovative range of software tools. As a result, students are more engaged in their learning and are keen to explore the ActivBoard for themselves,\u201d she added.",
      "Aim of the trainings: SEC-Consultant designed and implemented trainings on capacity building for the partner College for Women's teachers, enabling them to understand and adopt new technology in education, and explore issues of trust, acceptance and understanding around teaching methodology and lesson planning within a pedagogical framework. The HED nominated 17 (68%) computer-literate teachers and 8 (32%) computer-illiterate teachers.",
      "Lesson plan: one of the main objectives was to encourage teachers to develop their own lesson plans using Active Inspire; 76% of teachers developed lesson plans per the TPACK framework, while the remaining 24% cited limited access to computers at home or time constraints.",
      "Principal recommendation: all classrooms should be equipped with Activclassroom technologies, a sanctioned IT expert post should support training, wider teacher training and professional development opportunities should be developed, and more electronic lesson materials should be created to cover the whole curriculum across age ranges.",
      "Participants feedback: most teachers agreed the technology diversified their teaching strategies and increased their ICT abilities and confidence. Pupils enjoy lessons with the ActivBoard and are eager to take their turn using it \u2014 supported by active classrooms, internet connectivity, new teaching methods and professional development, and localized digital content."
    ]
  },
  {
    slug:"lawrence-college-goragalli",
    title:"A Key Note from Lawrence College, Goragalli, Pakistan",
    image:"https://www.setpakistan.com/wp-content/uploads/2018/10/036d1d8fb8877af875cdbaf6bf040a5c.jpg",
    date:"October 19, 2018",
    quote:"Due to ActivBoard it is much easier for teachers to teach more effectively. The teaching experience with ActivBoard is easy, neat and clean, effective, meeting students' demands and it also provides the maximum resources needed to teach; in addition it also develops the creative approach of the students and teachers. Interactive whiteboards is the step taken in the right direction. Activboard is a breakthrough in the present system of teaching, we find it easy, comprehensive and teachers can better teach to the class by turning to different areas of student interests. It is a treasure of knowledge that gets opened. The students and teachers both take keen interest. This is a step taken in the right direction and at the right moment because the world is reduced to a global village and our students have to compete at the international level; with such new technology and interactive learning they find it easy to settle down and compete at the world level and we are appreciative of SE Group to introduce us to such technology. With Activboard the whole education system of Pakistan will not only flourish but will go up by leaps and bounds. This is a big step and it is going to contribute comprehensibly towards bringing Pakistan with other nations.",
    author:"Master Raja Arjasab Khan Zafar",
    authorRole:"Head Master Senior School, Lawrence College, GoraGalli, Murree"
  }
];
window.PROJECTS = PROJECTS;
window.SUCCESS_STORIES = SUCCESS_STORIES;

function renderProjectCards(containerId){
  const mount = document.getElementById(containerId);
  if(!mount) return;
  mount.innerHTML = PROJECTS.map(p=>`
    <a href="project.html?slug=${p.slug}" class="work-card glass">
      <div class="img-wrap"><img src="${p.image}" alt="${p.title}"></div>
      <div class="content">
        <div class="cat">${p.categories.join(' &middot; ')}</div>
        <h4>${p.title}</h4>
      </div>
    </a>`).join('');
}

function renderStoryCards(containerId){
  const mount = document.getElementById(containerId);
  if(!mount) return;
  mount.innerHTML = SUCCESS_STORIES.map(s=>{
    const excerpt = s.quote ? s.quote.slice(0,140)+'\u2026' : (s.paragraphs && s.paragraphs[0] ? s.paragraphs[0].slice(0,140)+'\u2026' : '');
    return `
    <a href="story.html?slug=${s.slug}" class="work-card glass">
      <div class="img-wrap"><img src="${s.image}" alt="${s.title}"></div>
      <div class="content">
        <div class="cat">${s.date || ''}</div>
        <h4>${s.title}</h4>
        <p style="font-size:13px;color:var(--muted);margin-top:8px;">${excerpt}</p>
      </div>
    </a>`;
  }).join('');
}

document.addEventListener('DOMContentLoaded', ()=>{
  renderHeader();
  renderFooter();
  renderAIWidget();
  renderWhatsApp();
  initTheme();
  initCursor();
  initMagnetic();
  initReveal();
  initTabs();
  renderProjectCards('project-cards');
  renderStoryCards('story-cards');
  // re-bind magnetic/cursor for cards injected just above
  initMagnetic();
  // re-run reveal + cursor binding since cards were just injected
  initReveal();
});
