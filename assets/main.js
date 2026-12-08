const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];

// ---------------- DARK / LIGHT THEME ----------------
const sunSvg='<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
const moonSvg='<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>';

function getInitialTheme(){
  try{
    const saved=localStorage.getItem('gs-theme');
    if(saved==='dark'||saved==='light')return saved;
  }catch(_){}
  return 'light';
}

function applyTheme(theme){
  document.documentElement.setAttribute('data-theme',theme);
  try{localStorage.setItem('gs-theme',theme);}catch(_){}
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta)meta.setAttribute('content',theme==='dark'?'#0b1120':'#1f4fd1');
  const btn=$('#theme-toggle');
  if(btn){
    btn.innerHTML=theme==='dark'?sunSvg:moonSvg;
    btn.setAttribute('aria-label',theme==='dark'?'Switch to light mode':'Switch to dark mode');
    btn.setAttribute('title',theme==='dark'?'Switch to light mode':'Switch to dark mode');
  }
}
applyTheme(getInitialTheme());

const IC={
  design:'M12 3a9 9 0 100 18c1.7 0 2-1 1.4-2-.6-1 0-2 1.2-2H17a4 4 0 004-4c0-5-4-10-9-10zM7.5 11h.01M10 7h.01M15 7h.01',
  dev:'M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14',
  mkt:'M3 17l6-6 4 4 8-8M15 7h6v6',
  wp:'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  sup:'M4 14v-2a8 8 0 0116 0v2M4 14h3v5H4zM17 14h3v5h-3z'
};
const ico=k=>`<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="${IC[k]||IC.dev}"/></svg>`;

const GS_TEMPLATES=[
  {
    id:'nova',
    title:'Studio Nova — Creative Agency',
    category:'business',
    catLabel:'Agency & Business',
    color:'#ff5a36',
    url:'templates/nova/index.html',
    metric:'11.3 KB lean HTML · 136 ms DOM load with built-in lead inquiry form',
    desc:'Bricolage Grotesque & Instrument Sans layout with word-animated hero, 3D tilt cards, studio photo gallery, pricing tiers, FAQ, and enquiry form.',
    features:['Word Hero Reveal','3D Tilt Cards','Pricing & FAQ','Studio Gallery']
  },
  {
    id:'pulse',
    title:'Pulse — Mira Vale Creator Kit',
    category:'editorial',
    catLabel:'Creator & Media',
    color:'#7c5cff',
    url:'templates/pulse/index.html',
    metric:'9.2 KB HTML · Instant interactive rate cards & direct sponsorship CTAs',
    desc:'Dark neon bento creator & media kit featuring character-split hero, rotating roles, live marquee, interactive glow cards, stats, and collab rates.',
    features:['Dark Neon Bento','Rotating Roles','Magnetic CTAs','Media Kit Rates']
  },
  {
    id:'harbor',
    title:'Harbor Bakehouse — Café & Shop',
    category:'business',
    catLabel:'Local & Hospitality',
    color:'#2a4bff',
    url:'templates/harbor/index.html',
    metric:'10.9 KB HTML · Live open/closed indicator & instant table booking flow',
    desc:'Fraunces & Outfit storefront with live open/closed badge, ticker strip, stacked service slabs, menu board, sideways gallery rail, and table booking.',
    features:['Live Open Status','Interactive Menu','Horizontal Rail','Table Booking']
  },
  {
    id:'anaheez-editorial',
    title:'Anaheez Patel — Editorial Luxury',
    category:'editorial',
    catLabel:'Luxury & Editorial',
    color:'#7a1f2b',
    url:'templates/anaheez-editorial.html',
    metric:'Zero-framework editorial build · Built-in advisory booking intake form',
    desc:'High-fashion editorial layout featuring Cormorant Garamond typography, arched portrait frame, infinite marquee, advisory showcase, and enquiry form.',
    features:['Arched Portrait','Infinite Marquee','Scroll Reveals','Journal & Advisory']
  },
  {
    id:'anaheez-bento',
    title:'Anaheez Patel — Bento Studio',
    category:'editorial',
    catLabel:'Bento Portfolio',
    color:'#0e2b25',
    url:'templates/anaheez-bento.html',
    metric:'Single-file bento portfolio · Sticky CTA routing & fast first paint',
    desc:'Emerald & cream bento-grid architecture with a sticky navigation sidebar, Fraunces display type, four focus lenses, and integrated enquiry block.',
    features:['Sticky Sidebar','12-Col Bento Grid','Hover Cards','Editorial Quote']
  },
  {
    id:'naresh-fitness',
    title:'Naresh Kumar — Mr. India Coaching',
    category:'fitness',
    catLabel:'Fitness & Coaching',
    color:'#F28C1B',
    url:'templates/naresh-fitness.html',
    metric:'21.5 KB single-file funnel · 6-step client qualification & lead routing',
    desc:'Bold Anton display typography, animated stats counters, adaptive dark/light mode, FAQ accordion, and a 6-step interactive client qualification quiz.',
    features:['6-Step Quiz Form','Animated Counters','Progress Bar','FAQ Accordion']
  },
  {
    id:'richa-yoga',
    title:'Richa Kumar — Power Yoga & Prenatal',
    category:'wellness',
    catLabel:'Wellness & Yoga',
    color:'#d9694a',
    url:'templates/richa-yoga.html',
    metric:'6-step automated class booking wizard, live batch seats & e-signature pad',
    desc:'Calming animated breathing orb, live batch seat trackers, 6-step booking wizard with signature canvas pad, payment UI, and studio analytics dashboard.',
    features:['Breathing Orb','6-Step Booking','Signature Pad','Studio Dashboard']
  }
];
window.GS_TEMPLATES=GS_TEMPLATES;

