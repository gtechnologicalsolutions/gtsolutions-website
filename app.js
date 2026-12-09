(function () {
  const { company, products } = window.SITE;
  const app = document.getElementById('app');

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const waLink = (msg) => `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(msg)}`;

  // Fill company details everywhere
  document.querySelectorAll('[data-company-name]').forEach((el) => (el.textContent = company.name));
  document.querySelectorAll('[data-company-tagline]').forEach((el) => (el.textContent = company.tagline));
  document.querySelectorAll('[data-company-city]').forEach((el) => (el.textContent = company.city));
  document.querySelectorAll('[data-whatsapp]').forEach((el) => (el.href = waLink(`Hi ${company.name}, I would like to know more about your apps.`)));
  document.getElementById('year').textContent = new Date().getFullYear();

  const card = (p) => `
    <a class="card" href="#/products/${p.id}" style="--accent:${p.accent}">
      <div class="card-icon" aria-hidden="true">${p.icon}</div>
      <h3>${esc(p.name)}</h3>
      <div class="tamil">${esc(p.tamil)} · ${esc(p.category)}</div>
      <p>${esc(p.summary)}</p>
      <div class="chips">
        <span class="chip chip-status">${esc(p.status)}</span>
        ${p.platforms.map((x) => `<span class="chip">${esc(x)}</span>`).join('')}
      </div>
      <span class="card-link">View details →</span>
    </a>`;

  const contactBlock = () => `
    <section class="section" id="contact">
      <div class="wrap">
        <div class="section-head">
          <h2>Talk to us</h2>
          <p class="muted">Want a free demo, pricing, or a custom feature? Reach us any way you like.</p>
        </div>
        <div class="contact">
          <a href="${waLink(`Hi ${company.name}, I would like a demo.`)}" target="_blank" rel="noopener">
            <span class="muted small">WhatsApp</span><strong>Chat with us</strong></a>
          <a href="tel:${company.phone.replace(/\s/g, '')}"><span class="muted small">Phone</span><strong>${esc(company.phone)}</strong></a>
          <a href="mailto:${company.email}"><span class="muted small">Email</span><strong>${esc(company.email)}</strong></a>
        </div>
      </div>
    </section>`;

  function home(scrollTo) {
    document.title = `${company.name} | Software for temples, finance and small businesses`;
    app.innerHTML = `
      <section class="hero">
        <div class="wrap">
          <span class="eyebrow">Made in Tamil Nadu · Tamil & English</span>
          <h1>Software that makes <em>everyday work</em> simple.</h1>
          <p>${esc(company.tagline)} Built for the way temples, collection agents and small businesses really work.</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="#/products">See our products</a>
            <a class="btn btn-whatsapp" href="${waLink(`Hi ${company.name}, I would like a demo.`)}" target="_blank" rel="noopener">Get a free demo</a>
          </div>
        </div>
      </section>

      <section class="section" id="products">
        <div class="wrap">
          <div class="section-head">
            <h2>Our products</h2>
            <p class="muted">Pick a product to see everything it does.</p>
          </div>
          <div class="grid">${products.map(card).join('')}</div>
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          <div class="section-head"><h2>Why choose us</h2></div>
          <div class="why">
            <div><span class="ico">📱</span><h3>Works on your phone</h3><p>Simple screens anyone can use, on Android and in the browser.</p></div>
            <div><span class="ico">🗣️</span><h3>Tamil & English</h3><p>Switch language any time. Your team works in the language they know.</p></div>
            <div><span class="ico">🔒</span><h3>Your data is safe</h3><p>Private accounts, secure sign-in and regular backups.</p></div>
            <div><span class="ico">🤝</span><h3>Local support</h3><p>Talk to the people who built it, on WhatsApp or phone.</p></div>
          </div>
        </div>
      </section>
      ${contactBlock()}`;
    if (scrollTo) document.getElementById(scrollTo)?.scrollIntoView();
    else window.scrollTo(0, 0);
  }

  function product(p) {
    document.title = `${p.name} | ${company.name}`;
    const others = products.filter((x) => x.id !== p.id);
    app.innerHTML = `
      <section class="p-hero" style="--accent:${p.accent}">
        <div class="wrap">
          <a class="back" href="#/products">← All products</a>
          <div class="p-title">
            <div class="card-icon" aria-hidden="true">${p.icon}</div>
            <div>
              <h1>${esc(p.name)}</h1>
              <div class="muted">${esc(p.tamil)} · ${esc(p.category)}</div>
            </div>
          </div>
          <p class="p-summary">${esc(p.summary)}</p>
          <div class="chips">
            <span class="chip chip-status">${esc(p.status)}</span>
            ${p.platforms.map((x) => `<span class="chip">${esc(x)}</span>`).join('')}
          </div>
          <div class="hero-actions" style="justify-content:flex-start">
            <a class="btn btn-whatsapp" href="${waLink(`Hi ${company.name}, I would like a demo of ${p.name}.`)}" target="_blank" rel="noopener">Ask for a demo on WhatsApp</a>
            ${p.webAppUrl ? `<a class="btn btn-ghost" href="${esc(p.webAppUrl)}" target="_blank" rel="noopener">Open web app ↗</a>` : ''}
          </div>
        </div>
      </section>

      <section class="section" style="--accent:${p.accent}">
        <div class="wrap">
          <div class="section-head">
            <h2>What it does</h2>
            <p class="muted">Made for ${esc(p.whoFor.charAt(0).toLowerCase() + p.whoFor.slice(1))}</p>
          </div>
          <div class="features">
            ${p.highlights.map((h) => `<div class="feature"><h3>${esc(h.title)}</h3><p>${esc(h.text)}</p></div>`).join('')}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          <div class="callout">
            <div><h3>See ${esc(p.name)} in action</h3><p>We'll show you a live demo and set it up for you.</p></div>
            <a class="btn btn-whatsapp" href="${waLink(`Hi ${company.name}, I would like a demo of ${p.name}.`)}" target="_blank" rel="noopener">Chat on WhatsApp</a>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          <div class="section-head"><h2>Our other products</h2></div>
          <div class="grid">${others.map(card).join('')}</div>
        </div>
      </section>`;
    window.scrollTo(0, 0);
  }

  function route() {
    const parts = location.hash.replace(/^#\/?/, '').split('/');
    if (parts[0] === 'products' && parts[1]) {
      const p = products.find((x) => x.id === parts[1]);
      if (p) return product(p);
    }
    if (parts[0] === 'products') return home('products');
    if (parts[0] === 'contact') return home('contact');
    home();
  }

  window.addEventListener('hashchange', route);
  route();
})();
