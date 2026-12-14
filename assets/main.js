const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const SCRIPT_SRC=(document.currentScript&&document.currentScript.src)||'';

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
    if(!e.classList.contains('in'))rvObserver.observe(e);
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

// ---------------- HEADER ----------------
const hdr=$('#hdr');
if(hdr){
  if(!hdr.innerHTML.trim()){
    hdr.innerHTML=`<header class="hdr" id="site-hdr"><div class="wrap bar"><a class="logo" href="index.html"><img src="assets/mark.webp" alt="" width="39" height="39"><span><span class="b">GS</span>Web<span class="o">IT</span></span></a>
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
  }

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

// ---------------- LAZY WIDGET LOADER (UNFREEZE FIRST SCREEN ON PHONES) ----------------
window._gs={$,$$,ico,IG_URL,igLogo,here,showToast,submitAutomatedInquiry,observeReveals,svc,widgetsLoaded:false};

let widgetsPromise=null;
function loadWidgets(){
  if(widgetsPromise)return widgetsPromise;
  widgetsPromise=new Promise((resolve,reject)=>{
    if(window._gs.widgetsLoaded){resolve();return;}
    const s=document.createElement('script');
    s.src=SCRIPT_SRC?new URL('widgets.js',SCRIPT_SRC).href:'assets/widgets.js';
    s.async=true;
    s.onload=resolve;
    s.onerror=reject;
    document.body.appendChild(s);
  });
  return widgetsPromise;
}

window.openInquiryModal=preselect=>loadWidgets().then(()=>window.openInquiryModal(preselect));
window.openPreviewModal=idOrIdx=>loadWidgets().then(()=>window.openPreviewModal(idOrIdx));

document.addEventListener('click',e=>{
  const trigger=e.target.closest('[data-open-inq]');
  if(trigger){
    e.preventDefault();
    loadWidgets().then(()=>window.openInquiryModal(trigger.dataset.openInq||''));
  }
});

// Defer icons, FAQ bindings, contact form & below-the-fold widgets until after first paint
function initSecondaryCore(){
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

  $$('section:not(.blue) .head, section .card, .quote, .faq>div, .split>*, .contact').forEach((el,i)=>{
    if(!el.classList.contains('rv')){
      el.classList.add('rv');
      el.style.setProperty('--d',((i%4)*0.06)+'s');
    }
  });
  observeReveals();
  updateOnScroll();

  try{
    localStorage.removeItem('gs-cookie-consent');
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

const scheduleAfterPaint=window.requestIdleCallback
  ? cb=>window.requestIdleCallback(cb,{timeout:450})
  : cb=>setTimeout(cb,60);

requestAnimationFrame(()=>{
  setTimeout(()=>{
    initSecondaryCore();
    scheduleAfterPaint(loadWidgets);
  },0);
});