const rawHere=location.pathname.split('/').pop()||'index.html';
const here=rawHere.includes('.')?rawHere:`${rawHere}.html`;
const links=[
  ['index.html','Home'],
  ['templates.html','Templates'],
  ['about.html','About'],
  ['services.html','Services'],
  ['contact.html','Contact']
];
const svc=[
  ['web-design','Web Design'],
  ['web-development','Web Development'],
  ['digital-marketing','Digital Marketing'],
  ['wordpress','WordPress Development'],
  ['support','Support & Maintenance']
];
const on=h=>here===h?' on':'';

// ---------------- SCROLL REVEAL OBSERVER ----------------
const rvObserver=('IntersectionObserver' in window)?new IntersectionObserver(entries=>{
  entries.forEach(en=>{
    if(en.isIntersecting){
      en.target.classList.add('in');
      rvObserver.unobserve(en.target);
    }
  });
},{threshold:0.06,rootMargin:'0px 0px -20px 0px'}):null;

function observeReveals(root=document){
  const els=$$('.rv',root);
  if(!rvObserver){
    els.forEach(e=>e.classList.add('in'));
    return;
  }
  els.forEach(e=>{
    if(e.classList.contains('in'))return;
    const rect=e.getBoundingClientRect();
    if(rect.top<window.innerHeight&&rect.bottom>0){
      e.classList.add('in');
    }else{
      rvObserver.observe(e);
    }
  });
}

// ---------------- UI CHROME (Progress bar, Back-to-top, Toast) ----------------
const prog=document.createElement('div');
prog.id='scroll-prog';
document.body.prepend(prog);

const btt=document.createElement('button');
btt.id='btt';
btt.setAttribute('aria-label','Back to top');
btt.innerHTML='<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24"><path d="M18 15l-6-6-6 6"/></svg>';
btt.onclick=()=>window.scrollTo({top:0,behavior:'smooth'});
document.body.append(btt);

const toastEl=document.createElement('div');
toastEl.id='toast';
toastEl.setAttribute('role','status');
toastEl.setAttribute('aria-live','polite');
document.body.append(toastEl);

let toastTimer;
function showToast(msg){
  toastEl.textContent=msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>toastEl.classList.remove('show'),3000);
}
window.showToast=showToast;

