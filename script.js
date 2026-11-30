(() => {
  'use strict';

  /* ===== EDIT ME: your links and files =====
     Leave a value empty ('') to hide it. Nothing is shown until you add it. */
  const CONFIG = {
    social: {
              facebook: "https://www.facebook.com/jesun.mahmud.58",
              whatsapp: "https://wa.me/8801778743640",
              linkedin: "https://www.linkedin.com/in/md-jesun-mahmud-7b5298453",
              telegram: "https://t.me/+8801778743640"
    }, // full profile URLs
    cvPdf: '',                                                         // e.g. 'assets/cv.pdf'
    certificates: [                                                    // add { title, img } items
      { title: 'HSC Result', img: 'assets/hsc.jpg' },                                // e.g. img: 'assets/certs/hsc.jpg'
      { title: 'SSC Result', img: 'assets/ssc.jpg' }
    ]
  };

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  document.documentElement.classList.add('js');

  /* ---- Page routing (one "page" visible at a time, like the reference design) ---- */
  const pages = $$('.page'), links = $$('.menu a'), menu = $('#menu'), burger = $('#burger');
  const show = () => {
    const id = location.hash.slice(1);
    const page = pages.find(p => p.id === id) || pages[0];
    pages.forEach(p => p.classList.toggle('on', p === page));
    links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + page.id));
    document.title = page.dataset.title + ' | Mollah ISHTIAQ Ahmed AMIM';
    setMenu(false);
    window.scrollTo(0, 0);
  };
  const setMenu = open => {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.firstElementChild.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
  };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  document.addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));
  window.addEventListener('hashchange', show);
  show();

  /* ---- Footer social icons (only those you filled in) ---- */
  const icons = { facebook: 'fa-brands fa-facebook-f', whatsapp: 'fa-brands fa-whatsapp', linkedin: 'fa-brands fa-linkedin-in', telegram: 'fa-brands fa-telegram' };
  Object.entries(CONFIG.social).forEach(([k, url]) => {
    if (!url) return;
    const a = document.createElement('a');
    a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.title = a.ariaLabel = k;
    a.innerHTML = `<i class="${icons[k]}"></i>`;
    $('#soc').appendChild(a);
  });

  /* ---- Certificates grid ---- */
  const certs = $('#certs');
  CONFIG.certificates.forEach(c => {
    const f = document.createElement('figure');
    const im = document.createElement('div'); im.className = 'im';
    if (c.img) { const i = new Image(); i.src = c.img; i.alt = c.title; i.loading = 'lazy'; im.appendChild(i); }
    else im.innerHTML = '<span><i class="fa-solid fa-award"></i>Add image in script.js</span>';
    const cap = document.createElement('figcaption'); cap.textContent = c.title;
    f.append(im, cap); certs.appendChild(f);
  });

  /* ---- CV download ---- */
  if (CONFIG.cvPdf) {
    $('#cvbtn').href = CONFIG.cvPdf; $('#cvbtn').hidden = false;
    $('#cvbtn').setAttribute('download', '');
    $('#cvmsg').textContent = 'Download my latest curriculum vitae.';
  }

  /* ---- Contact form validation (demo only, no backend) ---- */
  const form = $('#form'), ok = $('#ok');
  const rules = {
    name: v => v.trim().length >= 2 || 'Enter your name (at least 2 characters).',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Enter a valid email address.',
    subject: v => v.trim().length >= 3 || 'Enter a subject (at least 3 characters).',
    message: v => v.trim().length >= 10 || 'Write a message (at least 10 characters).'
  };
  const check = f => {
    const r = rules[f.name](f.value);
    $('#e-' + f.name).textContent = r === true ? '' : r;
    f.classList.toggle('bad', r !== true);
    return r === true;
  };
  const fields = $$('input,textarea', form);
  fields.forEach(f => f.addEventListener('input', () => f.classList.contains('bad') && check(f)));
  form.addEventListener('submit', e => {
    e.preventDefault(); ok.hidden = true;
    if (!fields.map(check).every(Boolean)) return fields.find(f => f.classList.contains('bad')).focus();
    ok.textContent = `Thank you, ${form.name.value.trim()}! This form is a demo, so your message was not sent. Please use the email link above to reach me.`;
    ok.hidden = false; form.reset();
  });
})();
