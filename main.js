/* YKN Studio — main.js (sin dependencias) */
(() => {
  'use strict';

  /* ---------------- i18n ---------------- */
  // El castellano vive en el HTML; acá solo va el inglés.
  const EN = {
    'skip': 'Skip to content',
    'nav.work': 'Work',
    'nav.services': 'What we do',
    'nav.about': 'About',
    'nav.cta': 'Free consultation',
    'hero.eyebrow': 'Software &amp; design studio · Buenos Aires → the world',
    'hero.t1': 'Software',
    'hero.t2': 'that works.',
    'hero.t3': 'Design that',
    'hero.t4': 'shows.',
    'hero.sub': 'We’re a small development and design team. We build websites, apps, admin dashboards and full digital identities. No fluff, no buzzwords, and the same people from day one to launch.',
    'hero.cta1': 'Tell us your idea →',
    'hero.cta2': 'See our work',
    'hero.sticker': '10+ YEARS WITH THE SAME CLIENT ✦ ',
    'mq': 'Custom software ✺ UX/UI design ✺ Brand guidelines ✺ Digital identity ✺ Mobile apps ✺ Admin dashboards ✺ Software architecture ✺ Consulting ✺ ',
    'work.label': 'Work',
    'work.title': 'A few things we made<span class="lime">.</span>',
    'work.sub': 'Just some of our most relevant digital products. Spoiler: we like to stick around.',
    'edefi.pill': '10+ years together',
    'edefi.pill2': 'Web · App · Admin',
    'edefi.desc': 'A huge youth football league in Buenos Aires that needed to leave spreadsheets behind. We built their public website, the digital player-card app for players and team delegates, and the admin dashboard where tournaments, fixtures, registrations and reports are managed. We’ve been working with them for over 10 years.',
    'edefi.s1': 'teams',
    'edefi.s2': 'matches',
    'edefi.s3': 'platforms',
    'edefi.tab1': 'Public website',
    'edefi.tab2': 'iOS &amp; Android app',
    'edefi.tab3': 'Admin dashboard',
    'app.c1': 'Home',
    'app.c2': 'Standings',
    'app.c3': 'Fixture',
    'app.c4': 'Matchdays',
    'app.c5': 'Tournaments',
    'app.note': 'Real screenshots, real data. Digital player cards, player registration, delegate panel and live results. React Native + Expo.',
    'admin.url1': 'admin · tournaments',
    'admin.url2': 'admin · players',
    'admin.note': 'Tournaments, stages, groups, automatic fixtures, registrations, referees, reports and role-based permissions. (Screenshots use test data: the real data belongs to the kids.)',
    'druetta.tape': 'WORK IN PROGRESS ✺ WORK IN PROGRESS ✺ WORK IN PROGRESS ✺ WORK IN PROGRESS ✺ WORK IN PROGRESS ✺ WORK IN PROGRESS ✺ WORK IN PROGRESS ✺ ',
    'druetta.pill': 'Right now',
    'druetta.pill2': 'Digital identity',
    'druetta.desc': 'A hot-dip galvanizing company with over 75 years of history. We’re building their new digital identity: brand guidelines, a brand-new website and the tools their sales team needs to work better. Heavy industry, light design.',
    'druetta.l1': 'Discovery &amp; proposal',
    'druetta.l2': 'Brand guidelines',
    'druetta.l3': 'New website',
    'druetta.l4': 'Sales tools',
    'more.big': 'What’s next?',
    'more.txt': 'We’re growing: we now do technology consulting for other companies, in Argentina and abroad. Architecture, code audits, processes, and that “where do we even start?” nobody wants to answer alone.',
    'more.cta': 'Your project here →',
    'svc.label': 'What we do',
    'svc.title': 'Three things, done right<span class="lime">.</span>',
    'svc.c1.t': 'Custom software',
    'svc.c1.p': 'Websites, iOS and Android apps, admin dashboards and internal systems. Architecture built to last, not just for the demo.',
    'svc.c2.t': 'Design &amp; identity',
    'svc.c2.p': 'Brand guidelines, digital identity, UX/UI design. Your brand should look just as good on a business card, a website and an app.',
    'svc.c3.t': 'Consulting',
    'svc.c3.p': 'Digital transformation, software architecture, technical audits. We tell you what makes sense — even when it’s “you don’t need this”.',
    'svc.tag.panel': 'Dashboards',
    'svc.tag.brand': 'Brand guidelines',
    'svc.tag.id': 'Digital identity',
    'svc.tag.arch': 'Architecture',
    'svc.tag.audit': 'Audits',
    'svc.tag.proc': 'Processes',
    'st.1.t': 'We talk',
    'st.1.p': 'Free, no strings attached. Tell us what hurts.',
    'st.2.t': 'We design',
    'st.2.p': 'A clear proposal, with prices and deadlines we actually meet.',
    'st.3.t': 'We build',
    'st.3.p': 'Progress you can click on, not just status reports.',
    'st.4.t': 'We stay',
    'st.4.p': 'Support and evolution. We don’t vanish after the deploy.',
    'about.label': 'About',
    'about.title': 'There are three of us. On purpose<span class="lime">.</span>',
    'about.sub': 'A small studio means you talk directly to the people doing the work. No account managers, no broken telephone.',
    'about.m.role': 'Software Architect · Senior Developer',
    'about.m.p': 'Makes sure things work, scale, and don’t break on a Sunday night. Backend, frontend, mobile and everything in between.',
    'about.c.role': 'Designer · UX/UI &amp; Identity',
    'about.c.p': 'Makes sure things are clear, look great and have personality. Brand guidelines, interfaces, and that detail that makes something feel cared for.',
    'about.g.role': 'Developer',
    'about.g.p': 'Turns ideas into clean, maintainable code. New features, integrations, and the details that make everything work the way it should.',
    'about.y.name': 'You',
    'about.y.role': 'Client · the one with the idea',
    'about.y.p': 'You bring the problem, we bring the rest. The seat is open.',
    'ct.label': 'Contact',
    'ct.title': 'Free consultation<span class="ink">.</span>',
    'ct.sub': 'Tell us what you have in mind. We reply within 48 business hours, in English or Spanish.',
    'ct.need': 'What do you need?',
    'ct.o.panel': 'Admin dashboard',
    'ct.o.brand': 'Brand / identity',
    'ct.o.consult': 'Consulting',
    'ct.o.idk': 'No idea yet',
    'ct.name': 'Name',
    'ct.email': 'Email',
    'ct.company': 'Company (optional)',
    'ct.msg': 'Tell us a bit',
    'ct.msg.ph': 'We have an idea, a problem, or both…',
    'ct.send': 'Send →',
    'ft.made': 'Handmade in Buenos Aires',
    'ft.top': 'Back to top ↑',
    'ft.egg': 'psst: type Y-K-N on your keyboard.'
  };

  const MSG = {
    es: {
      sending: 'Enviando…',
      ok: '¡Listo! Te escribimos pronto. 🙌',
      err: 'Uy, algo falló. Probá de nuevo o escribinos a ykn.software.com@gmail.com',
      invalid: 'Revisá los campos marcados, porfa.',
      title: 'YKN Studio — Software, diseño e identidad digital'
    },
    en: {
      sending: 'Sending…',
      ok: 'Done! We’ll get back to you soon. 🙌',
      err: 'Oops, something went wrong. Try again or email us at ykn.software.com@gmail.com',
      invalid: 'Please check the highlighted fields.',
      title: 'YKN Studio — Software, design & digital identity'
    }
  };

  const nodes = [...document.querySelectorAll('[data-i18n]')];
  const phNodes = [...document.querySelectorAll('[data-i18n-ph]')];
  const ES = new Map(nodes.map(n => [n, n.innerHTML]));
  const ES_PH = new Map(phNodes.map(n => [n, n.getAttribute('placeholder')]));

  let lang = 'es';
  function setLang(next) {
    lang = next;
    document.documentElement.lang = next;
    nodes.forEach(n => {
      const key = n.dataset.i18n;
      n.innerHTML = next === 'en' && EN[key] ? EN[key] : ES.get(n);
    });
    phNodes.forEach(n => {
      const key = n.dataset.i18nPh;
      n.setAttribute('placeholder', next === 'en' && EN[key] ? EN[key] : ES_PH.get(n));
    });
    document.title = MSG[next].title;
    document.querySelectorAll('.lang [data-lang]').forEach(s => s.classList.toggle('is-on', s.dataset.lang === next));
    try { localStorage.setItem('ykn-lang', next); } catch (_) {}
  }

  const params = new URLSearchParams(location.search);
  let saved = null;
  try { saved = localStorage.getItem('ykn-lang'); } catch (_) {}
  const initial = params.get('lang') || saved || ((navigator.language || 'es').toLowerCase().startsWith('es') ? 'es' : 'en');
  setLang(initial === 'en' ? 'en' : 'es');
  document.querySelector('.lang').addEventListener('click', () => setLang(lang === 'es' ? 'en' : 'es'));

  /* ---------------- nav ---------------- */
  const nav = document.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 10);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- reveal ---------------- */
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 70}ms`; io.observe(el); });
  } else {
    revealEls.forEach(el => el.classList.add('is-in'));
  }

  /* ---------------- tabs ---------------- */
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  function selectTab(tab) {
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      panel.hidden = !on;
      panel.classList.toggle('is-active', on);
    });
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => selectTab(t));
    t.addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      selectTab(next); next.focus();
    });
  });

  /* ---------------- cursor + magnetic buttons (desktop) ---------------- */
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (fine && !reduce) {
    const cursor = document.querySelector('.cursor');
    let x = -100, y = -100, cx = x, cy = y;
    window.addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; cursor.classList.add('is-on'); }, { passive: true });
    (function loop() {
      cx += (x - cx) * 0.22; cy += (y - cy) * 0.22;
      cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    })();
    document.querySelectorAll('a, button, .chips label, .phone, .browser').forEach(el => {
      el.addEventListener('pointerenter', () => cursor.classList.add('is-big'));
      el.addEventListener('pointerleave', () => cursor.classList.remove('is-big'));
    });

    document.querySelectorAll('.magnetic').forEach(btn => {
      btn.addEventListener('pointermove', e => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - r.left - r.width / 2) * 0.25;
        const dy = (e.clientY - r.top - r.height / 2) * 0.35;
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
    });

    // leve tilt en el browser principal
    const tilt = document.querySelector('.tilt');
    if (tilt) {
      tilt.addEventListener('pointermove', e => {
        const r = tilt.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        tilt.style.transform = `perspective(1400px) rotateY(${px * 5}deg) rotateX(${-py * 5}deg)`;
      });
      tilt.addEventListener('pointerleave', () => { tilt.style.transform = ''; });
    }
  }

  /* ---------------- easter egg: Y-K-N ---------------- */
  let buffer = '';
  window.addEventListener('keydown', e => {
    if (e.target.closest('input, textarea')) return;
    buffer = (buffer + e.key.toLowerCase()).slice(-3);
    if (buffer === 'ykn') confetti();
  });
  function confetti() {
    if (reduce) return;
    const colors = ['#c6f432', '#0f0f0d', '#f5f4ee'];
    for (let i = 0; i < 90; i++) {
      const c = document.createElement('i');
      c.className = 'confetti';
      c.style.left = Math.random() * 100 + 'vw';
      c.style.background = colors[i % colors.length];
      c.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      c.style.animationDuration = 1.6 + Math.random() * 1.8 + 's';
      c.style.animationDelay = Math.random() * 0.4 + 's';
      document.body.appendChild(c);
      c.addEventListener('animationend', () => c.remove());
    }
  }

  /* ---------------- contact form (FormSubmit) ---------------- */
  const form = document.getElementById('contact-form');
  const status = form.querySelector('.form__status');
  const submitBtn = form.querySelector('button[type="submit"]');
  const ENDPOINT = 'https://formsubmit.co/ajax/ykn.software.com@gmail.com';

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const m = MSG[lang];
    const required = [...form.querySelectorAll('[required]')];
    let ok = true;
    required.forEach(f => {
      const bad = !f.value.trim() || (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()));
      f.classList.toggle('is-invalid', bad);
      if (bad) ok = false;
    });
    if (!ok) { status.textContent = m.invalid; status.className = 'form__status err'; return; }
    if (form._honey.value) return; // bot

    const data = new FormData(form);
    const payload = {
      _subject: `Nueva consulta desde ykn.ar — ${data.get('nombre')}`,
      _template: 'table',
      _captcha: 'false',
      _replyto: data.get('email'),
      nombre: data.get('nombre'),
      email: data.get('email'),
      empresa: data.get('empresa') || '—',
      necesita: data.getAll('necesita').join(', ') || '—',
      mensaje: data.get('mensaje'),
      idioma: lang
    };

    submitBtn.disabled = true;
    status.textContent = m.sending; status.className = 'form__status';
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || String(json.success) === 'false') throw new Error(json.message || res.status);
      form.reset();
      status.textContent = m.ok; status.className = 'form__status ok';
      confetti();
    } catch (err) {
      status.textContent = m.err; status.className = 'form__status err';
    } finally {
      submitBtn.disabled = false;
    }
  });
  form.querySelectorAll('[required]').forEach(f => f.addEventListener('input', () => f.classList.remove('is-invalid')));

  document.getElementById('year').textContent = new Date().getFullYear();
})();