const IG_URL='https://www.instagram.com/gswebit/?hl=en';
const igLogo=(id,size=20)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><defs><radialGradient id="${id}" cx="30%" cy="107%" r="150%"><stop offset="0%" stop-color="#fdf497"/><stop offset="5%" stop-color="#fdf497"/><stop offset="45%" stop-color="#fd5949"/><stop offset="60%" stop-color="#d6249f"/><stop offset="90%" stop-color="#285AEB"/></radialGradient></defs><rect x="2" y="2" width="20" height="20" rx="6" fill="url(#${id})"/><rect x="6.2" y="6.2" width="11.6" height="11.6" rx="3.4" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="12" r="2.8" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="16.1" cy="7.9" r="0.95" fill="#fff"/></svg>`;

// ---------------- AUTOMATED EMAIL SUBMISSION (NO mailto: POPUP) ----------------
const FORMSUBMIT_ENDPOINT='https://formsubmit.co/ajax/gswebit23@gmail.com';

async function submitAutomatedInquiry(form,onSuccess,onError){
  const btn=form.querySelector('button[type="submit"]');
  const origText=btn?btn.innerHTML:'';
  const fd=new FormData(form);
  const name=(fd.get('name')||'').toString().trim();
  const email=(fd.get('email')||'').toString().trim();
  const phone=(fd.get('phone')||'').toString().trim();
  const topic=(fd.get('topic')||'General Inquiry').toString().trim();
  const msg=(fd.get('msg')||'').toString().trim();

  if(location.protocol==='file:'){
    onError(new Error('This page is opened via file://. Run it through a web server (http://localhost or live domain) so automated email delivery can send to gswebit23@gmail.com.'),{name,email,phone,topic,msg});
    return;
  }

  if(btn){
    btn.disabled=true;
    btn.innerHTML='<span class="spinner" style="width:15px;height:15px;border-width:2px;display:inline-block"></span> Sending…';
  }

  const body=new FormData();
  body.append('name',name);
  body.append('email',email);
  body.append('phone',phone||'Not provided');
  body.append('topic',topic);
  body.append('message',msg||'No additional message provided.');
  body.append('source_page',here);
  body.append('_replyto',email);
  body.append('_subject',`New GSWebIT Inquiry: ${topic} — from ${name}`);
  body.append('_template','table');
  body.append('_captcha','false');

  try{
    const res=await fetch(FORMSUBMIT_ENDPOINT,{
      method:'POST',
      headers:{'Accept':'application/json'},
      body
    });
    const data=await res.json().catch(()=>({}));
    if(res.ok&&(data.success===true||data.success==='true')){
      onSuccess({name,email,phone,topic,msg});
    }else{
      throw new Error(data.message||'FormSubmit returned an unconfirmed response. Check gswebit23@gmail.com for an activation email.');
    }
  }catch(err){
    onError(err,{name,email,phone,topic,msg});
  }finally{
    if(btn){
      btn.disabled=false;
      btn.innerHTML=origText;
    }
  }
}

// ---------------- HEADER, CTA & FOOTER ----------------
const hdr=$('#hdr');
if(hdr){
  hdr.innerHTML=`<header class="hdr" id="site-hdr"><div class="wrap bar"><a class="logo" href="index.html"><img src="assets/mark.png" alt="" width="39" height="39"><span><span class="b">GS</span>Web<span class="o">IT</span></span></a>
  <nav class="nav" aria-label="Main">${links.map(([h,t])=>{
    if(h==='services.html')return `<div class="dd"><a class="${on(h)}" href="${h}">${t} ▾</a><div class="dd-menu">${svc.map(([i,n])=>`<a href="services.html#${i}">${n}</a>`).join('')}</div></div>`;
    return `<a class="${on(h)}" href="${h}">${t}</a>`;
  }).join('')}</nav>
  <div class="hdr-right">
    <button type="button" class="theme-btn" id="theme-toggle" aria-label="Toggle color mode"></button>
    <div class="hdr-actions"><a class="ig-link" href="${IG_URL}" target="_blank" rel="noopener" title="GSWebIT on Instagram" aria-label="GSWebIT on Instagram">${igLogo('igGradHdr',20)}</a><button type="button" class="btn acc sm" data-open-inq>Inquire now</button></div>
    <button class="burger" id="burger" aria-label="Menu" aria-expanded="false"><svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
  </div></div>
  <nav class="mnav" id="mnav" hidden>${links.map(([h,t])=>`<a class="${on(h)}" href="${h}">${t}</a>`).join('')}<div style="display:flex;align-items:center;justify-content:space-between;padding:.65rem 0"><a class="mnav-cta" href="contact.html">Inquire now →</a><a class="ig-link" href="${IG_URL}" target="_blank" rel="noopener" title="GSWebIT on Instagram" aria-label="GSWebIT on Instagram">${igLogo('igGradMob',20)}</a></div></nav></header>`;

  applyTheme(document.documentElement.getAttribute('data-theme')||'light');
  $('#theme-toggle').onclick=()=>{
    const next=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';
    applyTheme(next);
    showToast(next==='dark'?'Dark mode enabled':'Light mode enabled');
  };

  $('#burger').onclick=e=>{
    const m=$('#mnav');
    m.hidden=!m.hidden;
    e.currentTarget.setAttribute('aria-expanded',!m.hidden);
  };
}

const c=$('#cta');
if(c){
  c.className='cta '+(c.dataset.bg||'blue');
  c.innerHTML=`<div class="cta-box rv"><div class="cta-in"><p class="eyebrow">Get started</p><h2>Book Your Appointment Now</h2><p>Tell us about your project or pick one of our live website templates and we'll get back to you within one business day.</p><div class="btns" style="justify-content:center;margin-top:1.25rem"><button type="button" class="btn acc" data-open-inq>Book now</button><a class="btn line" href="templates.html">Browse templates</a></div></div></div>`;
}

