// Theme toggle
(function(){
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('theme');
  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  if (savedTheme === 'light' || (!savedTheme && prefersLight)) root.classList.add('light');
  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn){
    const updateThemeIcon = () => { themeBtn.textContent = root.classList.contains('light') ? '🌞' : '🌙'; };
    updateThemeIcon();
    themeBtn.addEventListener('click', () => { root.classList.toggle('light'); localStorage.setItem('theme', root.classList.contains('light') ? 'light' : 'dark'); updateThemeIcon(); });
  }
})();

// Language toggle (EN/NL)
(function(){
  const dict = {
    nl: {
      'nav-about':'Over mij','nav-services':'Diensten','nav-contact':'Contact','nav-order':'Bestellen',
      'hero-title':'Hoi, ik ben <span class="accent">Razhan</span>.',
      'hero-subtitle':'Leerling bij St. Nicolaaslyceum — ik bouw simpele, snelle websites met focus op <strong>design</strong> en <strong>performance</strong>.',
      'hero-explore':'Bekijk diensten','hero-contact':'Neem contact op',
      'design-h2':'Design opties',
      'design-p':'Kies je stijl: zwart/wit/grijs met <em>dark</em>/<em>light</em> mode. Accenten in goud, strakke typografie, subtiele animaties.',
      'design-li1':'🖤 Thema: <code>Dark</code> & <code>Light</code>','design-li2':'⚙️ Layout: minimalistisch & responsief','design-li3':'✨ Details: hover effecten & smooth scroll','design-li4':'🎬 Media: YouTube embeds & lokale video's',
      'about-h2':'Over mij','about-p':'Ik hou van lichamelijke opvoeding, voetbal en MMA, en ik maak graag websites. Mijn stijl: zwart–wit–grijs met gouden accenten en duidelijke tekst.',
      'services-h2':'Diensten & Prijzen','svc1-title':'Landing page — levering binnen 3 dagen','svc1-desc':'Een strakke, snelle one-pager met jouw tekst, kleuren en contactknop.','svc1-price':'<strong>€149–€249</strong> (afhankelijk van inhoud en extra's)',
      'svc2-title':'Complete portfolio website','svc2-desc':'Meerdere pagina's (Over, Contact, Galerie), dark/light mode, responsive design.','svc2-price':'<strong>€299–€549</strong> (ontwerp + opzet + basis SEO)',
      'svc3-title':'Snelheidsoptimalisatie','svc3-desc':'Optimaliseer afbeeldingen, code en laadtijden. Score verbeteringen in Lighthouse.','svc3-price':'<strong>€79–€149</strong> (per site)',
      'svc4-title':'Onderhoud & support','svc4-desc':'Kleine wijzigingen, bugfixes, content updates en GitHub Pages hulp.','svc4-price':'<strong>€19/maand</strong> of <strong>€29/uur</strong>',
      'services-notice':'Prijzen zijn indicatief. Vraag een offerte op maat. Levering binnen 3 dagen geldt voor een standaard landing page.',
      'order-cta':'Bestel nu',
      'contact-h2':'Contact','contact-notice':'Levering binnen 3 dagen — neem contact op voor prijs & planning.',
      'footer':'© 2025 Razhan Ghasemi. Gebouwd met HTML • CSS • JS.',
      'order-h2':'Bestellen','order-desc':'Vul het formulier in. Je ontvangt een bevestiging per e‑mail, en ik neem contact op met planning & prijs.','order-name':'Volledige naam','order-email':'E‑mail','order-service':'Kies een dienst','order-extras':'Extra's','order-deadline':'Gewenste levering','order-message':'Details / beschrijving','order-submit':'Verstuur bestelling','order-cancel':'Annuleren',
      'success-title':'Bedankt! Je bestelling is verstuurd.','success-text':'Ik heb je aanvraag ontvangen. Ik mail je snel terug met bevestiging, prijs en planning.','success-back':'Terug naar home'
    },
    en: {
      'nav-about':'About','nav-services':'Services','nav-contact':'Contact','nav-order':'Order',
      'hero-title':'Hi, I'm <span class="accent">Razhan</span>.',
      'hero-subtitle':'Student at St. Nicolaaslyceum — I build simple, fast websites focused on <strong>design</strong> and <strong>performance</strong>.',
      'hero-explore':'View services','hero-contact':'Get in touch',
      'design-h2':'Design options',
      'design-p':'Choose your style: black/white/grey with <em>dark</em>/<em>light</em> mode. Gold accents, clean typography, subtle animations.',
      'design-li1':'🖤 Theme: <code>Dark</code> & <code>Light</code>','design-li2':'⚙️ Layout: minimalist & responsive','design-li3':'✨ Details: hover effects & smooth scroll','design-li4':'🎬 Media: YouTube embeds & local videos',
      'about-h2':'About Me','about-p':'I enjoy PE, football, and MMA, and I like building websites. My style: black–white–grey with gold accents and clear text.',
      'services-h2':'Services & Pricing','svc1-title':'Landing page — delivered within 3 days','svc1-desc':'A clean, fast one‑pager with your copy, colors, and contact button.','svc1-price':'<strong>€149–€249</strong> (depends on content & extras)',
      'svc2-title':'Complete portfolio website','svc2-desc':'Multiple pages (About, Contact, Gallery), dark/light mode, responsive design.','svc2-price':'<strong>€299–€549</strong> (design + setup + basic SEO)',
      'svc3-title':'Speed optimization','svc3-desc':'Optimize images, code, and load time. Lighthouse score improvements.','svc3-price':'<strong>€79–€149</strong> (per site)',
      'svc4-title':'Maintenance & support','svc4-desc':'Small changes, bug fixes, content updates, and GitHub Pages help.','svc4-price':'<strong>€19/month</strong> or <strong>€29/hour</strong>',
      'services-notice':'Prices are indicative. Ask for a custom quote. 3‑day delivery applies to a standard landing page.',
      'order-cta':'Order now',
      'contact-h2':'Contact','contact-notice':'Delivery within 3 days — contact for pricing & scheduling.',
      'footer':'© 2025 Razhan Ghasemi. Built with HTML • CSS • JS.',
      'order-h2':'Place an Order','order-desc':'Fill the form. You'll receive a confirmation email and I'll reply with schedule & pricing.','order-name':'Full name','order-email':'Email','order-service':'Choose a service','order-extras':'Extras','order-deadline':'Desired delivery','order-message':'Details / description','order-submit':'Submit order','order-cancel':'Cancel',
      'success-title':'Thank you! Your order was sent.','success-text':'I've received your request. I'll email back soon with confirmation, pricing and schedule.','success-back':'Back to home'
    }
  };
  const btn = document.getElementById('langToggle');
  const stored = localStorage.getItem('lang') || 'nl';
  function apply(lang){
    document.documentElement.lang = lang;
    if (btn) btn.textContent = lang.toUpperCase();
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const html = dict[lang][key];
      if (html) el.innerHTML = html;
    });
    localStorage.setItem('lang', lang);
  }
  apply(stored);
  if (btn) btn.addEventListener('click', () => apply(btn.textContent.trim().toLowerCase() === 'nl' ? 'en' : 'nl'));
})();

