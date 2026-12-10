(function () {
  const S = window.SITE;
  const { company, products } = S;
  const app = document.getElementById('app');

  // Colour theme from the link, e.g. ?theme=purple
  const themeChoice = new URLSearchParams(location.search).get('theme');
  if (['purple', 'emerald', 'maroon', 'orange', 'gold'].includes(themeChoice)) document.documentElement.dataset.theme = themeChoice;
  const nav = document.getElementById('nav');

  // Folder that holds site-data.js (the site root), used for screenshot paths
  const ROOT = ((document.querySelector('script[src*="site-data.js"]') || {}).src || '').replace(/site-data\.js.*$/, '');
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
    <div class="visual" aria-hidden="true" style="--accent:${accent || 'var(--blue)'}">
      <div class="laptop"><div class="laptop-screen"><div><div class="big">${screen.icon}</div><b>${esc(screen.title)}</b><small>${esc(screen.sub)}</small></div></div><div class="laptop-base"></div></div>
      ${floats.slice(0, 4).map((f) => `<div class="float"><span class="fi">${f.icon}</span>${esc(f.text)}</div>`).join('')}
    </div>`;

  const statRow = () => `
    <div class="stats">
      <div class="stat"><div class="stat-ico">📦</div><div><b data-count="${products.length}">${products.length}</b><span class="tag">& growing</span><small>Ready Products</small></div></div>
      <div class="stat"><div class="stat-ico">📱</div><div><b data-count="2">2</b><span class="tag">Android + Web</span><small>Platforms</small></div></div>
      <div class="stat"><div class="stat-ico">🗣️</div><div><b data-count="2">2</b><span class="tag">English &amp; Tamil</span><small>Languages</small></div></div>
    </div>`;

  const productCard = (p) => `
    <a class="card prod glow reveal" href="#/products/${p.id}" style="--accent:${p.accent}">
      <div class="prod-top">
        <span class="status">${esc(p.status)}</span>
        <div class="pi" aria-hidden="true">${p.icon}</div>
        <h3>${esc(p.name)}</h3>
        <div class="p-sub">${esc(p.category)}</div>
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

  // Thin outline icons (24x24) used in backgrounds
  const ICONS = {
    lamp: 'M4 14h16c0 3-3.6 5-8 5s-8-2-8-5zM12 14c-1.6-1.7-1.6-3.6 0-6.5 1.6 2.9 1.6 4.8 0 6.5z',
    bell: 'M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0',
    temple: 'M3 21h18M5 21V11h14v10M4 11l8-7 8 7M10 21v-5h4v5',
    calendar: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
    rupee: 'M7 4h10M7 8h10M7 4c6 0 6 8 0 8l8 8',
    coin: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM14.5 8.5h-4a1.75 1.75 0 0 0 0 3.5h3a1.75 1.75 0 0 1 0 3.5h-4M12 6.5v2M12 15.5v2',
    wallet: 'M3 7h16v12H3zM3 7l12-4v4M15 13h4',
    users: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M17 11a3 3 0 1 0 0-6M21 20c0-2.6-1.6-4.8-4-5.6',
    chart: 'M4 20V10M10 20V4M16 20v-7M2 20h20',
    trend: 'M3 17l6-6 4 4 8-8M15 7h6v6',
    pie: 'M12 3v9h9a9 9 0 1 1-9-9zM15 3.5A9 9 0 0 1 20.5 9H15z',
    shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',
    doc: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7',
    umbrella: 'M3 12a9 9 0 0 1 18 0zM12 12v6a2 2 0 0 0 4 0M12 3v0',
    car: 'M5 16l1.5-5h11l1.5 5M4 16h16v4H4zM7 20v1M17 20v1M7.5 18h.01M16.5 18h.01',
    code: 'M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14',
    cloud: 'M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19 10a4 4 0 0 1 0 8z',
    lock: 'M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4',
    phone: 'M7 2h10v20H7zM11 18h2',
    gear: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1',
  };
  // Which icons belong to which product
  const THEMES = {
    'poojai-tracker-pro': ['lamp', 'bell', 'temple', 'calendar'],
    'vasool-pro': ['rupee', 'coin', 'wallet', 'users'],
    'finance-pro': ['chart', 'trend', 'pie', 'rupee'],
    'insurance-agent-pro': ['shield', 'doc', 'umbrella', 'car'],
    tech: ['code', 'cloud', 'lock', 'phone', 'gear'],
  };
  const ALL_ICONS = products.flatMap((p) => THEMES[p.id] || []);
  const svgIcon = (name, attrs = '') => `<svg viewBox="0 0 24 24" ${attrs}><path d="${ICONS[name]}"/></svg>`;

  // A layer of faint outline icons rising slowly behind a section
  const bgIcons = (set, n = 12) => `<div class="bg-icons" aria-hidden="true">${Array.from({ length: n }, (_, i) => {
    const left = ((i * 97) % 100) + Math.random() * 3;
    const size = 26 + ((i * 13) % 30);
    const dur = 26 + ((i * 7) % 18);
    const delay = -((i * 6.1) % dur);
    const rot = (i % 2 ? 1 : -1) * (15 + (i * 11) % 30);
    return svgIcon(set[i % set.length], `style="left:${left}%;--s:${size}px;--t:${dur}s;--dl:${delay}s;--r:${rot}deg"`);
  }).join('')}</div>`;

  // General capabilities (no specific tools named)
  const CAPS = [
    { icon: '📱', title: 'Mobile Apps', text: 'Smooth, easy apps for phones and tablets.' },
    { icon: '🌐', title: 'Web Applications', text: 'Dashboards and portals that open in any browser.' },
    { icon: '☁️', title: 'Cloud & Data', text: 'Reliable hosting with regular, automatic backups.' },
    { icon: '🔐', title: 'Security', text: 'Private data and safe, role-based access.' },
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
      visual: visual({ icon: p.icon, title: p.name, sub: p.category }, p.highlights.map((h, i) => ({ icon: ['✅', '⚡', '🔔', '📊'][i % 4], text: h.title })), p.accent),
    }));
    const all = [intro, ...perProduct];
    return `
      <section class="hero" id="hero">
        <div class="aurora" aria-hidden="true"><span></span><span></span><span></span></div>
        <div class="cursor-light" aria-hidden="true"></div>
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

  // Endless strip of what we do
  const marquee = () => {
    const items = [...products.map((p) => p.name), ...S.industries.map((i) => i.title), 'Custom Software', 'Mobile Apps', 'Web Applications'];
    const row = items.map((t) => `<span>${esc(t)}</span>`).join('');
    return `<div class="marquee" aria-hidden="true"><div class="marquee-track">${row}${row}</div></div>`;
  };

  // ---------- Pages ----------
  function home() {
    document.title = `${company.name} | Software Products & App Development`;
    const spot = products[0];
    app.innerHTML = `
      ${heroSlides()}
      ${marquee()}

      <section class="section alt has-bg" id="products">
        ${bgIcons(ALL_ICONS, 8)}
        <div class="wrap">
          ${head('Our Products', 'Ready-Made Software for Real Businesses', 'Each product is shaped around how the work is really done, so your team can start using it from day one.')}
          <div class="grid g2">${products.map(productCard).join('')}</div>
        </div>
      </section>

      <section class="section" id="services">
        <div class="wrap">
          ${head('Our Services', 'What We Do', 'Need something built just for you? We design, develop and support custom software end to end.')}
          <div class="grid g3">${S.services.map((s) => `
            <div class="card glow reveal"><div class="ci" aria-hidden="true">${s.icon}</div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p><a class="more" href="#/contact">Talk to Us →</a></div>`).join('')}
          </div>
        </div>
      </section>

      <section class="section alt has-bg">
        ${bgIcons(THEMES[spot.id] || ALL_ICONS, 6)}
        <div class="wrap spot">
          <div class="reveal from-left">
            <span class="eyebrow">⭐ Product Spotlight</span>
            <h2>${esc(spot.name)}</h2>
            <div class="sub">${esc(spot.category)}</div>
            <p>${esc(spot.summary)}</p>
            <ul class="ticks" style="--accent:${spot.accent}">${spot.highlights.map((h) => `<li>${esc(h.title)}</li>`).join('')}</ul>
            <div class="actions">
              <a class="btn btn-primary" href="#/products/${spot.id}">Learn More <span aria-hidden="true">→</span></a>
              ${spot.webAppUrl ? `<a class="btn btn-outline" href="${esc(spot.webAppUrl)}" target="_blank" rel="noopener">Open Web App ↗</a>` : ''}
            </div>
          </div>
          ${visual({ icon: spot.icon, title: spot.name, sub: spot.category }, spot.highlights.slice(2).map((h, i) => ({ icon: ['📅', '🔔', '🧾', '📊'][i % 4], text: h.title })), spot.accent).replace('class="visual"', 'class="visual reveal zoom"')}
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

      <section class="section alt has-bg" id="capabilities">
        ${bgIcons(THEMES.tech, 6)}
        <div class="wrap">
          ${head('Our Capabilities', 'What We Deliver', 'Modern, reliable technology behind every product, so it stays fast, secure and easy to grow.')}
          <div class="grid g4">${CAPS.map((c) => `
            <div class="card glow reveal"><div class="ci" aria-hidden="true">${c.icon}</div><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div>`).join('')}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          ${head('Why Choose Us', 'More Than Code. We Build Solutions.')}
          <div class="grid g4">${WHY.map((w) => `
            <div class="card glow reveal"><div class="ci" aria-hidden="true">${w.icon}</div><h3>${esc(w.title)}</h3><p>${esc(w.text)}</p></div>`).join('')}
          </div>
        </div>
      </section>

      <section class="section alt">
        <div class="wrap">
          ${head('Our Process', 'How We Work', 'A clear, friendly process that takes you from idea to launch.')}
          <div class="grid g4 steps">${S.process.map((s, i) => `
            <div class="step glow reveal"><span class="sn">STEP 0${i + 1}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>`).join('')}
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
    const d = p.details || {};
    const langs = (p.languages || ['English', 'Tamil']).join(' & ');
    const features = p.highlights.concat(d.moreFeatures || []);
    app.innerHTML = `
      <section class="hero p-hero" style="--accent:${p.accent}">
        <div class="aurora" aria-hidden="true"><span></span><span></span><span></span></div>
        <div class="cursor-light" aria-hidden="true"></div>
        <canvas class="net" aria-hidden="true"></canvas>
        <div class="wrap">
          <a class="crumb" href="#/products">← All Products</a>
          <div class="slide on">
            <div class="copy">
              <span class="badge">${p.icon} ${esc(p.category)} · ${esc(p.status)}</span>
              <h1>${esc(p.name)}</h1>
              <p class="lead">${esc(p.summary)}</p>
              <div class="chips" style="margin-bottom:28px">${p.platforms.map((x) => `<span class="chip">${esc(x)}</span>`).join('')}<span class="chip">${esc(langs)}</span></div>
              <div class="actions">
                ${demoBtn(demoMsg)}
                ${p.webAppUrl ? `<a class="btn btn-outline" href="${esc(p.webAppUrl)}" target="_blank" rel="noopener">Open Web App ↗</a>` : ''}
              </div>
            </div>
            ${visual({ icon: p.icon, title: p.name, sub: p.category }, p.highlights.map((h, i) => ({ icon: ['✅', '⚡', '🔔', '📊'][i % 4], text: h.title })), p.accent)}
          </div>
        </div>
      </section>

      ${d.overview ? `
      <section class="section" style="--accent:${p.accent}">
        <div class="wrap about">
          <div class="reveal from-left">
            <span class="eyebrow">Overview</span>
            <h2>What is ${esc(p.name)}?</h2>
            <div class="sub">${esc(p.category)}</div>
            <p>${esc(d.overview)}</p>
          </div>
          <div class="points">
            <div class="point reveal from-right"><span class="n">📱</span><div><h3>Platforms</h3><p>${esc(p.platforms.join(', '))}</p></div></div>
            <div class="point reveal from-right"><span class="n">🗣️</span><div><h3>Supported Languages</h3><p>${esc(langs)}</p></div></div>
            <div class="point reveal from-right"><span class="n">👥</span><div><h3>Best For</h3><p>${esc(p.whoFor)}</p></div></div>
          </div>
        </div>
      </section>` : ''}

      <section class="section alt has-bg" style="--accent:${p.accent}">
        ${bgIcons(THEMES[p.id] || ALL_ICONS, 7)}
        <div class="wrap">
          ${head('Features', `Everything ${esc(p.name)} Does`, `Made for ${p.whoFor.charAt(0).toLowerCase() + p.whoFor.slice(1)}`)}
          <div class="grid g3">${features.map((h, i) => `
            <div class="feat glow reveal"><div class="n">${i + 1}</div><h3>${esc(h.title)}</h3><p>${esc(h.text)}</p></div>`).join('')}
          </div>
        </div>
      </section>

      ${(p.screenshots || []).length ? `
      <section class="section shots-section" style="--accent:${p.accent}">
        <div class="wrap">
          ${head('Screenshots', `A Look Inside ${esc(p.name)}`, 'The main screens of the app. Click any screenshot to see it full size.')}
          <div class="shots">${p.screenshots.map((x) => `
            <div class="shot reveal">
              <a class="shot-img" href="${esc(ROOT + x.src)}" target="_blank" rel="noopener"><img src="${esc(ROOT + x.src)}" alt="${esc(p.name)}: ${esc(x.title)} screen" loading="lazy" /></a>
              <div class="shot-text"><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></div>
            </div>`).join('')}
          </div>
        </div>
      </section>` : ''}

      ${d.steps ? `
      <section class="section" style="--accent:${p.accent}">
        <div class="wrap">
          ${head('How It Works', 'Get Started in Three Simple Steps')}
          <div class="grid g3 steps">${d.steps.map((x, i) => `
            <div class="step glow reveal"><span class="sn">STEP 0${i + 1}</span><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></div>`).join('')}
          </div>
          ${d.benefits ? `
          <div class="card benefits reveal">
            <h3>Why Choose ${esc(p.name)}</h3>
            <ul class="ticks">${d.benefits.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
          </div>` : ''}
        </div>
      </section>` : ''}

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
    ? new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      el.classList.add('in');
      io.unobserve(el);
      setTimeout(() => el.classList.add('done'), 1000 + (parseInt(el.style.getPropertyValue('--d')) || 0));
    }), { threshold: 0.12 })
    : null;
  const observe = () => document.querySelectorAll('.reveal:not(.in), .steps:not(.in)').forEach((el) => {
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

  // ---------- Hero canvas: product outline icons drifting, linked by faint lines ----------
  let netStop = null;
  const paths = {};
  function startNet(names) {
    if (netStop) netStop();
    const canvas = document.querySelector('.hero .net');
    if (!canvas || reduced || !window.Path2D) return;
    const ctx = canvas.getContext('2d');
    let w, h, items = [], raf, visible = true, t = 0;
    const size = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const m = w < 700 ? 6 : 12;
      items = Array.from({ length: m }, (_, i) => ({
        name: names[i % names.length], x: Math.random() * w, y: Math.random() * h,
        s: 1 + Math.random() * .9, vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22,
        rot: (Math.random() - .5) * .6, vr: (Math.random() - .5) * .002, ph: Math.random() * 6.28,
      }));
    };
    const draw = () => {
      raf = requestAnimationFrame(draw);
      if (!visible || document.hidden) return;
      t += 1;
      const dark = document.documentElement.classList.contains('dark');
      const rgb = getComputedStyle(document.documentElement).getPropertyValue('--net-rgb').trim() || (dark ? '168,162,158' : '120,113,108');
      ctx.clearRect(0, 0, w, h);
      for (const it of items) {
        it.x += it.vx; it.y += it.vy; it.rot += it.vr;
        if (it.x < -30) it.x = w + 30; if (it.x > w + 30) it.x = -30;
        if (it.y < -30) it.y = h + 30; if (it.y > h + 30) it.y = -30;
      }
      ctx.lineWidth = 1;
      for (let i = 0; i < items.length; i++) {
        for (let j = i + 1; j < items.length; j++) {
          const a = items[i], b = items[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 190) {
            ctx.strokeStyle = `rgba(${rgb},${(1 - d / 190) * .12})`;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      for (const it of items) {
        const p = paths[it.name] || (paths[it.name] = new Path2D(ICONS[it.name]));
        const pulse = .16 + Math.sin(t / 80 + it.ph) * .05;
        ctx.save();
        ctx.translate(it.x, it.y); ctx.rotate(it.rot); ctx.scale(it.s, it.s); ctx.translate(-12, -12);
        ctx.strokeStyle = `rgba(${rgb},${pulse + (dark ? .06 : 0)})`;
        ctx.lineWidth = 1.4 / it.s; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.stroke(p);
        ctx.restore();
      }
    };
    const vis = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    vis.observe(canvas);
    size(); draw();
    window.addEventListener('resize', size);
    netStop = () => { cancelAnimationFrame(raf); vis.disconnect(); window.removeEventListener('resize', size); netStop = null; };
  }

  // ---------- Headline words, cursor light, card tilt ----------
  function splitWords() {
    document.querySelectorAll('.copy h1').forEach((h1) => {
      if (h1.dataset.split) return;
      h1.dataset.split = '1';
      let i = 0;
      [...h1.childNodes].forEach((node) => {
        if (node.nodeType === 3) {
          const frag = document.createDocumentFragment();
          node.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const span = document.createElement('span');
            span.className = 'w'; span.style.setProperty('--wi', i++); span.textContent = part;
            frag.appendChild(span);
          });
          node.replaceWith(frag);
        } else if (node.nodeType === 1) {
          node.classList.add('w'); node.style.setProperty('--wi', i++);
        }
      });
    });
  }

  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  function interactive() {
    const hero = document.querySelector('.hero');
    if (hero && finePointer) {
      hero.addEventListener('pointermove', (e) => {
        const r = hero.getBoundingClientRect();
        hero.style.setProperty('--mx', `${e.clientX - r.left}px`);
        hero.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    }
    document.querySelectorAll('.glow').forEach((el) => {
      if (el.dataset.glow) return;
      el.dataset.glow = '1';
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left, y = e.clientY - r.top;
        el.style.setProperty('--mx', `${x}px`);
        el.style.setProperty('--my', `${y}px`);
        if (finePointer && !reduced && el.classList.contains('in')) {
          const rx = ((y / r.height) - .5) * -5, ry = ((x / r.width) - .5) * 5;
          el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
        }
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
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
  const SECTIONS = ['about', 'products', 'services', 'capabilities', 'contact'];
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
    splitWords();
    observe();
    interactive();
    const prod = page === 'products' && id && THEMES[id];
    startNet(prod || ALL_ICONS);
    countUp(document.querySelector('.slide.on'));
    onScroll();
  }

  window.addEventListener('hashchange', route);
  route();
})();