const ftr=$('#ftr');
if(ftr){
  ftr.innerHTML=`<footer class="ftr"><div class="wrap ftr-in"><div class="ftr-brand"><img class="ftr-logo" src="assets/logo-full.png" alt="GSWebIT Studio logo"><div class="ftr-brand-meta"><p>gswebit23@gmail.com<br>+91 70429 90297 · +91 88825 11942</p><a class="ig-link ftr-ig" href="${IG_URL}" target="_blank" rel="noopener" title="GSWebIT on Instagram" aria-label="GSWebIT on Instagram">${igLogo('igGradFtr',20)}</a></div></div>
  <div><h3>Services</h3><ul>${svc.map(([i,n])=>`<li><a href="services.html#${i}">${n}</a></li>`).join('')}</ul></div>
  <div><h3>Explore</h3><ul><li><a href="templates.html">Templates</a></li><li><a href="about.html">About</a></li><li><a href="contact.html">Contact</a></li><li><a href="terms.html">Terms &amp; Policy</a></li><li><a href="imprint.html">Imprint</a></li></ul></div>
  <div class="ftr-cta"><div><h3>Have a project in mind?</h3><p>Tell us about it and we'll take it from there.</p></div><button type="button" class="btn wht" data-open-inq>Inquire now</button></div></div>
  <div class="legal"><div class="wrap"><span>© ${new Date().getFullYear()} GSWebIT. All rights reserved.</span><span class="legal-links"><a href="terms.html">Terms &amp; Conditions</a> · <a href="terms.html#privacy">Privacy Policy</a> · <a href="imprint.html">Imprint</a> · <button type="button" class="legal-btn" id="cookie-prefs-btn">Cookie preferences</button></span></div></div></footer>`;
}

let scrollTick=false;
function updateOnScroll(){
  scrollTick=false;
  const d=document.documentElement;
  const max=Math.max(d.scrollHeight-innerHeight,1);
  prog.style.transform=`scaleX(${Math.min(Math.max(scrollY/max,0),1)})`;
  const sh=$('#site-hdr');
  if(sh)sh.classList.toggle('scrolled',scrollY>12);
  btt.classList.toggle('on',scrollY>420);
}
addEventListener('scroll',()=>{
  if(!scrollTick){
    scrollTick=true;
    requestAnimationFrame(updateOnScroll);
  }
},{passive:true});
updateOnScroll();

$$('[data-ico]').forEach(e=>e.innerHTML=ico(e.dataset.ico));
$$('.faq button').forEach(b=>b.onclick=()=>{
  const p=b.nextElementSibling;
  p.hidden=!p.hidden;
  b.setAttribute('aria-expanded',!p.hidden);
  b.lastElementChild.textContent=p.hidden?'+':'–';
  b.lastElementChild.style.transform=p.hidden?'':'rotate(180deg)';
});
const faqMoreBtn=$('#faq-more-btn');
if(faqMoreBtn){
  faqMoreBtn.onclick=()=>{
    const expanded=faqMoreBtn.getAttribute('aria-expanded')==='true';
    const next=!expanded;
    $$('.faq .faq-extra').forEach(el=>{
      el.hidden=!next;
      if(next)el.classList.add('in');
    });
    faqMoreBtn.setAttribute('aria-expanded',next);
    faqMoreBtn.textContent=next?'Show Less ↑':'Show More FAQs ↓';
  };
}

// Automated Contact Form (#cform on contact.html / services.html)
const cf=$('#cform');
if(cf){
  cf.onsubmit=e=>{
    e.preventDefault();
    const ok=$('#ok');
    const errEl=$('#form-err');
    if(ok)ok.hidden=true;
    if(errEl)errEl.hidden=true;

    submitAutomatedInquiry(
      cf,
      info=>{
        cf.reset();
        if(ok){
          ok.innerHTML=`<strong>Inquiry sent!</strong> Thanks, ${info.name}. Your message for <b>${info.topic}</b> has been delivered directly to GSWebIT. We will reply to <b>${info.email}</b> soon.`;
          ok.hidden=false;
        }
        showToast('Inquiry sent directly to GSWebIT!');
      },
      err=>{
        if(errEl){
          errEl.textContent=err.message||'Could not send automatically right now. Please try again or call +91 70429 90297.';
          errEl.hidden=false;
        }else if(ok){
          ok.textContent=err.message||'Could not send automatically right now.';
          ok.hidden=false;
        }
        showToast('Check message below form.');
      }
    );
  };
}

