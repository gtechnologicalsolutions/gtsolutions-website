(function () {
  const S = window.SITE;
  const { company, products } = S;
  const app = document.getElementById('app');
  const nav = document.getElementById('nav');

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const wa = (msg) => `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(msg)}`;
  const waIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>';
  const demoBtn = (msg, label = 'Ask for a Demo') => company.whatsapp
    ? `<a class="btn btn-wa" href="${wa(msg)}" target="_blank" rel="noopener">${waIcon} ${label}</a>`
    : `<a class="btn btn-primary" href="#/contact">${label} <span aria-hidden="true">→</span></a>`;

  // ---------- Shared company details ----------
  const fill = (sel, fn) => document.querySelectorAll(sel).forEach(fn);
  const drop = (el) => (el.closest('li') || el).remove();
  fill('[data-company-name]', (el) => (el.textContent = company.name));
  fill('[data-company-tagline]', (el) => (el.textContent = company.tagline));
  fill('[data-company-city]', (el) => (el.textContent = company.city));
  fill('[data-whatsapp]', (el) => (company.whatsapp ? (el.href = wa(`Hi ${company.name}, I would like to know more.`)) : drop(el)));
  fill('[data-phone]', (el) => (company.phone ? ((el.textContent = company.phone), (el.href = `tel:${company.phone.replace(/\s/g, '')}`)) : drop(el)));
  fill('[data-email]', (el) => (company.email ? ((el.textContent = company.email), (el.href = `mailto:${company.email}`)) : drop(el)));
  document.getElementById('year').textContent = new Date().getFullYear();
  document.getElementById('footerProducts').innerHTML = products.map((p) => `<li><a href="#/products/${p.id}">${esc(p.name)}</a></li>`).join('');

  // ---------- Dark mode ----------
  document.getElementById('themeBtn').addEventListener('click', () => {
    const dark = document.documentElement.classList.toggle('dark');
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
  });

  // ---------- Mobile menu ----------
  const menuBtn = document.getElementById('menuBtn');
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  document.getElementById('navLinks').addEventListener('click', (e) => {
    if (e.target.closest('a')) { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
  });

  // ---------- Building blocks ----------
  const head = (eyebrow, title, text) => `
    <div class="head reveal">
      <span class="eyebrow">${esc(eyebrow)}</span>
      <h2>${title}</h2>
      ${text ? `<p>${esc(text)}</p>` : ''}
    </div>`;

  // Laptop picture with four floating cards around it
  const visual = (screen, floats, accent) => `
    <div class="visual" aria-hidden="true" style="--accent:${accent || '#2563eb'}">
      <div class="laptop"><div class="laptop-screen"><div><div class="big">${screen.icon}</div><b>${esc(screen.title)}</b><small>${esc(screen.sub)}</small></div></div><div class="laptop-base"></div></div>
      ${floats.slice(0, 4).map((f) => `<div class="float"><span class="fi">${f.icon}</span>${esc(f.text)}</div>`).join('')}
    </div>`;

  const statRow = () => `
    <div class="stats">
      <div class="stat"><div class="stat-ico">📦</div><div><b data-count="${products.length}">${products.length}</b><span class="tag">& growing</span><small>Ready Products</small></div></div>
      <div class="stat"><div class="stat-ico">📱</div><div><b data-count="2">2</b><span class="tag">Android + Web</span><small>Platforms</small></div></div>
      <div class="stat"><div class="stat-ico">🗣️</div><div><b data-count="2">2</b><span class="tag">தமிழ் + EN</span><small>Languages</small></div></div>
    </div>`;

  const productCard = (p) => `
    <a class="card prod reveal" href="#/products/${p.id}" style="--accent:${p.accent}">
      <div class="prod-top">
        <span class="status">${esc(p.status)}</span>
        <div class="pi" aria-hidden="true">${p.icon}</div>
        <h3>${esc(p.name)}</h3>
        <div class="tamil">${esc(p.tamil)}</div>
      </div>
      <div class="prod-body">
        <p>${esc(p.summary)}</p>
        <ul class="ticks">${p.highlights.slice(0, 3).map((h) => `<li>${esc(h.title)}</li>`).join('')}</ul>
        <div class="prod-foot">
          <div class="chips"><span class="chip">${esc(p.category)}</span>${p.platforms.map((x) => `<span class="chip">${esc(x)}</span>`).join('')}</div>
          <span class="more">Learn More →</span>
        </div>
      </div>
    </a>`;

  // Background symbols that match each product
  const THEMES = {
    'poojai-tracker-pro': ['🪔', '🔔', '🌺', '🛕', '📿', '🥥', '🪷'],
    'vasool-pro': ['₹', '💰', '🪙', '📒', '📈', '🤝', '🧾'],
    'finance-pro': ['📊', '💹', '₹', '🧮', '🏦', '📈', '💳'],
    'insurance-agent-pro': ['🛡️', '📄', '☂️', '🏥', '🚗', '📑', '✅'],
  };
  const ALL_SYMBOLS = Object.values(THEMES).flatMap((t) => t.slice(0, 4));
  const TECH_SYMBOLS = ['</>', '{ }', '⚙️', '☁️', '🔐', '📱', '💻', '🗄️'];

  // A layer of slowly rising, faint symbols for a section background
  const bgIcons = (set, n = 12) => `<div class="bg-icons" aria-hidden="true">${Array.from({ length: n }, (_, i) => {
    const sym = set[i % set.length];
    const left = ((i * 97) % 100) + Math.random() * 4;
    const size = 22 + ((i * 13) % 26);
    const dur = 18 + ((i * 7) % 16);
    const delay = -((i * 5.3) % dur);
    const rot = (i % 2 ? 1 : -1) * (20 + (i * 11) % 40);
    return `<span style="left:${left}%;--s:${size}px;--t:${dur}s;--dl:${delay}s;--r:${rot}deg">${sym}</span>`;
  }).join('')}</div>`;

  const STACK = [
    { title: 'Mobile Apps', items: ['React Native', 'Expo', 'Android'] },
    { title: 'Web Apps', items: ['React', 'Next.js', 'TypeScript'] },
    { title: 'Backend', items: ['Node.js', 'NestJS', 'Prisma'] },
    { title: 'Data & Cloud', items: ['PostgreSQL', 'Supabase', 'Redis', 'Vercel', 'GitHub Actions'] },
  ];

  const WHY = [
    { icon: '🎯', title: 'Built for Real Work', text: 'Every product starts from how temples, collectors and agents actually work every day.' },
    { icon: '🧪', title: 'Quality Focused', text: 'Careful testing and clean code, so the app is dependable when you need it.' },
    { icon: '📈', title: 'Grows With You', text: 'Start small and add users, branches and features as your business grows.' },
    { icon: '🙋', title: 'People First', text: 'Simple screens in Tamil and English that anyone on your team can learn quickly.' },
  ];

  // ---------- Hero slider ----------
  let timer = null;
  function heroSlides() {
    const intro = {
      badge: `🚀 Welcome to ${esc(company.name)}`,
      title: 'Smart Software for <span class="hl">Temples, Finance</span> & Growing Businesses.',
      lead: `${company.tagline} We build ready-to-use products and custom mobile and web apps, in Tamil and English, that make everyday work faster and simpler.`,
      actions: `<a class="btn btn-primary" href="#/contact">Start Your Project <span aria-hidden="true">→</span></a><a class="btn btn-outline" href="#/products">Explore Our Products</a>`,
      visual: visual({ icon: '⬢', title: company.name, sub: 'Software Products' }, products.map((p) => ({ icon: p.icon, text: p.name }))),
    };
    const perProduct = products.map((p) => ({
      badge: `${p.icon} ${esc(p.category)}`,
      title: `${esc(p.name)}: <span class="hl">${esc(p.category)}</span> Made Simple.`,
      lead: p.summary,
      actions: `<a class="btn btn-primary" href="#/products/${p.id}">See Features <span aria-hidden="true">→</span></a>${demoBtn(`Hi ${company.name}, I would like a demo of ${p.name}.`)}`,
      visual: visual({ icon: p.icon, title: p.name, sub: p.tamil }, p.highlights.map((h, i) => ({ icon: ['✅', '⚡', '🔔', '📊'][i % 4], text: h.title })), p.accent),
    }));
    const all = [intro, ...perProduct];
    return `
      <section class="hero" id="hero">
        <canvas class="net" aria-hidden="true"></canvas>
        <div class="wrap">
          <div class="slides">
            ${all.map((s, i) => `
              <div class="slide${i === 0 ? ' on' : ''}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${all.length}" ${i ? 'aria-hidden="true"' : ''}>
                <div class="copy">
                  <span class="badge">${s.badge}</span>
                  <h1>${s.title}</h1>
                  <p class="lead">${esc(s.lead)}</p>
                  <div class="actions">${s.actions}</div>
                  ${statRow()}
                </div>
                ${s.visual}
              </div>`).join('')}
          </div>
          <div class="slider-ctrl">
            <button class="arrow" data-step="-1" aria-label="Previous slide">‹</button>
            <div class="dots">${all.map((_, i) => `<button class="${i === 0 ? 'on' : ''}" data-go="${i}" aria-label="Go to slide ${i + 1}"></button>`).join('')}</div>
            <button class="arrow" data-step="1" aria-label="Next slide">›</button>
          </div>
        </div>
      </section>`;
  }

  function startSlider() {
    const hero = document.getElementById('hero');
    if (!hero) return;
    const slides = [...hero.querySelectorAll('.slide')];
    const dots = [...hero.querySelectorAll('.dots button')];
    let cur = 0;
    const show = (n) => {
      cur = (n + slides.length) % slides.length;
      slides.forEach((s, i) => { s.classList.toggle('on', i === cur); s.toggleAttribute('aria-hidden', i !== cur); });
      countUp(slides[cur]);
      dots.forEach((d, i) => {
        d.classList.remove('on');
        if (i === cur) { void d.offsetWidth; d.classList.add('on'); }
      });
    };
    const play = () => { clearInterval(timer); if (!reduced) timer = setInterval(() => show(cur + 1), 6000); };
    hero.addEventListener('click', (e) => {
      const b = e.target.closest('[data-step],[data-go]');
      if (!b) return;
      show(b.dataset.go != null ? +b.dataset.go : cur + +b.dataset.step);
      play();
    });
    hero.addEventListener('mouseenter', () => { clearInterval(timer); hero.classList.add('paused'); });
    hero.addEventListener('mouseleave', () => { hero.classList.remove('paused'); play(); });
    play();
  }

  // ---------- Pages ----------
  function home() {
    document.title = `${company.name} | Software Products & App Development`;
    const spot = products[0];
    app.innerHTML = `
      ${heroSlides()}

      <section class="section alt has-bg" id="products">
        ${bgIcons(ALL_SYMBOLS, 16)}
        <div class="wrap">
          ${head('Our Products', 'Ready-Made Software for Real Businesses', 'Each product is shaped around how the work is really done, so your team can start using it from day one.')}
          <div class="grid g2">${products.map(productCard).join('')}</div>
        </div>
      </section>

      <section class="section" id="services">
        <div class="wrap">
          ${head('Our Services', 'What We Do', 'Need something built just for you? We design, develop and support custom software end to end.')}
          <div class="grid g3">${S.services.map((s) => `
            <div class="card reveal"><div class="ci" aria-hidden="true">${s.icon}</div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p><a class="more" href="#/contact">Talk to Us →</a></div>`).join('')}
          </div>
        </div>
      </section>

      <section class="section alt has-bg">
        ${bgIcons(THEMES[spot.id] || ALL_SYMBOLS, 12)}
        <div class="wrap spot">
          <div class="reveal from-left">
            <span class="eyebrow">⭐ Product Spotlight</span>
            <h2>${esc(spot.name)}</h2>
            <div class="sub tamil">${esc(spot.tamil)} · ${esc(spot.category)}</div>
            <p>${esc(spot.summary)}</p>
            <ul class="ticks" style="--accent:${spot.accent}">${spot.highlights.slice(0, 5).map((h) => `<li><span><b>${esc(h.title)}:</b> ${esc(h.text)}</span></li>`).join('')}</ul>
            <div class="actions">
              <a class="btn btn-primary" href="#/products/${spot.id}">View Full Details <span aria-hidden="true">→</span></a>
              ${spot.webAppUrl ? `<a class="btn btn-outline" href="${esc(spot.webAppUrl)}" target="_blank" rel="noopener">Open Web App ↗</a>` : ''}
            </div>
          </div>
          ${visual({ icon: spot.icon, title: spot.name, sub: spot.tamil }, spot.highlights.slice(2).map((h, i) => ({ icon: ['📅', '🔔', '🧾', '📊'][i % 4], text: h.title })), spot.accent).replace('class="visual"', 'class="visual reveal zoom"')}
        </div>
      </section>

      <section class="section" id="about">
        <div class="wrap about">
          <div class="reveal from-left">
            <span class="eyebrow">About Us</span>
            <h2>The Story of ${esc(company.name)}</h2>
            <div class="sub">A young team that builds software for the people around us</div>
            <p>${esc(company.name)} is a software company from ${esc(company.city)}. We began by solving problems we saw every day: temples tracking poojai funds in notebooks, collection agents juggling paper registers, and insurance agents chasing renewals from memory.</p>
            <p>We believe in quality over quantity. Every product gets our full attention, from the first idea to launch day and beyond.</p>
            <a class="btn btn-primary" href="#/contact" style="margin-top:8px">Work With Us <span aria-hidden="true">→</span></a>
          </div>
          <div class="points">
            <div class="point reveal from-right"><span class="n">01</span><div><h3>${products.length} Products, Built End to End</h3><p>Designed, built and launched by our own team, from temple management to loan collection and insurance.</p></div></div>
            <div class="point reveal from-right"><span class="n">02</span><div><h3>Made for Local Businesses</h3><p>Tamil and English, simple phone-first screens, and WhatsApp receipts that customers already understand.</p></div></div>
            <div class="point reveal from-right"><span class="n">03</span><div><h3>Here for the Long Run</h3><p>Setup, training and steady updates. You talk directly to the people who built your software.</p></div></div>
          </div>
        </div>
      </section>

      <section class="section alt has-bg" id="technologies">
        ${bgIcons(TECH_SYMBOLS, 12)}
        <div class="wrap">
          ${head('Our Technology Stack', 'Technologies We Work With', 'Modern, proven technology for software that is fast, secure and easy to grow.')}
          <div class="grid g4">${STACK.map((g) => `
            <div class="card stack reveal"><h3>${esc(g.title)}</h3><div class="chips">${g.items.map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div></div>`).join('')}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          ${head('Why Choose Us', 'More Than Code. We Build Solutions.')}
          <div class="grid g4">${WHY.map((w) => `
            <div class="card reveal"><div class="ci" aria-hidden="true">${w.icon}</div><h3>${esc(w.title)}</h3><p>${esc(w.text)}</p></div>`).join('')}
          </div>
        </div>
      </section>

      <section class="section alt">
        <div class="wrap">
          ${head('Our Process', 'How We Work', 'A clear, friendly process that takes you from idea to launch.')}
          <div class="grid g4 steps">${S.process.map((s, i) => `
            <div class="step reveal"><span class="sn">STEP 0${i + 1}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>`).join('')}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          <div class="cta reveal zoom">
            <h2>Have an Idea? Let's Build It Together.</h2>
            <p>Tell us about your business. We'll show you a live demo or plan the software you need.</p>
            <div class="actions">
              <a class="btn btn-white" href="#/contact">Start a Conversation <span aria-hidden="true">→</span></a>
              <a class="btn btn-ghost-white" href="#/products">See Products</a>
            </div>
          </div>
        </div>
      </section>

      <section class="section alt" id="contact">
        <div class="wrap">
          ${head('Contact Us', 'Let\'s Talk About Your Project', 'Share a few details and we will get back to you soon.')}
          <div class="contact">
            <div class="c-list reveal">
              ${company.whatsapp ? `<a class="c-item" href="${wa(`Hi ${company.name}, I would like to know more.`)}" target="_blank" rel="noopener"><span class="ci">💬</span><div><small>WhatsApp</small><b>Chat with us</b></div></a>` : ''}
              ${company.phone ? `<a class="c-item" href="tel:${company.phone.replace(/\s/g, '')}"><span class="ci">📞</span><div><small>Phone</small><b>${esc(company.phone)}</b></div></a>` : ''}
              ${company.email ? `<a class="c-item" href="mailto:${company.email}"><span class="ci">✉️</span><div><small>Email</small><b>${esc(company.email)}</b></div></a>` : ''}
              <div class="c-item"><span class="ci">📍</span><div><small>Location</small><b>${esc(company.city)}</b></div></div>
              <div class="c-item"><span class="ci">🕘</span><div><small>Working hours</small><b>Mon – Sat, 9 AM – 7 PM</b></div></div>
            </div>
            <form class="form reveal" id="enquiry">
              <div class="row">
                <label>Your name<input name="name" required autocomplete="name" /></label>
                <label>Phone<input name="phone" required inputmode="tel" autocomplete="tel" /></label>
              </div>
              <label>Interested in
                <select name="topic">
                  ${products.map((p) => `<option>${esc(p.name)}</option>`).join('')}
                  <option>Custom software development</option>
                  <option>Something else</option>
                </select>
              </label>
              <label>Message<textarea name="message" placeholder="Tell us a little about your business and what you need"></textarea></label>
              <button class="btn btn-primary" type="submit">Send Enquiry${company.whatsapp ? ' on WhatsApp' : ''} <span aria-hidden="true">→</span></button>
              ${company.whatsapp ? '<p class="note">Your enquiry opens in WhatsApp so you can send it to us directly.</p>' : ''}
            </form>
          </div>
        </div>
      </section>`;

    document.getElementById('enquiry').addEventListener('submit', (e) => {
      e.preventDefault();
      const f = new FormData(e.target);
      const msg = `Hi ${company.name},\n\nName: ${f.get('name')}\nPhone: ${f.get('phone')}\nInterested in: ${f.get('topic')}\n\n${f.get('message') || ''}`;
      if (company.whatsapp) window.open(wa(msg), '_blank', 'noopener');
      else if (company.email) location.href = `mailto:${company.email}?subject=${encodeURIComponent('Enquiry: ' + f.get('topic'))}&body=${encodeURIComponent(msg)}`;
      else alert('Thank you! Our contact details will be added here very soon.');
    });
    startSlider();
  }

  function productPage(p) {
    document.title = `${p.name} | ${company.name}`;
    const others = products.filter((x) => x.id !== p.id);
    const demoMsg = `Hi ${company.name}, I would like a demo of ${p.name}.`;
    app.innerHTML = `
      <section class="hero p-hero" style="--accent:${p.accent}">
        <canvas class="net" aria-hidden="true"></canvas>
        <div class="wrap">
          <a class="crumb" href="#/products">← All Products</a>
          <div class="slide on">
            <div class="copy">
              <span class="badge">${p.icon} ${esc(p.category)} · ${esc(p.status)}</span>
              <h1>${esc(p.name)}</h1>
              <div class="tamil" style="color:var(--muted);margin:-8px 0 16px;font-weight:600">${esc(p.tamil)}</div>
              <p class="lead">${esc(p.summary)}</p>
              <div class="chips" style="margin-bottom:28px">${p.platforms.map((x) => `<span class="chip">${esc(x)}</span>`).join('')}</div>
              <div class="actions">
                ${demoBtn(demoMsg)}
                ${p.webAppUrl ? `<a class="btn btn-outline" href="${esc(p.webAppUrl)}" target="_blank" rel="noopener">Open Web App ↗</a>` : ''}
              </div>
            </div>
            ${visual({ icon: p.icon, title: p.name, sub: p.tamil }, p.highlights.map((h, i) => ({ icon: ['✅', '⚡', '🔔', '📊'][i % 4], text: h.title })), p.accent)}
          </div>
        </div>
      </section>

      <section class="section alt has-bg" style="--accent:${p.accent}">
        ${bgIcons(THEMES[p.id] || ALL_SYMBOLS, 14)}
        <div class="wrap">
          ${head('Features', `Everything ${esc(p.name)} Does`, `Made for ${p.whoFor.charAt(0).toLowerCase() + p.whoFor.slice(1)}`)}
          <div class="grid g3">${p.highlights.map((h, i) => `
            <div class="feat reveal"><div class="n">${i + 1}</div><h3>${esc(h.title)}</h3><p>${esc(h.text)}</p></div>`).join('')}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          <div class="cta reveal zoom">
            <h2>See ${esc(p.name)} in Action</h2>
            <p>We'll give you a live demo and help you set it up.</p>
            <div class="actions"><a class="btn btn-white" href="#/contact">Request a Demo <span aria-hidden="true">→</span></a></div>
          </div>
        </div>
      </section>

      <section class="section alt">
        <div class="wrap">
          ${head('More Products', 'Explore Our Other Products')}
          <div class="grid g3">${others.map(productCard).join('')}</div>
        </div>
      </section>`;
  }

  // ---------- Scroll reveal ----------
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: 0.12 })
    : null;
  const observe = () => document.querySelectorAll('.reveal:not(.in)').forEach((el) => {
    // Cards in the same row appear one after another
    const sibs = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
    if (sibs.length > 1) el.style.setProperty('--d', `${(sibs.indexOf(el) % 4) * 110}ms`);
    io ? io.observe(el) : el.classList.add('in');
  });

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Number count-up ----------
  function countUp(root) {
    if (reduced || !root) return;
    root.querySelectorAll('[data-count]').forEach((el) => {
      const end = +el.dataset.count;
      const t0 = performance.now();
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / 1200);
        el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(tick);
      };
      el.textContent = '0';
      setTimeout(() => requestAnimationFrame(tick), 400);
    });
  }

  // ---------- Moving dot network behind the hero ----------
  let netStop = null;
  function startNet(symbols) {
    if (netStop) netStop();
    const canvas = document.querySelector('.hero .net');
    if (!canvas || reduced) return;
    const ctx = canvas.getContext('2d');
    let w, h, dots, floaters = [], raf, visible = true, t = 0;
    const size = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(70, (w * h) / 16000));
      dots = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.6 + .8 }));
      const m = w < 700 ? 8 : 16;
      floaters = Array.from({ length: m }, (_, i) => ({
        ch: symbols[i % symbols.length], x: Math.random() * w, y: Math.random() * h,
        size: 18 + Math.random() * 20, vy: -(.15 + Math.random() * .3), vx: (Math.random() - .5) * .15,
        rot: Math.random() * 6.28, vr: (Math.random() - .5) * .006, phase: Math.random() * 6.28,
      }));
    };
    const draw = () => {
      raf = requestAnimationFrame(draw);
      if (!visible) return;
      const dark = document.documentElement.classList.contains('dark');
      const rgb = dark ? '122,169,255' : '11,92,255';
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        d.x += d.vx; d.y += d.vy;
        if (d.x < 0 || d.x > w) d.vx *= -1;
        if (d.y < 0 || d.y > h) d.vy *= -1;
      }
      for (let i = 0; i < dots.length; i++) {
        const a = dots[i];
        for (let j = i + 1; j < dots.length; j++) {
          const b = dots[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 130) {
            ctx.strokeStyle = `rgba(${rgb},${(1 - dist / 130) * .22})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        ctx.fillStyle = `rgba(${rgb},.45)`;
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
      }
      // Product symbols drifting upwards, fading in and out
      t += 1;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (const f of floaters) {
        f.y += f.vy; f.x += f.vx + Math.sin((t / 90) + f.phase) * .15; f.rot += f.vr;
        if (f.y < -40) { f.y = h + 40; f.x = Math.random() * w; }
        const edge = Math.min(1, (f.y + 40) / 120, (h + 40 - f.y) / 120);
        ctx.save();
        ctx.globalAlpha = Math.max(0, edge) * (dark ? .22 : .2);
        ctx.translate(f.x, f.y); ctx.rotate(f.rot);
        ctx.font = `${f.size}px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif`;
        ctx.fillStyle = `rgb(${rgb})`;
        ctx.fillText(f.ch, 0, 0);
        ctx.restore();
      }
    };
    const vis = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    vis.observe(canvas);
    size(); draw();
    window.addEventListener('resize', size);
    netStop = () => { cancelAnimationFrame(raf); vis.disconnect(); window.removeEventListener('resize', size); netStop = null; };
  }

  // ---------- Scroll progress, sticky shadow, back to top ----------
  const bar = document.getElementById('progress');
  const toTop = document.getElementById('toTop');
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    nav.classList.toggle('scrolled', scrollY > 10);
    toTop.classList.toggle('show', scrollY > 600);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }));

  // ---------- Router ----------
  const SECTIONS = ['about', 'products', 'services', 'technologies', 'contact'];
  function route() {
    const [page, id] = location.hash.replace(/^#\/?/, '').split('/');
    const p = page === 'products' && id && products.find((x) => x.id === id);
    if (p) { clearInterval(timer); productPage(p); window.scrollTo(0, 0); }
    else {
      if (!document.getElementById('hero') || document.querySelector('.p-hero')) home();
      const target = SECTIONS.includes(page) && document.getElementById(page);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      else window.scrollTo(0, 0);
    }
    const active = p ? 'products' : (SECTIONS.includes(page) ? page : '');
    document.querySelectorAll('.nav-links a').forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#/${active}`));
    observe();
    const prod = page === 'products' && id && THEMES[id];
    startNet(prod || ALL_SYMBOLS);
    countUp(document.querySelector('.slide.on'));
    onScroll();
  }

  window.addEventListener('hashchange', route);
  route();
})();
