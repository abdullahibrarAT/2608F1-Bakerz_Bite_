// Bakerz Bite: shared JavaScript for separate HTML pages.
const money = n => 'Rs. ' + Number(n).toLocaleString('en-PK');
const products = [
  { id: 1, name: 'Classic Butter Croissant', category: 'Pastries', price: 320, tag: 'BESTSELLER', image: 'images/Classic Butter Croissant.jfif', description: 'Flaky, golden layers made with real butter.', ingredients: 'Wheat flour, butter, milk, yeast, sugar, salt.' },
  { id: 2, name: 'Chocolate Fudge Cake', category: 'Cakes', price: 1450, tag: 'FAVOURITE', image: 'images/Chocolate Fudge Cake.jfif', description: 'Rich chocolate sponge with smooth fudge frosting.', ingredients: 'Wheat flour, cocoa, eggs, butter, sugar, cream.' },
  { id: 3, name: 'Almond Danish', category: 'Pastries', price: 390, tag: 'FRESH DAILY', image: 'images/Almond Danish.jfif', description: 'A buttery pastry finished with almond cream.', ingredients: 'Wheat flour, butter, almonds, milk, eggs, sugar.' },
  { id: 4, name: 'Red Velvet Cupcake', category: 'Cakes', price: 280, tag: 'POPULAR', image: 'images/Red Velvet Cupcake.jfif', description: 'Soft red velvet with cream cheese frosting.', ingredients: 'Flour, cocoa, eggs, butter, cream cheese, sugar.' },
  { id: 5, name: 'Chocolate Chip Cookies', category: 'Cookies', price: 220, tag: 'CLASSIC', image: 'images/Chocolate Chip Cookies.jfif', description: 'Crisp edges and a soft chocolate centre.', ingredients: 'Flour, butter, chocolate chips, eggs, sugar.' },
  { id: 6, name: 'Strawberry Cheesecake', category: 'Cakes', price: 1650, tag: 'SIGNATURE', image: 'images/Strawberry Cheesecake.jfif', description: 'Creamy cheesecake topped with strawberries.', ingredients: 'Cream cheese, strawberries, biscuit, butter, sugar.' },
  { id: 7, name: 'Cinnamon Roll', category: 'Pastries', price: 300, tag: 'WARM & SOFT', image: 'images/Almond Danish.jfif', description: 'Soft swirl with cinnamon sugar and glaze.', ingredients: 'Flour, milk, butter, cinnamon, yeast, sugar.' },
  { id: 8, name: 'Oatmeal Raisin Cookies', category: 'Cookies', price: 200, tag: 'HOMESTYLE', image: 'images/Oatmeal Raisin Cookies.jfif', description: 'Chewy cookies with oats and sweet raisins.', ingredients: 'Oats, flour, butter, raisins, eggs, sugar.' },
  { id: 9, name: 'Apple Crumble Pie', category: 'Pies', price: 720, tag: 'BAKED TODAY', image: 'images/Apple Crumble Pi.jfif', description: 'Tender apples under a buttery crumble topping.', ingredients: 'Apples, flour, butter, cinnamon, sugar.' },
  { id: 10, name: 'Lemon Meringue Pie', category: 'Pies', price: 690, tag: 'ZESTY', image: 'images/Lemon Meringue Pie.jfif', description: 'Bright lemon curd with a soft meringue top.', ingredients: 'Lemon, eggs, flour, butter, sugar.' },
  { id: 11, name: 'Double Chocolate Brownie', category: 'Cookies', price: 260, tag: 'RICH', image: 'images/Double Chocolate Brownie.jfif', description: 'Dense chocolate brownie with a fudgy centre.', ingredients: 'Chocolate, cocoa, flour, eggs, butter, sugar.' },
  { id: 12, name: 'Vanilla Celebration Cake', category: 'Cakes', price: 1850, tag: 'CELEBRATE', image: 'images/Vanilla Celebration Cake.jfif', description: 'A soft vanilla cake for special moments.', ingredients: 'Flour, eggs, butter, vanilla, cream, sugar.' }
];
const merch = [
  { id: 101, name: 'Bakerz Bite Mug', category: 'Mugs', price: 850, tag: 'MERCH', image: 'images/Bakerz Bite Mug.jfif', description: 'A ceramic mug for warm coffee moments.', ingredients: 'Ceramic mug.' },
  { id: 102, name: 'Everyday Tote Bag', category: 'Bags', price: 650, tag: 'MERCH', image: 'images/Everyday Tote Bag.jfif', description: 'Reusable bakery-inspired tote bag.', ingredients: 'Reusable fabric tote.' },
  { id: 103, name: 'Bakerz Glass Cup', category: 'Glasses', price: 720, tag: 'MERCH', image: 'images/glass cup.jfif', description: 'Clear glass for refreshing drinks.', ingredients: 'Glassware.' },
  { id: 104, name: 'Serving Tray', category: 'Trays', price: 1100, tag: 'MERCH', image: 'images/Serving Tray.jfif', description: 'A lovely tray for serving bakery treats.', ingredients: 'Serving tray.' }
];
const card = p => `<article class="product-card" data-id="${p.id}" tabindex="0" role="button"><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-badge">${p.tag}</span></div><div class="product-info"><span class="product-meta">${p.category}</span><h3>${p.name}</h3><p>${p.description}</p><div class="product-bottom"><span class="product-price">${money(p.price)}</span><span class="view-detail">VIEW DETAILS ↗</span></div></div></article>`;
const byId = id => document.getElementById(id);
function renderGrid(id, list) { const el = byId(id); if (el) el.innerHTML = list.map(card).join('') }
renderGrid('featuredGrid', [products[0], products[1], products[4], products[5]]);
renderGrid('allProductsGrid', products); renderGrid('merchGrid', merch);
const categoryGrid = byId('categoryProductsGrid'); if (categoryGrid) { const page = location.pathname.toLowerCase(); let list = page.includes('cakes') ? products.filter(p => p.category === 'Cakes') : page.includes('pastries') ? products.filter(p => p.category === 'Pastries') : products.filter(p => ['Cookies', 'Pies'].includes(p.category)); renderGrid('categoryProductsGrid', list) }
// Product filtering and sorting on products.html
let chosen = 'All'; function filterProducts() { const search = (byId('productSearch')?.value || '').toLowerCase(); let list = products.filter(p => (chosen === 'All' || p.category === chosen) && (`${p.name} ${p.category} ${p.description}`).toLowerCase().includes(search)); const sort = byId('sortProducts')?.value; if (sort === 'low') list.sort((a, b) => a.price - b.price); if (sort === 'high') list.sort((a, b) => b.price - a.price); if (sort === 'az') list.sort((a, b) => a.name.localeCompare(b.name)); renderGrid('allProductsGrid', list); if (byId('resultCount')) byId('resultCount').textContent = `Showing ${list.length} of ${products.length} treats`; if (byId('emptyState')) byId('emptyState').hidden = !!list.length }
byId('categoryFilters')?.addEventListener('click', e => { const b = e.target.closest('[data-category]'); if (!b) return; chosen = b.dataset.category; document.querySelectorAll('.filter-chip').forEach(x => x.classList.toggle('selected', x === b)); filterProducts() }); byId('productSearch')?.addEventListener('input', filterProducts); byId('sortProducts')?.addEventListener('change', filterProducts); byId('clearFilters')?.addEventListener('click', () => { chosen = 'All'; byId('productSearch').value = ''; byId('sortProducts').value = 'default'; document.querySelectorAll('.filter-chip').forEach(x => x.classList.toggle('selected', x.dataset.category === 'All')); filterProducts() });
// Mobile navigation
byId('menuToggle')?.addEventListener('click', () => byId('mainNav')?.classList.toggle('open'));
// Product detail pop-up
const modal = byId('productModal'); function openProduct(id) { const p = [...products, ...merch].find(x => x.id === Number(id)); if (!p || !modal) return; byId('modalImage').src = p.image; byId('modalImage').alt = p.name; byId('modalCategory').textContent = p.category; byId('modalTitle').textContent = p.name; byId('modalDescription').textContent = p.description; byId('modalPrice').textContent = money(p.price); byId('modalIngredients').textContent = p.ingredients; modal.classList.add('show'); modal.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden' } function closeModal() { modal?.classList.remove('show'); modal?.setAttribute('aria-hidden', 'true'); document.body.style.overflow = '' } document.addEventListener('click', e => { const c = e.target.closest('.product-card'); if (c) openProduct(c.dataset.id) }); document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); if ((e.key === 'Enter' || e.key === ' ') && document.activeElement.classList.contains('product-card')) openProduct(document.activeElement.dataset.id) }); byId('modalClose')?.addEventListener('click', closeModal); modal?.addEventListener('click', e => { if (e.target === modal) closeModal() }); byId('modalOrder')?.addEventListener('click', () => location.href = 'contact.html');
// Visitor count shared by pages
let visits = Number(localStorage.getItem('bbVisits') || 0) + 1; localStorage.setItem('bbVisits', visits); if (byId('visitorCount')) byId('visitorCount').textContent = visits.toLocaleString();
// Date, time and HTML5 geolocation ticker
let place = 'Location permission not shared'; function tick() { const n = new Date(); const d = n.toLocaleDateString(undefined, { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' }); const t = n.toLocaleTimeString(); if (byId('tickerText')) byId('tickerText').textContent = `${d} · ${t} · ${place} · ` } if (navigator.geolocation) navigator.geolocation.getCurrentPosition(p => { place = `Location: ${p.coords.latitude.toFixed(2)}, ${p.coords.longitude.toFixed(2)}`; tick() }, () => tick(), { timeout: 5000 }); tick(); setInterval(tick, 1000); if (byId('yearNow')) byId('yearNow').textContent = new Date().getFullYear();
// Contact form demo
byId('contactForm')?.addEventListener('submit', e => { e.preventDefault(); byId('contactMessage').textContent = 'Thank you! Your message has been recorded for this demo.'; e.target.reset() });
// Feedback and rating demo
let rating = 0; document.querySelectorAll('#ratingPicker button').forEach(b => b.addEventListener('click', () => { rating = Number(b.dataset.rating); document.querySelectorAll('#ratingPicker button').forEach(x => { x.textContent = Number(x.dataset.rating) <= rating ? '★' : '☆'; x.classList.toggle('selected', Number(x.dataset.rating) <= rating) }) })); function safe(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])) } function drawFeedback() { const box = byId('feedbackList'); if (!box) return; const entries = JSON.parse(localStorage.getItem('bbFeedback') || '[]'); box.innerHTML = entries.slice(-4).reverse().map(x => `<div class="feedback-entry"><strong>${safe(x.name)}</strong> <span>${'★'.repeat(x.rating)}</span><p>${safe(x.text)}</p></div>`).join('') } byId('feedbackForm')?.addEventListener('submit', e => { e.preventDefault(); if (!rating) { byId('feedbackMessage').textContent = 'Please choose a star rating first.'; return } const f = new FormData(e.target), a = JSON.parse(localStorage.getItem('bbFeedback') || '[]'); a.push({ name: f.get('feedbackName'), rating, text: f.get('feedbackText') }); localStorage.setItem('bbFeedback', JSON.stringify(a)); byId('feedbackMessage').textContent = 'Thank you for your feedback!'; e.target.reset(); rating = 0; document.querySelectorAll('#ratingPicker button').forEach(x => x.textContent = '☆'); drawFeedback() }); drawFeedback();
// Keep video playing when browser allows autoplay; poster remains fallback.
document.querySelector('.hero-video')?.play().catch(() => { });

// ===== UX upgrade: scroll, reveal, enhanced filtering and gallery lightbox =====
(() => {
  // Current page navigation state
  const currentFile = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.main-nav .nav-link').forEach(link => {
    const target = (link.getAttribute('href') || '').toLowerCase();
    link.classList.toggle('active', target === currentFile);
    if (target === currentFile) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  // Close mobile navigation after choosing a page
  document.querySelectorAll('.main-nav .nav-link').forEach(link => link.addEventListener('click', () => {
    byId('mainNav')?.classList.remove('open');
    byId('menuToggle')?.setAttribute('aria-expanded', 'false');
  }));
  byId('menuToggle')?.setAttribute('aria-expanded', 'false');
  byId('menuToggle')?.addEventListener('click', () => {
    byId('menuToggle').setAttribute('aria-expanded', String(byId('mainNav')?.classList.contains('open')));
  });

  // Scroll progress + back-to-top + compact header state
  const progress = document.createElement('div');
  progress.className = 'scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.appendChild(progress);
  const topButton = document.createElement('button');
  topButton.className = 'back-to-top';
  topButton.type = 'button';
  topButton.setAttribute('aria-label', 'Back to top');
  topButton.title = 'Back to top';
  topButton.innerHTML = '↑';
  document.body.appendChild(topButton);
  topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  let scrollTicking = false;
  const updateScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    progress.style.width = `${pct}%`;
    topButton.classList.toggle('visible', window.scrollY > 420);
    document.querySelector('.site-header')?.classList.toggle('scrolled', window.scrollY > 18);
    scrollTicking = false;
  };
  window.addEventListener('scroll', () => {
    if (!scrollTicking) { window.requestAnimationFrame(updateScroll); scrollTicking = true; }
  }, { passive: true });
  updateScroll();

  // Reveal content as it enters the viewport
  const revealTargets = document.querySelectorAll('main section, .product-card, .offer-card, .gallery-grid img, .sitemap-grid a, .contact-item');
  revealTargets.forEach((el, i) => {
    if (el.closest('.hero')) return;
    el.classList.add('reveal');
    if (el.classList.contains('product-card')) el.style.transitionDelay = `${(i % 4) * 65}ms`;
  });
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('in-view'); revealObserver.unobserve(entry.target); }
    }), { threshold: 0.08, rootMargin: '0px 0px -35px 0px' });
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  } else document.querySelectorAll('.reveal').forEach(el => el.classList.add('in-view'));

  // Price range filter added to the existing category/search/sort controls
  if (byId('allProductsGrid') && byId('filterTools')) {
    const wrap = document.createElement('label');
    wrap.className = 'price-filter';
    wrap.innerHTML = '<span>Max price: <b id="maxPriceLabel">Rs. 2,000</b></span><input id="maxPriceFilter" type="range" min="200" max="2000" step="50" value="2000" aria-label="Maximum price">';
    byId('filterTools').appendChild(wrap);
    const priceRange = byId('maxPriceFilter');
    const originalFilter = filterProducts;
    // Wrap filter function so the price control participates in every filter action.
    filterProducts = function () {
      const q = (byId('productSearch')?.value || '').toLowerCase();
      let list = products.filter(p => (chosen === 'All' || p.category === chosen) && p.price <= Number(priceRange.value) && (`${p.name} ${p.category} ${p.description}`).toLowerCase().includes(q));
      const sort = byId('sortProducts')?.value;
      if (sort === 'low') list.sort((a, b) => a.price - b.price);
      if (sort === 'high') list.sort((a, b) => b.price - a.price);
      if (sort === 'az') list.sort((a, b) => a.name.localeCompare(b.name));
      renderGrid('allProductsGrid', list);
      if (byId('resultCount')) byId('resultCount').textContent = `Showing ${list.length} of ${products.length} treats`;
      if (byId('emptyState')) byId('emptyState').hidden = !!list.length;
    };
    priceRange.addEventListener('input', () => {
      byId('maxPriceLabel').textContent = money(priceRange.value);
      filterProducts();
    });
    byId('clearFilters')?.addEventListener('click', () => {
      priceRange.value = '2000';
      byId('maxPriceLabel').textContent = 'Rs. 2,000';
      filterProducts();
    });
    filterProducts();
  }

  // Gallery image lightbox
  const gallery = document.querySelector('.gallery-grid');
  if (gallery) {
    const lightbox = document.createElement('div');
    lightbox.className = 'gallery-lightbox';
    lightbox.innerHTML = '<button type="button" class="gallery-lightbox-close" aria-label="Close image">×</button><img alt="Expanded bakery gallery image"><p></p>';
    document.body.appendChild(lightbox);
    const bigImage = lightbox.querySelector('img');
    const close = () => { lightbox.classList.remove('open'); document.body.style.overflow = ''; };
    gallery.querySelectorAll('img').forEach(img => {
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', `View larger image: ${img.alt}`);
      const show = () => { bigImage.src = img.src; bigImage.alt = img.alt; lightbox.querySelector('p').textContent = img.alt; lightbox.classList.add('open'); document.body.style.overflow = 'hidden'; };
      img.addEventListener('click', show);
      img.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(); } });
    });
    lightbox.querySelector('button').addEventListener('click', close);
    lightbox.addEventListener('click', e => { if (e.target === lightbox) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }
})();