// ---------------- MODALS (LIVE PREVIEW & QUICK INQUIRY) ----------------
const modalHost=document.createElement('div');
modalHost.innerHTML=`
<div class="modal-backdrop" id="tpl-modal" role="dialog" aria-modal="true" aria-labelledby="tpl-modal-title" hidden>
  <div class="modal-panel">
    <div class="modal-bar">
      <div class="modal-title">
        <span class="live-dot" aria-hidden="true"></span>
        <h3 id="tpl-modal-title">Live Template Preview</h3>
        <span class="tpl-cat" id="tpl-modal-cat">Template</span>
      </div>
      <div class="modal-devices" role="group" aria-label="Preview viewport">
        <button type="button" class="active" data-dev="desktop">Desktop</button>
        <button type="button" data-dev="tablet">Tablet</button>
        <button type="button" data-dev="mobile">Mobile</button>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn line sm" id="tpl-reload" title="Replay animations">↻ Reload</button>
        <a class="btn brand sm" id="tpl-ext" href="#" target="_blank" rel="noopener">Open Full Site ↗</a>
        <button type="button" class="btn acc sm" id="tpl-use">Use This Template</button>
        <button type="button" class="modal-close" id="tpl-close" aria-label="Close preview">×</button>
      </div>
    </div>
    <div class="modal-stage" id="tpl-stage">
      <div class="preview-shell" id="preview-shell">
        <div class="preview-loader"><div class="spinner"></div><span>Loading live animated preview…</span></div>
        <iframe id="tpl-modal-iframe" title="Live template preview"></iframe>
      </div>
    </div>
    <div class="modal-foot">
      <span id="tpl-modal-desc">Interactive live demo</span>
      <div class="modal-nav">
        <button type="button" class="btn line sm" id="tpl-prev">← Prev</button>
        <button type="button" class="btn line sm" id="tpl-next">Next →</button>
      </div>
    </div>
  </div>
</div>

<div class="modal-backdrop" id="inq-modal" role="dialog" aria-modal="true" aria-labelledby="inq-modal-title" hidden>
  <div class="modal-panel compact">
    <div class="modal-bar">
      <div class="modal-title">
        <h3 id="inq-modal-title">Start Your Project</h3>
      </div>
      <button type="button" class="modal-close" id="inq-close" aria-label="Close inquiry popup">×</button>
    </div>
    <div class="inq-body">
      <form class="form" id="inq-form">
        <p class="sub" style="margin-top:0">Submit your details below — your inquiry goes straight to GSWebIT and we'll reply directly to your email.</p>
        <label>Your Name *<input required name="name" id="inq-name" placeholder="Enter your full name"></label>
        <label>Your Email (for reply) *<input required type="email" name="email" id="inq-email" placeholder="you@gmail.com"></label>
        <label>Phone / WhatsApp<input type="tel" name="phone" id="inq-phone"></label>
        <label>Selected Template / Service
          <select name="topic" id="inq-topic">
            <option value="Full website build">Full website build</option>
            ${GS_TEMPLATES.map(t=>`<option value="Template: ${t.title}">Template: ${t.title}</option>`).join('')}
            <option value="Web design & redesign">Web design &amp; redesign</option>
            <option value="WordPress / WooCommerce">WordPress / WooCommerce</option>
            <option value="Digital Marketing">Digital Marketing</option>
            <option value="Support & Maintenance">Support &amp; Maintenance</option>
          </select>
        </label>
        <label>Project Details<textarea name="msg" id="inq-msg" rows="3" placeholder="Share your business, timeline, or customization ideas..."></textarea></label>
        <p id="inq-err" role="alert" hidden></p>
        <div style="display:flex;gap:.65rem;flex-wrap:wrap;align-items:center;justify-content:space-between;margin-top:.25rem">
          <span style="font-size:.78rem;color:var(--mut)">Or call: <a href="tel:+917042990297" class="inq-phone-link">+91 70429 90297</a></span>
          <button type="submit" class="btn acc">Send Request →</button>
        </div>
      </form>
      <div class="inq-success" id="inq-success" hidden>
        <div class="inq-check">✓</div>
        <h3 style="font-size:1.35rem;margin-bottom:.4rem">Inquiry Sent!</h3>
        <p class="sub" style="margin:0 auto 1.25rem">Thanks! Your request for <b id="inq-chosen"></b> has been sent straight to GSWebIT. We'll reply directly to <b id="inq-reply-email"></b> within one business day.</p>
        <div style="display:flex;gap:.65rem;justify-content:center;flex-wrap:wrap">
          <button type="button" class="btn acc" id="inq-done">Done</button>
          <button type="button" class="btn line" id="inq-reset">Send Another</button>
        </div>
      </div>
    </div>
  </div>
</div>`;
document.body.append(modalHost);

const tplModal=$('#tpl-modal'),
      tplIframe=$('#tpl-modal-iframe'),
      previewShell=$('#preview-shell'),
      tplStage=$('#tpl-stage'),
      inqModal=$('#inq-modal');
let activeTplIdx=0;

function syncModalLock(){
  const anyOpen=tplModal.classList.contains('open')||inqModal.classList.contains('open');
  document.body.classList.toggle('modal-open',anyOpen);
}

function setDevice(dev){
  $$('.modal-devices button').forEach(b=>b.classList.toggle('active',b.dataset.dev===dev));
  previewShell.classList.remove('tablet','mobile');
  tplStage.classList.toggle('padded',dev!=='desktop');
  if(dev==='tablet')previewShell.classList.add('tablet');
  if(dev==='mobile')previewShell.classList.add('mobile');
}
$$('.modal-devices button').forEach(b=>b.onclick=()=>setDevice(b.dataset.dev));

