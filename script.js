const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
document.documentElement.classList.add('js');

// ស្នាដៃ៖ [លេខឯកសារក្នុង images/works, ប្រភេទ, ចំណងជើង]
const works = [
  [22,'khmer','បុណ្យឯករាជ្យជាតិ'], [3,'drink','Mellow Coffee'], [6,'food','Pizza'], [0,'khmer','ទិវា ៧ មករា'],
  [9,'drink','Coca-Cola ថ្ងៃបុណ្យ'], [20,'food','Burger'], [1,'khmer','បុណ្យប្រពៃណីខ្មែរ'], [10,'brand','ហាងកាហ្វេ'],
  [4,'brand','Nike Air Force'], [5,'drink','Orange Juice'], [12,'food','Hot Dog'], [15,'brand','iPhone 16 Pro'],
  [14,'drink','Matcha'], [18,'food','Pizza Delivery'], [2,'brand','Hotel & Resort'], [16,'drink','Coffee'],
  [19,'food','Wrap'], [17,'brand','Graphic Design Services'], [7,'food','Chicken Fried Rice'], [11,'drink','Buy 2 Free 1'],
  [21,'food','Pizza Hot & Fresh'], [8,'food','នំប៉័ងគៀប'], [13,'brand','Name Card']
];

const gallery = $('#gallery');
works.forEach(([n, type, title]) => {
  gallery.insertAdjacentHTML('beforeend',
    `<button class="work reveal" data-type="${type}">
       <img src="images/works/${n}.jpg" alt="${title}" loading="lazy"><span>${title}</span>
     </button>`);
});

// Animation ពេល scroll
const reveal = new IntersectionObserver((items) => {
  items.filter((i) => i.isIntersecting).forEach((item, order) => {
    item.target.style.transitionDelay = `${order * 90}ms`;
    item.target.classList.add('show');
    reveal.unobserve(item.target);
    setTimeout(() => (item.target.style.transitionDelay = ''), 1500);
  });
});
$$('.reveal').forEach((el) => reveal.observe(el));

// Filter ស្នាដៃ
$$('.filters button').forEach((btn) => btn.addEventListener('click', () => {
  $$('.filters button').forEach((b) => b.classList.toggle('on', b === btn));
  $$('.work').forEach((w) => {
    const match = btn.dataset.f === 'all' || w.dataset.type === btn.dataset.f;
    w.classList.toggle('hide', !match);
    w.classList.remove('pop');
    if (match) { w.classList.add('show'); void w.offsetWidth; w.classList.add('pop'); }
  });
}));

// មើលរូបធំ
const box = $('#box');
gallery.addEventListener('click', (e) => {
  const work = e.target.closest('.work');
  if (!work) return;
  box.querySelector('img').src = work.querySelector('img').src;
  box.querySelector('p').textContent = work.querySelector('span').textContent;
  box.showModal();
});
box.addEventListener('click', (e) => { if (e.target.tagName !== 'IMG') box.close(); });

// Menu លើទូរស័ព្ទ
const nav = $('nav'), menu = $('#menu');
menu.addEventListener('click', () => menu.setAttribute('aria-expanded', nav.classList.toggle('open')));
nav.addEventListener('click', () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', false); });

// Progress bar និង menu ដែលកំពុងមើល
addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('#bar').style.transform = `scaleX(${scrollY / max})`;
  let current = '';
  $$('section').forEach((s) => { if (s.getBoundingClientRect().top < innerHeight / 2) current = s.id; });
  $$('nav a').forEach((a) => a.classList.toggle('on', a.hash === '#' + current));
}, { passive: true });

// Card ផ្អៀងតាម mouse
$$('.card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(700px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
  });
  card.addEventListener('mouseleave', () => (card.style.transform = ''));
});