// Smooth scroll
(document.querySelectorAll('a[href^="#"]')||[]).forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior:'smooth', block:'start' }); }
  });
});

// 3D tilt effect for cards
function addTilt(selector, max=10){
  document.querySelectorAll(selector).forEach(el=>{
    el.classList.add('tilt');
    el.addEventListener('mousemove', e=>{
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const rx = ((y/r.height)-0.5)*-2*max;
      const ry = ((x/r.width)-0.5)*2*max;
      el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
    el.addEventListener('mouseleave', ()=>{ el.style.transform = 'rotateX(0) rotateY(0)'; });
  });
}
addTilt('.card', 6);

// Parallax on hero content
(function(){
  const hc = document.querySelector('.hero-content');
  if(!hc) return;
  hc.addEventListener('mousemove', e=>{
    const r = hc.getBoundingClientRect();
    const x = (e.clientX - r.left)/r.width - 0.5;
    const y = (e.clientY - r.top)/r.height - 0.5;
    hc.style.transform = `translate3d(${x*8}px, ${y*8}px, 0)`;
  });
  hc.addEventListener('mouseleave', ()=>{ hc.style.transform = 'translate3d(0,0,0)'; });
})();

// Reveal on scroll
(function(){
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('in'); });
  },{threshold:0.12});
  document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
})();