function openPreviewModal(idOrIdx){
  const idx=typeof idOrIdx==='number'?idOrIdx:GS_TEMPLATES.findIndex(t=>t.id===idOrIdx);
  activeTplIdx=idx>=0?idx:0;
  const tpl=GS_TEMPLATES[activeTplIdx];
  $('#tpl-modal-title').textContent=tpl.title;
  $('#tpl-modal-cat').textContent=tpl.catLabel;
  $('#tpl-modal-desc').textContent=tpl.desc;
  $('#tpl-ext').href=tpl.url;
  previewShell.classList.remove('ready');
  tplIframe.src=tpl.url;
  tplModal.hidden=false;
  requestAnimationFrame(()=>tplModal.classList.add('open'));
  syncModalLock();
}
window.openPreviewModal=openPreviewModal;

tplIframe.addEventListener('load',()=>{
  if(tplIframe.getAttribute('src'))previewShell.classList.add('ready');
});

function closePreviewModal(){
  tplModal.classList.remove('open');
  setTimeout(()=>{
    if(!tplModal.classList.contains('open')){
      tplModal.hidden=true;
      tplIframe.removeAttribute('src');
    }
  },250);
  syncModalLock();
}

$('#tpl-close').onclick=closePreviewModal;
tplModal.addEventListener('click',e=>{if(e.target===tplModal)closePreviewModal()});
$('#tpl-reload').onclick=()=>{
  const tpl=GS_TEMPLATES[activeTplIdx];
  previewShell.classList.remove('ready');
  tplIframe.src='about:blank';
  setTimeout(()=>{tplIframe.src=tpl.url},40);
};
$('#tpl-prev').onclick=()=>openPreviewModal((activeTplIdx-1+GS_TEMPLATES.length)%GS_TEMPLATES.length);
$('#tpl-next').onclick=()=>openPreviewModal((activeTplIdx+1)%GS_TEMPLATES.length);
$('#tpl-use').onclick=()=>{
  const tpl=GS_TEMPLATES[activeTplIdx];
  closePreviewModal();
  setTimeout(()=>openInquiryModal('Template: '+tpl.title),200);
};

function openInquiryModal(preselect){
  const form=$('#inq-form'),succ=$('#inq-success'),err=$('#inq-err');
  form.hidden=false;
  succ.hidden=true;
  if(err)err.hidden=true;
  if(preselect){
    const sel=$('#inq-topic');
    const opt=[...sel.options].find(o=>o.value===preselect);
    if(opt)sel.value=preselect;
  }
  inqModal.hidden=false;
  requestAnimationFrame(()=>{
    inqModal.classList.add('open');
    const nm=$('#inq-name');
    if(nm)nm.focus();
  });
  syncModalLock();
}
window.openInquiryModal=openInquiryModal;

function closeInquiryModal(){
  inqModal.classList.remove('open');
  setTimeout(()=>{if(!inqModal.classList.contains('open'))inqModal.hidden=true},250);
  syncModalLock();
}

$('#inq-close').onclick=closeInquiryModal;
$('#inq-done').onclick=closeInquiryModal;
inqModal.addEventListener('click',e=>{if(e.target===inqModal)closeInquiryModal()});
$('#inq-reset').onclick=()=>{$('#inq-form').hidden=false;$('#inq-success').hidden=true;$('#inq-err').hidden=true};

$('#inq-form').onsubmit=e=>{
  e.preventDefault();
  const errEl=$('#inq-err');
  if(errEl)errEl.hidden=true;
  submitAutomatedInquiry(
    e.target,
    info=>{
      $('#inq-chosen').textContent=info.topic;
      $('#inq-reply-email').textContent=info.email;
      e.target.reset();
      $('#inq-form').hidden=true;
      $('#inq-success').hidden=false;
      showToast('Inquiry sent directly to GSWebIT!');
    },
    err=>{
      if(errEl){
        errEl.textContent=err.message||'Could not send right now. Please check your connection or call +91 70429 90297.';
        errEl.hidden=false;
      }
      showToast('Check message inside popup.');
    }
  );
};

document.addEventListener('click',e=>{
  const trigger=e.target.closest('[data-open-inq]');
  if(trigger){
    e.preventDefault();
    openInquiryModal(trigger.dataset.openInq||'');
  }
});

document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(tplModal.classList.contains('open'))closePreviewModal();
    if(inqModal.classList.contains('open'))closeInquiryModal();
  }else if(tplModal.classList.contains('open')){
    if(e.key==='ArrowLeft')$('#tpl-prev').click();
    if(e.key==='ArrowRight')$('#tpl-next').click();
  }
});

