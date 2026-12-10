// ---------------- DEFERRED WIDGETS: CTA, FOOTER, MODALS, TEMPLATES, PROCESS ----------------
(()=>{
  const G=window._gs;
  if(!G||G.widgetsLoaded)return;
  G.widgetsLoaded=true;

  const {$,$$,ico,IG_URL,igLogo,here,showToast,submitAutomatedInquiry,observeReveals,svc}=G;

  const GS_TEMPLATES=[
    {
      id:'nova',
      title:'Studio Nova — Creative Agency',
      category:'business',
      catLabel:'Agency & Business',
      color:'#ff5a36',
      url:'templates/nova/index.html',
      metric:'11.3 KB HTML · 136 ms load & lead form',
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
      metric:'9.2 KB HTML · 13 ms load & collab rates',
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
      metric:'10.9 KB HTML · 10 ms load & table booking',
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
      metric:'Zero-framework HTML · Advisory booking flow',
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
      metric:'Single-file bento · Sticky inquiry routing',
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
      metric:'21.5 KB HTML · 10 ms load & 6-step quiz',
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
      metric:'40.6 KB HTML · 10 ms load & 6-step booking',
      desc:'Calming animated breathing orb, live batch seat trackers, 6-step booking wizard with signature canvas pad, payment UI, and studio analytics dashboard.',
      features:['Breathing Orb','6-Step Booking','Signature Pad','Studio Dashboard']
    }
  ];
  window.GS_TEMPLATES=GS_TEMPLATES;

  // ---------------- CTA & FOOTER ----------------
  const c=$('#cta');
  if(c&&!c.innerHTML){
    c.className='cta '+(c.dataset.bg||'blue');
    c.innerHTML=`<div class="cta-box rv"><div class="cta-in"><p class="eyebrow">Get started</p><h2>Book Your Appointment Now</h2><p>Tell us about your project or pick one of our live website templates and we'll get back to you within one business day.</p><div class="btns" style="justify-content:center;margin-top:1.25rem"><button type="button" class="btn acc" data-open-inq>Book now</button><a class="btn line" href="templates.html">Browse templates</a></div></div></div>`;
  }

  const ftr=$('#ftr');
  if(ftr&&!ftr.innerHTML){
    ftr.innerHTML=`<footer class="ftr"><div class="wrap ftr-in"><div class="ftr-brand"><img class="ftr-logo" src="assets/logo-full.webp" width="460" height="435" alt="GSWebIT Studio logo"><div class="ftr-brand-meta"><p>gswebit23@gmail.com<br>+91 70429 90297 · +91 88825 11942</p><a class="ig-link ftr-ig" href="${IG_URL}" target="_blank" rel="noopener" title="GSWebIT on Instagram" aria-label="GSWebIT on Instagram">${igLogo('igGradFtr',20)}</a></div></div>
    <div><h3>Services</h3><ul>${svc.map(([i,n])=>`<li><a href="services.html#${i}">${n}</a></li>`).join('')}</ul></div>
    <div><h3>Explore</h3><ul><li><a href="templates.html">Templates</a></li><li><a href="about.html">About</a></li><li><a href="contact.html">Contact</a></li><li><a href="terms.html">Terms &amp; Policy</a></li><li><a href="imprint.html">Imprint</a></li></ul></div>
    <div class="ftr-cta"><div><h3>Have a project in mind?</h3><p>Tell us about it and we'll take it from there.</p></div><button type="button" class="btn wht" data-open-inq>Inquire now</button></div></div>
    <div class="legal"><div class="wrap"><span>© ${new Date().getFullYear()} GSWebIT. All rights reserved.</span><span class="legal-links"><a href="terms.html">Terms &amp; Conditions</a> · <a href="terms.html#privacy">Privacy Policy</a> · <a href="imprint.html">Imprint</a></span></div></div></footer>`;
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
          <label>Your Name *<input required name="name" id="inq-name" autocomplete="name" placeholder="Enter your full name"></label>
          <label>Your Email (for reply) *<input required type="email" name="email" id="inq-email" autocomplete="email" placeholder="you@gmail.com"></label>
          <label>Phone / WhatsApp<input type="tel" name="phone" id="inq-phone" autocomplete="tel"></label>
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

  // ---------------- ANIMATED PROCESS JOURNEY (STEP 1 -> STEP 4) ----------------
  (function initProcessJourney(){
    const stepsWrap=$('.sec.blue .steps');
    if(!stepsWrap)return;
    const cards=[...stepsWrap.children];
    if(cards.length!==4)return;

    const SCENES=[
      {
        badge:'Step 01 · Blueprint',
        title:'Stickman Audits Your Funnel',
        copy:'Map buyers, spot mobile drop-offs, and lock transparent fixed pricing before coding.',
        svg:`<svg class="proc-svg" viewBox="0 0 210 132" aria-hidden="true">
          <circle class="anim-pulse" cx="148" cy="48" r="24" fill="none" stroke="#60a5fa" stroke-width="2"/>
          <circle cx="148" cy="48" r="14" fill="none" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 3"/>
          <circle cx="148" cy="48" r="4" fill="#fbbf24"/>
          <g stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none">
            <circle cx="58" cy="36" r="10" fill="#1e3a8a"/>
            <path d="M58 46v32M58 88l-12 24M58 88l12 24M58 78v10"/>
            <path d="M58 55l-16 14"/>
            <g class="anim-cheer"><path d="M58 54l26-6"/><circle cx="94" cy="44" r="11" stroke="#fbbf24" fill="rgba(96,165,250,.22)"/><path d="M84 52l-6 6" stroke="#fbbf24"/></g>
          </g>
          <g class="anim-float">
            <circle cx="148" cy="48" r="9" fill="#fbbf24"/>
            <path d="M144 59h8M145 63h6" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round"/>
          </g>
        </svg>`
      },
      {
        badge:'Step 02 · UI Craft',
        title:'Stickman Sketches Clean UI',
        copy:'Design clear hierarchy, high-contrast copy, and responsive sections built to convert.',
        svg:`<svg class="proc-svg" viewBox="0 0 210 132" aria-hidden="true">
          <rect x="96" y="20" width="90" height="90" rx="8" fill="rgba(255,255,255,.08)" stroke="#60a5fa" stroke-width="2"/>
          <rect class="anim-draw" x="106" y="30" width="70" height="14" rx="4" fill="rgba(96,165,250,.35)" stroke="#93c5fd" stroke-width="1.5"/>
          <rect class="anim-draw" x="106" y="52" width="32" height="24" rx="4" fill="rgba(251,191,36,.32)" stroke="#fbbf24" stroke-width="1.5"/>
          <rect class="anim-draw" x="144" y="52" width="32" height="24" rx="4" fill="rgba(52,211,153,.28)" stroke="#34d399" stroke-width="1.5"/>
          <rect x="106" y="84" width="48" height="12" rx="6" fill="#fb923c"/>
          <g stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none">
            <circle cx="48" cy="38" r="10" fill="#1e3a8a"/>
            <path d="M48 48v40M48 88l-11 24M48 88l11 24M48 56l-14 14"/>
            <g class="anim-cheer"><path d="M48 56l32-12"/><path d="M80 44l14-6" stroke="#fbbf24" stroke-width="3.5"/></g>
          </g>
        </svg>`
      },
      {
        badge:'Step 03 · Build <1.5s',
        title:'Stickman Ships Lean Code',
        copy:'Hand-code fast HTML/CSS/JS, WordPress, or MERN/PHP systems with sub-1.5s speed.',
        svg:`<svg class="proc-svg" viewBox="0 0 210 132" aria-hidden="true">
          <rect x="88" y="36" width="96" height="62" rx="7" fill="#0f172a" stroke="#60a5fa" stroke-width="2"/>
          <rect class="anim-type1" x="98" y="48" width="52" height="5" rx="2.5" fill="#34d399"/>
          <rect class="anim-type2" x="98" y="59" width="72" height="5" rx="2.5" fill="#60a5fa"/>
          <rect class="anim-type3" x="98" y="70" width="44" height="5" rx="2.5" fill="#fbbf24"/>
          <rect class="anim-type1" x="98" y="81" width="62" height="5" rx="2.5" fill="#fb923c"/>
          <g class="anim-spin" stroke="#fbbf24" stroke-width="2.4" fill="none">
            <circle cx="176" cy="26" r="8" stroke-dasharray="4 3"/><circle cx="176" cy="26" r="2.5" fill="#fbbf24"/>
          </g>
          <g stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none">
            <circle cx="48" cy="40" r="10" fill="#1e3a8a"/>
            <path d="M48 50v38M48 88l-12 24M48 88l12 24"/>
            <path class="anim-cheer" d="M48 58l28 8M48 64l30 12"/>
          </g>
        </svg>`
      },
      {
        badge:'Step 04 · Launch & Grow',
        title:'Stickman Launches & Scales Leads',
        copy:'Deploy with SSL, SEO metadata, and continuous support to double booked leads.',
        svg:`<svg class="proc-svg" viewBox="0 0 210 132" aria-hidden="true">
          <g>
            <rect class="anim-bar1" x="128" y="84" width="12" height="28" rx="2" fill="#60a5fa"/>
            <rect class="anim-bar2" x="145" y="70" width="12" height="42" rx="2" fill="#34d399"/>
            <rect class="anim-bar3" x="162" y="54" width="12" height="58" rx="2" fill="#fbbf24"/>
          </g>
          <g class="anim-rocket">
            <path d="M108 32c10 0 18 14 18 30h-36c0-16 8-30 18-30z" fill="#fff" stroke="#fb923c" stroke-width="2"/>
            <circle cx="108" cy="48" r="5" fill="#1f4fd1"/>
            <path class="anim-flame" d="M101 64l7 18 7-18z" fill="#fb923c"/>
          </g>
          <g stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none">
            <circle cx="52" cy="40" r="10" fill="#1e3a8a"/>
            <path d="M52 50v38M52 88l-11 24M52 88l11 24"/>
            <g class="anim-cheer"><path d="M52 58l-18-16M52 58l18-16"/></g>
          </g>
        </svg>`
      }
    ];

    const runnerSvg=`<svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true" style="overflow:visible">
      <g stroke="#fff" stroke-width="2.6" stroke-linecap="round" fill="none">
        <g class="stick-head"><circle cx="21" cy="10" r="5.5" fill="#fbbf24" stroke="#fff" stroke-width="2"/></g>
        <path d="M21 15.5v12"/>
        <path class="stick-arm-l" style="transform-origin:21px 18px" d="M21 18l-7 5"/>
        <path class="stick-arm-r" style="transform-origin:21px 18px" d="M21 18l7 5"/>
        <path class="stick-leg-l" style="transform-origin:21px 27.5px" d="M21 27.5l-6 10.5"/>
        <path class="stick-leg-r" style="transform-origin:21px 27.5px" d="M21 27.5l6 10.5"/>
      </g>
    </svg>`;

    const stage=document.createElement('div');
    stage.className='proc-stage';
    stage.innerHTML=`
      <div class="proc-rail-wrap">
        <div class="proc-runner" id="proc-runner">${runnerSvg}</div>
        <div class="proc-track"><div class="proc-track-fill"></div></div>
        <div class="proc-nodes" role="tablist" aria-label="Build process steps">
          ${['Discover','Design','Develop','Launch'].map((lbl,i)=>`<button type="button" class="proc-node${i===0?' active passed':''}" role="tab" aria-selected="${i===0}" data-step-btn="${i}"><span class="proc-dot" aria-hidden="true"></span><span>${i+1}. ${lbl}</span></button>`).join('')}
        </div>
      </div>
      <div class="proc-scene-box">
        <div class="proc-canvas" id="proc-canvas"></div>
        <div class="proc-detail">
          <span class="proc-badge" id="proc-badge"></span>
          <h3 id="proc-title"></h3>
          <p id="proc-copy"></p>
          <div class="proc-controls">
            <button type="button" class="proc-btn" id="proc-prev">← Prev</button>
            <button type="button" class="proc-btn" id="proc-next">Next →</button>
            <span class="proc-hint">Live walkthrough · Click any step to jump</span>
          </div>
        </div>
      </div>`;

    stepsWrap.parentNode.insertBefore(stage,stepsWrap);

    const runner=$('#proc-runner',stage),
          canvas=$('#proc-canvas',stage),
          badge=$('#proc-badge',stage),
          title=$('#proc-title',stage),
          copy=$('#proc-copy',stage),
          nodes=$$('.proc-node',stage);

    const WALK_MS=20000;
    const HOLD_MS=1800;
    const TOTAL_MS=WALK_MS+HOLD_MS;
    let activeIdx=-1;
    let loopElapsed=0;
    let pauseUntil=0;
    let lastTs=0;
    let isVisible=true;
    let rafId=0;

    function jumpToStep(idx){
      const clamped=Math.max(0,Math.min(3,idx));
      loopElapsed=(clamped/3)*WALK_MS;
      pauseUntil=performance.now()+3500;
      runner.classList.remove('walking');
      renderAtPct((clamped/3)*100,clamped);
    }

    cards.forEach((card,i)=>{
      card.setAttribute('tabindex','0');
      card.setAttribute('role','button');
      card.setAttribute('aria-pressed',i===0?'true':'false');
      card.addEventListener('click',()=>jumpToStep(i));
      card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();jumpToStep(i);}});
    });
    nodes.forEach((n,i)=>n.addEventListener('click',()=>jumpToStep(i)));
    $('#proc-prev',stage).onclick=()=>jumpToStep((activeIdx+3)%4);
    $('#proc-next',stage).onclick=()=>jumpToStep((activeIdx+1)%4);

    function renderAtPct(pct,forcedIdx){
      stage.style.setProperty('--proc-pct',pct.toFixed(2));
      const nextIdx=typeof forcedIdx==='number'
        ? forcedIdx
        : (pct<22?0:pct<55?1:pct<88?2:3);
      if(nextIdx!==activeIdx){
        activeIdx=nextIdx;
        const sc=SCENES[activeIdx];
        canvas.innerHTML=sc.svg;
        badge.textContent=sc.badge;
        title.textContent=sc.title;
        copy.textContent=sc.copy;
        nodes.forEach((n,i)=>{
          n.classList.toggle('active',i===activeIdx);
          n.classList.toggle('passed',i<=activeIdx);
          n.setAttribute('aria-selected',i===activeIdx?'true':'false');
        });
        cards.forEach((c,i)=>{
          c.classList.toggle('is-active',i===activeIdx);
          c.setAttribute('aria-pressed',i===activeIdx?'true':'false');
        });
      }
    }
    renderAtPct(0,0);

    const reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    if(!reduced){
      function loopTick(ts){
        rafId=0;
        if(!isVisible)return;
        if(!lastTs)lastTs=ts;
        const dt=Math.min(ts-lastTs,100);
        lastTs=ts;
        if(!document.hidden&&ts>=pauseUntil){
          loopElapsed=(loopElapsed+dt)%TOTAL_MS;
          const walking=loopElapsed<=WALK_MS;
          runner.classList.toggle('walking',walking);
          const pct=walking?(loopElapsed/WALK_MS)*100:100;
          renderAtPct(pct);
        }else{
          runner.classList.remove('walking');
        }
        rafId=requestAnimationFrame(loopTick);
      }

      if('IntersectionObserver' in window){
        const procObs=new IntersectionObserver(entries=>{
          entries.forEach(en=>{
            isVisible=en.isIntersecting;
            if(isVisible&&!rafId){
              lastTs=0;
              rafId=requestAnimationFrame(loopTick);
            }else if(!isVisible){
              runner.classList.remove('walking');
            }
          });
        },{rootMargin:'120px'});
        procObs.observe(stage);
      }else{
        rafId=requestAnimationFrame(loopTick);
      }
    }
  })();

  observeReveals();
})();