// ---------------- TEMPLATE CARDS RENDERER (LAZY STAGGERED HYDRATION) ----------------
function scaleFrame(frame){
  const iframe=frame.querySelector('iframe');
  if(!iframe)return;
  const w=frame.clientWidth;
  if(w>0)iframe.style.transform=`scale(${w/1280})`;
}

const frameObserver=('ResizeObserver' in window)?new ResizeObserver(entries=>{
  entries.forEach(en=>scaleFrame(en.target));
}):null;

const scheduleIdle=window.requestIdleCallback
  ? cb=>window.requestIdleCallback(cb,{timeout:600})
  : cb=>setTimeout(cb,150);

let lazyQueue=[];
let lazyTimer=null;
let tplFrameObserver=null;

function pumpLazyFrames(){
  if(lazyTimer||!lazyQueue.length)return;
  const frame=lazyQueue.shift();
  if(!frame||!frame.isConnected){
    pumpLazyFrames();
    return;
  }
  const iframe=frame.querySelector('iframe');
  if(iframe&&iframe.dataset.src&&!iframe.getAttribute('src')){
    scheduleIdle(()=>{
      if(!frame.isConnected)return;
      iframe.src=iframe.dataset.src;
      delete iframe.dataset.src;
      setTimeout(()=>frame.classList.add('loaded'),1200);
    });
  }
  lazyTimer=setTimeout(()=>{
    lazyTimer=null;
    pumpLazyFrames();
  },180);
}

function enqueueLazyFrame(frame){
  if(lazyQueue.includes(frame))return;
  lazyQueue.push(frame);
  pumpLazyFrames();
}

function renderTemplateCards(containerId='tpl-grid',filter='all'){
  const grid=document.getElementById(containerId);
  if(!grid)return;
  if(tplFrameObserver)tplFrameObserver.disconnect();
  lazyQueue=[];
  if(lazyTimer){clearTimeout(lazyTimer);lazyTimer=null;}

  const limit=parseInt(grid.dataset.limit||'0',10);
  const homeResponsive=grid.classList.contains('g3-home')&&limit===3;
  let items=GS_TEMPLATES.filter(t=>filter==='all'||t.category===filter);
  if(limit>0)items=items.slice(0,homeResponsive?4:limit);

  const countEl=document.getElementById('tpl-count');
  if(countEl)countEl.textContent=`Showing ${items.length} of ${GS_TEMPLATES.length} templates`;

  grid.innerHTML=items.map((t,idx)=>`
    <article class="tpl-card rv${homeResponsive&&idx===3?' mob-only-tpl':''}" style="--d:${(idx%3)*0.07}s" data-tpl-id="${t.id}">
      <div class="tpl-chrome">
        <div class="tpl-dots" aria-hidden="true"><span></span><span></span><span></span></div>
        <div class="tpl-url"><span class="live-dot"></span><span>${t.title.split(' — ')[0]}</span></div>
      </div>
      <div class="tpl-frame">
        <iframe data-src="${t.url}" title="${t.title} homepage preview" tabindex="-1"></iframe>
        <div class="tpl-skeleton">Loading live preview…</div>
        <button type="button" class="tpl-frame-hit" data-preview="${t.id}" aria-label="Open live preview of ${t.title}"></button>
        <div class="tpl-hover">
          <button type="button" class="tpl-hover-pill pri" data-preview="${t.id}">▶ Live Preview</button>
        </div>
      </div>
      <div class="tpl-body">
        <div class="tpl-meta">
          <span class="tpl-cat">${t.catLabel}</span>
          <span class="tpl-swatch" style="background:${t.color}" title="Primary theme accent"></span>
        </div>
        <h3>${t.title}</h3>
        <p>${t.desc}</p>
        ${t.metric?`<p class="tpl-proof">${t.metric}</p>`:''}
        <div class="tpl-chips">${t.features.map(f=>`<span>${f}</span>`).join('')}</div>
        <div class="tpl-actions">
          <button type="button" class="btn brand sm" data-preview="${t.id}">▶ Live Preview</button>
          <button type="button" class="btn acc sm" data-open-inq="Template: ${t.title}">Customize</button>
          <button type="button" class="btn line sm btn-icon" data-copy="${t.url}" title="Copy preview link" aria-label="Copy link for ${t.title}">
            <svg width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>
          </button>
        </div>
      </div>
    </article>`).join('');

  if('IntersectionObserver' in window&&!tplFrameObserver){
    tplFrameObserver=new IntersectionObserver(entries=>{
      entries.forEach(en=>{
        if(en.isIntersecting){
          tplFrameObserver.unobserve(en.target);
          enqueueLazyFrame(en.target);
        }
      });
    },{rootMargin:'650px'});
  }

  $$('.tpl-frame',grid).forEach(frame=>{
    const iframe=frame.querySelector('iframe');
    iframe.addEventListener('load',()=>{
      if(iframe.getAttribute('src'))frame.classList.add('loaded');
    });
    scaleFrame(frame);
    if(frameObserver)frameObserver.observe(frame);
    if(tplFrameObserver){
      tplFrameObserver.observe(frame);
    }else{
      enqueueLazyFrame(frame);
    }
  });

  $$('[data-preview]',grid).forEach(el=>{
    el.addEventListener('click',()=>openPreviewModal(el.dataset.preview));
  });

  $$('[data-copy]',grid).forEach(btn=>{
    btn.addEventListener('click',()=>{
      const full=new URL(btn.dataset.copy,location.href).href;
      if(navigator.clipboard)navigator.clipboard.writeText(full).catch(()=>{});
      showToast('Template link copied to clipboard!');
    });
  });

  observeReveals(grid);
}
window.renderTemplateCards=renderTemplateCards;

if(document.getElementById('tpl-grid')){
  renderTemplateCards('tpl-grid','all');
  $$('.tpl-filter').forEach(btn=>{
    btn.addEventListener('click',()=>{
      $$('.tpl-filter').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      renderTemplateCards('tpl-grid',btn.dataset.filter);
    });
  });
}

// ---------------- COOKIE CONSENT & CONDITIONAL GTM ----------------
const CONSENT_KEY='gs-cookie-consent';
let gtmInjected=false;

function getCookieConsent(){
  try{
    const val=localStorage.getItem(CONSENT_KEY);
    return val==='accepted'||val==='declined'?val:null;
  }catch(_){
    return null;
  }
}

function clearAnalyticsCookies(){
  try{
    const parts=location.hostname.split('.');
    const domains=['',location.hostname];
    if(parts.length>=2)domains.push('.'+parts.slice(-2).join('.'));
    document.cookie.split(';').forEach(c=>{
      const name=c.split('=')[0].trim();
      if(/^(_ga|_gid|_gat)/.test(name)){
        domains.forEach(d=>{
          document.cookie=name+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'+(d?'; domain='+d:'');
        });
      }
    });
  }catch(_){}
}

function loadGTM(){
  if(gtmInjected)return;
  gtmInjected=true;
  window['ga-disable-GTM-M47TM2V2']=false;
  window.dataLayer=window.dataLayer||[];
  window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};
  window.gtag('js',new Date());
  const s=document.createElement('script');
  s.async=true;
  s.src='https://www.googletagmanager.com/gtm.js?id=GTM-M47TM2V2';
  document.head.appendChild(s);
}

const cookieBanner=document.createElement('aside');
cookieBanner.id='cookie-banner';
cookieBanner.setAttribute('role','dialog');
cookieBanner.setAttribute('aria-label','Cookie preferences');
cookieBanner.hidden=true;
cookieBanner.innerHTML=`
  <div class="cookie-copy">
    <strong>Cookies:</strong> Essential storage for theme only; Analytics (GTM) loads only if you accept. <a href="terms.html#privacy">Privacy Policy</a>
  </div>
  <div class="cookie-actions">
    <button type="button" class="btn line sm" id="cookie-decline">Decline</button>
    <button type="button" class="btn acc sm" id="cookie-accept">Accept</button>
  </div>`;
document.body.append(cookieBanner);

function syncCookieUi(){
  document.body.classList.toggle('has-cookie-banner',!cookieBanner.hidden);
}

$('#cookie-accept').onclick=()=>{
  try{localStorage.setItem(CONSENT_KEY,'accepted');}catch(_){}
  cookieBanner.hidden=true;
  syncCookieUi();
  loadGTM();
  showToast('Analytics cookies accepted');
};
$('#cookie-decline').onclick=()=>{
  try{localStorage.setItem(CONSENT_KEY,'declined');}catch(_){}
  window['ga-disable-GTM-M47TM2V2']=true;
  clearAnalyticsCookies();
  cookieBanner.hidden=true;
  syncCookieUi();
  showToast('Only essential storage enabled');
};
const cookiePrefsBtn=$('#cookie-prefs-btn');
if(cookiePrefsBtn){
  cookiePrefsBtn.onclick=()=>{
    cookieBanner.hidden=false;
    syncCookieUi();
    const accBtn=$('#cookie-accept');
    if(accBtn)accBtn.focus();
  };
}

const initialConsent=getCookieConsent();
if(initialConsent==='accepted'){
  loadGTM();
}else if(initialConsent==='declined'){
  window['ga-disable-GTM-M47TM2V2']=true;
  clearAnalyticsCookies();
}else{
  cookieBanner.hidden=false;
}
syncCookieUi();

// ---------------- AUTO-REVEALS ----------------
$$('section .head, section .card, .steps>div, .quote, .faq>div, .split>*, .contact').forEach((el,i)=>{
  if(!el.classList.contains('rv')){
    el.classList.add('rv');
    el.style.setProperty('--d',((i%4)*0.06)+'s');
  }
});
observeReveals();
