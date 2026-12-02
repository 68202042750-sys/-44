// ==========================================
// 1. MENU DATA (BEAM CAFE)
// ==========================================
const menuItems = [
  {
    id: 1,
    menuType: 'dessert',
    category: 'signature',
    tag: 'BEAM SIGNATURE',
    en: 'SAPPHIRE MATCHA YUZU TART',
    name: 'ทาร์ตครีมมัทฉะอัญชันและเจลลี่ยูซุ',
    desc: 'ฐานทาร์ตเนยฝรั่งเศสอบกรอบ สอดไส้เจลลี่ส้มยูซุเปรี้ยวอมหวาน ท็อปด้วยครีมมัทฉะอัญชันออร์แกนิกและแผ่นเงินบริสุทธิ์',
    price: 265,
    cal: '280 KCAL',
    prep: '8 MIN',
    img: 'assets/sapphire-matcha-yuzu-tart.png'
  },
  {
    id: 2,
    menuType: 'dessert',
    category: 'tart',
    tag: 'CHEF CHOICE',
    en: 'BLUEBERRY EARL GREY MILLE-FEUILLE',
    name: 'มิลเฟยครีมชาเอิร์ลเกรย์บลูเบอร์รี',
    desc: 'แป้งพัฟคาราเมลไลซ์กรอบบางสลับชั้นครีมมาสคาร์โปเนอบกลิ่นชาเอิร์ลเกรย์ และบลูเบอร์รีสดคัดพิเศษ',
    price: 245,
    cal: '310 KCAL',
    prep: '10 MIN',
    img: 'assets/blueberry-earl-grey-mille-feuille.png'
  },
  {
    id: 3,
    menuType: 'dessert',
    category: 'viennoiserie',
    tag: 'FRESHLY BAKED',
    en: 'SEA SALT VANILLA BEAM CROISSANT',
    name: 'ครัวซองต์ครีมวานิลลามาดากัสการ์เกลือทะเล',
    desc: 'ครัวซองต์เนยหมักนอร์มังดี 27 ชั้นอบสดใหม่ สอดไส้คัสตาร์ดวานิลลาฝักแท้ ตัดรสด้วยเกลือทะเลเฟลอร์เดอเซล',
    price: 185,
    cal: '340 KCAL',
    prep: '5 MIN',
    img: 'assets/sea-salt-vanilla-croissant.jpg'
  },
  {
    id: 4,
    menuType: 'drink',
    category: 'coffee',
    tag: 'NITRO SERIES',
    en: 'SAPPHIRE CLOUD LATTE',
    name: 'แซฟไฟร์คลาวด์ลาเต้เย็น',
    desc: 'เอสเพรสโซคั่วกลางกลิ่นดอกไม้สีขาว ผสานนมสดเย็นจัดและฟองครีมอัญชันสีน้ำเงินโคบอลต์เนียนนุ่มดุจปุยเมฆ',
    price: 165,
    cal: '160 KCAL',
    prep: '4 MIN',
    img: 'assets/sapphire-cloud-latte.png'
  },
  {
    id: 5,
    menuType: 'dessert',
    category: 'signature',
    tag: 'LIMITED EDITION',
    en: 'GLACIER WHITE CHOCOLATE MOUSSE',
    name: 'มูสไวท์ช็อกโกแลตกลาเซียร์และพีชขาว',
    desc: 'มูสไวท์ช็อกโกแลตเบลเยียมเนื้อเบาดุจหิมะ เคลือบเงากระจกสีน้ำเงินโคบอลต์ สอดไส้ซอสพีชขาวหอมละมุน',
    price: 275,
    cal: '295 KCAL',
    prep: '8 MIN',
    img: 'assets/glacier-white-chocolate-mousse-peach.png'
  },
  {
    id: 6,
    menuType: 'drink',
    category: 'coffee',
    tag: 'SPARKLING BAR',
    en: 'COBALT YUZU TONIC ESPRESSO',
    name: 'โคบอลต์ยูซุโทนิคเอสเพรสโซ',
    desc: 'ช็อตกาแฟซิงเกิลออริจินเอธิโอเปีย ราดบนน้ำส้มยูซุโซดาสีน้ำเงินอัญชัน ซ่าสดชื่นปลุกประสาทสัมผัส',
    price: 175,
    cal: '95 KCAL',
    prep: '4 MIN',
    img: 'assets/cobalt-yuzu-tonic-espresso.png'
  },
  {
    id: 7,
    menuType: 'dessert',
    category: 'tart',
    tag: 'JAPANESE CRAFT',
    en: 'HOKKAIDO DOUBLE FROMAGE CHEESECAKE',
    name: 'ดับเบิลฟรอมาจชีสเค้กฮอกไกโด',
    desc: 'ชีสเค้กสองเลเยอร์ผสานครีมชีสฮอกไกโดอบและมูสมาสคาร์โปเนสด คลุมด้วยเกล็ดสปอนจ์วานิลลานุ่มฟู',
    price: 235,
    cal: '320 KCAL',
    prep: '6 MIN',
    img: 'assets/hokkaido-double-fromage-cheesecake.png'
  },
  {
    id: 8,
    menuType: 'dessert',
    category: 'viennoiserie',
    tag: 'ARTISANAL BAKE',
    en: 'BLUEBERRY CREAM CHEESE DANISH',
    name: 'เดนิชครีมชีสบลูเบอร์รีสด',
    desc: 'แป้งเดนิชกรอบฟูอบเนยแท้ ท็อปด้วยครีมชีสวานิลลาและบลูเบอร์รีเชื่อมโฮมเมดรสกลมกล่อม',
    price: 195,
    cal: '315 KCAL',
    prep: '6 MIN',
    img: 'assets/blueberry-cream-cheese-danish.png'
  },
  {
    id: 9,
    menuType: 'drink',
    category: 'coffee',
    tag: 'MATCHA SERIES',
    en: 'CEREMONIAL MATCHA LATTE',
    name: 'มัทฉะลาเต้คัดพิเศษ',
    desc: 'มัทฉะเกรดพิธีการแท้ต้านเก็บเข้มข้น ผสานนมสดนุ่มละมุน เสิร์ฟเย็นหรือร้อนตามต้องการ',
    price: 145,
    cal: '140 KCAL',
    prep: '4 MIN',
    img: 'assets/ceremonial-matcha-latte.png'
  },
  {
    id: 10,
    menuType: 'drink',
    category: 'coffee',
    tag: 'HOUSE BREW',
    en: 'BEAM BLACK COFFEE',
    name: 'กาแฟดำบีมคาเฟ่',
    desc: 'กาแฟคั่วสดกลิ่นถั่วคั่วและดาร์กช็อกโกแลตชงเข้มกลมกล่อม ให้รสขมอ่อนตัดความหวาน',
    price: 120,
    cal: '10 KCAL',
    prep: '3 MIN',
    img: 'assets/beam-black-coffee.png'
  },
  {
    id: 11,
    menuType: 'drink',
    category: 'coffee',
    tag: 'SUMMER REFRESH',
    en: 'PEACH WHITE TEA SODA',
    name: 'พีชไวท์ทีโซดา',
    desc: 'ไวท์ทีหอมอ่อนเชื่อมกับเนื้อพีชสด มะนาวและโซดา ซ่าอร่อยสดชื่นตลอดวัน',
    price: 155,
    cal: '110 KCAL',
    prep: '4 MIN',
    img: 'assets/peach-white-tea-soda.png'
  },
  {
    id: 12,
    menuType: 'drink',
    category: 'coffee',
    tag: 'COZY CUP',
    en: 'HONEY CINNAMON CHAI',
    name: 'ชาผงอุ่นน้ำผึ้งอบเชย',
    desc: 'ชาสมุนไพรอุ่นเครื่องเทศอบเชย กานพลูและขิง เติมน้ำผึ้งหอมหวานละมุน',
    price: 135,
    cal: '125 KCAL',
    prep: '5 MIN',
    img: 'assets/honey-cinnamon-chai.png'
  },
  {
    id: 13,
    menuType: 'dessert',
    category: 'tart',
    tag: 'NEW SEASON',
    en: 'STRAWBERRY SHORTCAKE',
    name: 'สตรอว์เบอร์รีชอร์ตเค้ก',
    desc: 'ชั้นสปันจ์วานิลลานุ่มสลับวิปครีมสดและสตรอว์เบอร์รีหวานฉ่ำ จากสวนคัดพิเศษ',
    price: 225,
    cal: '290 KCAL',
    prep: '7 MIN',
    img: 'assets/strawberry-shortcake.png'
  },
  {
    id: 14,
    menuType: 'dessert',
    category: 'signature',
    tag: 'BEAM CLASSIC',
    en: 'BLUE CARAMEL CHOUX',
    name: 'ชูครีมคาราเมลสีน้ำเงิน',
    desc: 'ชูพัฟอบฟูกรอบนอกนุ่มใน เติมคัสตาร์ดคาราเมลเค็มเล็กน้อยและวิปครีมอัญชัน',
    price: 165,
    cal: '250 KCAL',
    prep: '5 MIN',
    img: 'assets/blue-caramel-choux.png'
  },
  {
    id: 15,
    menuType: 'dessert',
    category: 'viennoiserie',
    tag: 'HOUSE FAVORITE',
    en: 'ALMOND CHOCOLATE PAIN AU CHOCOLAT',
    name: 'เพอช็อกโกแลตอัลมอนด์',
    desc: 'แป้งเนยอบกรอบสลับช็อกโกแลตเบลเยียมชนิดเข้ม ท็อปอัลมอนด์อบหอมกรอบ',
    price: 205,
    cal: '330 KCAL',
    prep: '6 MIN',
    img: 'assets/almond-chocolate-pain-au-chocolat.png'
  }
];

const defaultMenuItems = menuItems.map((item) => ({ ...item }));
const savedMenuItems = localStorage.getItem('beamCafeMenuItems');
if (savedMenuItems) {
  try {
    const parsedMenuItems = JSON.parse(savedMenuItems);
    if (Array.isArray(parsedMenuItems)) {
      menuItems.splice(0, menuItems.length, ...parsedMenuItems);
      const savedEspresso = menuItems.find((item) => item.id === 6);
      if (savedEspresso) {
        savedEspresso.img = 'assets/cobalt-yuzu-tonic-espresso.png';
      }
      const savedMatcha = menuItems.find((item) => item.id === 9);
      if (savedMatcha) {
        savedMatcha.img = 'assets/ceremonial-matcha-latte.png';
      }
      const savedBlackCoffee = menuItems.find((item) => item.id === 10);
      if (savedBlackCoffee) {
        savedBlackCoffee.img = 'assets/beam-black-coffee.png';
      }
      const savedPeachTea = menuItems.find((item) => item.id === 11);
      if (savedPeachTea) {
        savedPeachTea.img = 'assets/peach-white-tea-soda.png';
      }
      const savedChai = menuItems.find((item) => item.id === 12);
      if (savedChai) {
        savedChai.img = 'assets/honey-cinnamon-chai.png';
      }
      const savedYuzuTart = menuItems.find((item) => item.id === 1);
      if (savedYuzuTart) {
        savedYuzuTart.img = 'assets/sapphire-matcha-yuzu-tart.png';
      }
      const savedDanish = menuItems.find((item) => item.id === 8);
      if (savedDanish) {
        savedDanish.img = 'assets/blueberry-cream-cheese-danish.png';
      }
      const savedMilleFeuille = menuItems.find((item) => item.id === 2);
      if (savedMilleFeuille) {
        savedMilleFeuille.img = 'assets/blueberry-earl-grey-mille-feuille.png';
      }
      const savedCroissant = menuItems.find((item) => item.id === 3);
      if (savedCroissant) {
        savedCroissant.img = 'assets/sea-salt-vanilla-croissant.jpg';
      }
      const savedChoux = menuItems.find((item) => item.id === 14);
      if (savedChoux) {
        savedChoux.img = 'assets/blue-caramel-choux.png';
      }
      const savedShortcake = menuItems.find((item) => item.id === 13);
      if (savedShortcake) {
        savedShortcake.img = 'assets/strawberry-shortcake.png';
      }
      const savedCheesecake = menuItems.find((item) => item.id === 7);
      if (savedCheesecake) {
        savedCheesecake.img = 'assets/hokkaido-double-fromage-cheesecake.png';
      }
      const savedChocolatePastry = menuItems.find((item) => item.id === 15);
      if (savedChocolatePastry) {
        savedChocolatePastry.img = 'assets/almond-chocolate-pain-au-chocolat.png';
      }
      const savedWhiteMousse = menuItems.find((item) => item.id === 5);
      if (savedWhiteMousse) {
        savedWhiteMousse.img = 'assets/glacier-white-chocolate-mousse-peach.png';
      }
      localStorage.setItem('beamCafeMenuItems', JSON.stringify(menuItems));
    }
  } catch (error) {
    console.warn('Unable to load saved menu data:', error);
  }
}

let cart = [
  { id: 1, name: 'ทาร์ตครีมมัทฉะอัญชันและเจลลี่ยูซุ', price: 265, qty: 1, option: 'หวานพอดี 50%', img: menuItems[0].img },
  { id: 4, name: 'แซฟไฟร์คลาวด์ลาเต้เย็น', price: 165, qty: 1, option: 'หวานน้อย 25%', img: menuItems[3].img }
];

let currentFilter = 'all';
let searchQuery = '';
let discountApplied = false;
let activeModalDish = null;
let selectedSweet = 'พอดี 50%';

// ==========================================
// 2. PRELOADER & TEXT SCRAMBLE DECODER
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
  const percentEl = document.getElementById('loader-percent');
  const barEl = document.getElementById('loader-bar');
  const preloader = document.getElementById('preloader');
  let count = 0;

  const timer = setInterval(() => {
    count += Math.floor(Math.random() * 14) + 6;
    if (count >= 100) {
      count = 100;
      clearInterval(timer);
      setTimeout(() => {
        preloader.style.transform = 'translateY(-100%)';
        preloader.style.opacity = '0';
        setTimeout(() => {
          preloader.style.display = 'none';
          triggerTextScramble();
          triggerReveals();
        }, 850);
      }, 220);
    }
    percentEl.textContent = count;
    barEl.style.width = `${count}%`;
  }, 35);

  renderMenu();
  updateCartUI();
  updateFilterCounts();
});

function triggerTextScramble() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#*+';
  document.querySelectorAll('.scramble-text').forEach((el) => {
    const original = el.dataset.text || el.textContent;
    let iteration = 0;
    const interval = setInterval(() => {
      el.textContent = original
        .split('')
        .map((letter, index) => {
          if (letter === ' ') return ' ';
          if (index < iteration) return original[index];
          return chars[Math.floor(Math.random() * chars.length)];
        })
        .join('');

      if (iteration >= original.length) {
        clearInterval(interval);
        el.textContent = original;
      }
      iteration += 1 / 2;
    }, 28);
  });
}

// ==========================================
// 3. INTERACTIVE PARTICLE CONSTELLATION CANVAS
// ==========================================
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
let width, height;
let particles = [];
const pointer = { x: -1000, y: -1000 };

function resizeCanvas() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

window.addEventListener('mousemove', (e) => {
  pointer.x = e.clientX;
  pointer.y = e.clientY;
});

class SapphireParticle {
  constructor() {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.vx = (Math.random() - 0.5) * 0.55;
    this.vy = (Math.random() - 0.5) * 0.55;
    this.radius = Math.random() * 2 + 1;
    this.alpha = Math.random() * 0.45 + 0.15;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;

    if (this.x < 0 || this.x > width) this.vx *= -1;
    if (this.y < 0 || this.y > height) this.vy *= -1;

    // Subtle attraction toward cursor
    const dx = pointer.x - this.x;
    const dy = pointer.y - this.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 170 && dist > 1) {
      this.x += (dx / dist) * 0.45;
      this.y += (dy / dist) * 0.45;
    }
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(29, 78, 216, ${this.alpha})`;
    ctx.fill();
  }
}

function initParticles() {
  const count = Math.min(55, Math.floor((width * height) / 24000));
  particles = Array.from({ length: count }, () => new SapphireParticle());
}
initParticles();

function animateParticles() {
  ctx.clearRect(0, 0, width, height);

  for (let i = 0; i < particles.length; i++) {
    const p1 = particles[i];
    p1.update();
    p1.draw();

    // Connect particle to cursor
    const dxMouse = pointer.x - p1.x;
    const dyMouse = pointer.y - p1.y;
    const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);
    if (distMouse < 180) {
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(pointer.x, pointer.y);
      ctx.strokeStyle = `rgba(29, 78, 216, ${(1 - distMouse / 180) * 0.32})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Connect nearby particles
    for (let j = i + 1; j < particles.length; j++) {
      const p2 = particles[j];
      const dx = p1.x - p2.x;
      const dy = p1.y - p2.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = `rgba(59, 130, 246, ${(1 - dist / 120) * 0.14})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(animateParticles);
}
animateParticles();

// ==========================================
// 4. CUSTOM MAGNETIC CURSOR & SHOCKWAVE RIPPLES
// ==========================================
const cursor = document.getElementById('custom-cursor');
const cursorText = document.getElementById('cursor-text');
let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateCursor() {
  cursorX += (mouseX - cursorX) * 0.22;
  cursorY += (mouseY - cursorY) * 0.22;
  cursor.style.left = `${cursorX}px`;
  cursor.style.top = `${cursorY}px`;
  requestAnimationFrame(animateCursor);
}
animateCursor();

function attachCursorListeners() {
  document.querySelectorAll('[data-cursor]').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      cursorText.textContent = el.dataset.cursor;
      cursor.classList.add('cursor-expanded');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('cursor-expanded');
    });
  });

  // Magnetic buttons
  document.querySelectorAll('.magnetic-btn').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0)';
    });
  });
}

// Double-ring Elastic Shockwave on every click
document.addEventListener('click', (e) => {
  createShockwave(e.clientX, e.clientY, 110, '2px solid rgba(29, 78, 216, 0.55)');
  setTimeout(() => {
    createShockwave(e.clientX, e.clientY, 160, '1px solid rgba(59, 130, 246, 0.35)');
  }, 70);
});

function createShockwave(x, y, size, borderStyle) {
  const wave = document.createElement('div');
  wave.className = 'click-shockwave';
  wave.style.left = `${x}px`;
  wave.style.top = `${y}px`;
  wave.style.width = `${size}px`;
  wave.style.height = `${size}px`;
  wave.style.border = borderStyle;
  document.body.appendChild(wave);
  setTimeout(() => wave.remove(), 800);
}

// ==========================================
// 5. RENDER MENU & 3D HOLOGRAPHIC PARALLAX
// ==========================================
function renderMenu() {
  const grid = document.getElementById('menu-grid');
  const emptyState = document.getElementById('empty-search');
  const countEl = document.getElementById('item-count');

  const filtered = menuItems.filter((item) => {
    const matchCategory = currentFilter === 'all' || item.menuType === currentFilter;
    const q = searchQuery.toLowerCase().trim();
    const matchSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.en.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q);
    return matchCategory && matchSearch;
  });

  countEl.textContent = filtered.length;

  if (filtered.length === 0) {
    grid.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  const cardMarkup = (items) =>
    items
      .map(
      (item, index) => `
    <article class="holo-card group rounded-[1.75rem] bg-white border border-slate-200/80 overflow-hidden flex flex-col justify-between shadow-[0_10px_30px_-15px_rgba(15,23,42,0.08)]"
             style="animation: fadeSlideUp 0.55s cubic-bezier(0.22,1,0.36,1) ${index * 0.05}s both;"
             data-cursor="VIEW">
      <div class="holo-glare"></div>
      <div class="holo-prism-sheen"></div>

      <!-- Image & Floating Badges -->
      <div class="relative aspect-[4/3] overflow-hidden bg-slate-100 cursor-pointer" onclick="openDishModal(${item.id})">
        <img src="${item.img}" alt="${item.name}" class="holo-img w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
        <div class="absolute inset-0 bg-gradient-to-t from-[#0F172A]/45 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>

        <span class="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[9px] font-mono font-bold tracking-[0.18em] text-[#1D4ED8] shadow-sm">
          ${item.tag}
        </span>

        <div class="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-[10px] font-mono text-white/95">
          <span class="px-2 py-0.5 rounded-md bg-black/30 backdrop-blur-sm">⏱ ${item.prep}</span>
          <span class="px-2 py-0.5 rounded-md bg-black/30 backdrop-blur-sm">${item.cal}</span>
        </div>
      </div>

      <!-- Content -->
      <div class="p-5 flex-1 flex flex-col justify-between relative z-10 bg-white">
        <div class="cursor-pointer" onclick="openDishModal(${item.id})">
          <p class="font-mono text-[9px] tracking-[0.2em] uppercase text-[#1D4ED8] font-semibold">${item.en}</p>
          <h3 class="text-base font-bold text-[#0F172A] mt-1 group-hover:text-[#1D4ED8] transition-colors line-clamp-1">${item.name}</h3>
          <p class="text-xs text-slate-500 mt-1.5 line-clamp-2 font-light leading-relaxed">${item.desc}</p>
        </div>

        <div class="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between">
          <div>
            <span class="text-[9px] font-mono text-slate-400 block">PRICE</span>
            <span class="font-display text-lg font-extrabold text-[#0F172A]">฿${item.price}</span>
          </div>

          <button onclick="quickAddToCart(event, ${item.id})"
                  class="w-10 h-10 rounded-full bg-blue-50 text-[#1D4ED8] border border-blue-200/70 flex items-center justify-center hover:bg-[#1D4ED8] hover:text-white hover:scale-110 active:scale-95 transition-all shadow-sm"
                  data-cursor="+ ADD"
                  title="เพิ่มลงกล่องขนม">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.4" d="M12 4v16m8-8H4"/>
            </svg>
          </button>
        </div>
      </div>
    </article>
  `
    )
      .join('');

  if (currentFilter === 'all') {
    const drinks = filtered.filter((item) => item.menuType === 'drink');
    const desserts = filtered.filter((item) => item.menuType === 'dessert');
    grid.className = 'space-y-12';
    grid.innerHTML = `
      ${drinks.length ? `
        <section>
          <div class="flex items-center gap-3 mb-5">
            <h2 class="text-xl md:text-2xl font-bold text-[#0F172A]">เครื่องดื่ม</h2>
            <span class="px-2.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-[10px] font-mono font-bold text-[#1D4ED8]">${drinks.length} รายการ</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-7">${cardMarkup(drinks)}</div>
        </section>
      ` : ''}
      ${desserts.length ? `
        <section>
          <div class="flex items-center gap-3 mb-5">
            <h2 class="text-xl md:text-2xl font-bold text-[#0F172A]">ของหวาน</h2>
            <span class="px-2.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-[10px] font-mono font-bold text-[#1D4ED8]">${desserts.length} รายการ</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-7">${cardMarkup(desserts)}</div>
        </section>
      ` : ''}
    `;
  } else {
    const title = currentFilter === 'drink' ? 'เครื่องดื่ม' : 'ของหวาน';
    grid.className = '';
    grid.innerHTML = `
      <section>
        <div class="flex items-center gap-3 mb-5">
          <h2 class="text-xl md:text-2xl font-bold text-[#0F172A]">${title}</h2>
          <span class="px-2.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-[10px] font-mono font-bold text-[#1D4ED8]">${filtered.length} รายการ</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-7">${cardMarkup(filtered)}</div>
      </section>
    `;
  }

  attachHoloCardTilt();
  attachCursorListeners();
}

// 3D Tilt & Holographic Glare Tracking
function attachHoloCardTilt() {
  document.querySelectorAll('.holo-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -7;
      const rotateY = ((x - centerX) / centerX) * 7;

      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);
      card.style.setProperty('--gx', `${(x / rect.width) * 100}%`);
      card.style.setProperty('--gy', `${(y / rect.height) * 100}%`);
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });
}

// Keyframes injected dynamically for card stagger entrance
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes fadeSlideUp {
    from { opacity: 0; transform: translateY(22px) scale(0.97); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }
`;
document.head.appendChild(styleSheet);

// Filter Buttons
document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach((b) => {
      b.classList.remove('active', 'bg-[#1D4ED8]', 'text-white', 'shadow-[0_6px_16px_rgba(29,78,216,0.28)]');
      b.classList.add('text-slate-600');
    });
    btn.classList.add('active', 'bg-[#1D4ED8]', 'text-white', 'shadow-[0_6px_16px_rgba(29,78,216,0.28)]');
    btn.classList.remove('text-slate-600');

    currentFilter = btn.dataset.filter;
    renderMenu();
  });
});

// Live Search
const searchInput = document.getElementById('search-input');
const mobileSearchInput = document.getElementById('mobile-search-input');
const clearSearchBtn = document.getElementById('clear-search');

function handleSearch(val) {
  searchQuery = val;
  if (searchInput && searchInput.value !== val) searchInput.value = val;
  if (mobileSearchInput && mobileSearchInput.value !== val) mobileSearchInput.value = val;
  clearSearchBtn.classList.toggle('hidden', !val);
  renderMenu();
}

if (searchInput) {
  searchInput.addEventListener('input', (e) => handleSearch(e.target.value));
}
if (mobileSearchInput) {
  mobileSearchInput.addEventListener('input', (e) => handleSearch(e.target.value));
}
if (clearSearchBtn) {
  clearSearchBtn.addEventListener('click', resetSearch);
}

function resetSearch() {
  handleSearch('');
  currentFilter = 'all';
  document.querySelectorAll('.filter-btn').forEach((b, i) => {
    if (i === 0) {
      b.classList.add('active', 'bg-[#1D4ED8]', 'text-white', 'shadow-[0_6px_16px_rgba(29,78,216,0.28)]');
      b.classList.remove('text-slate-600');
    } else {
      b.classList.remove('active', 'bg-[#1D4ED8]', 'text-white', 'shadow-[0_6px_16px_rgba(29,78,216,0.28)]');
      b.classList.add('text-slate-600');
    }
  });
  renderMenu();
}

// ==========================================
// 6. PLASMA COMET FLY-TO-CART & BOX SHAKE
// ==========================================
function quickAddToCart(e, id) {
  e.stopPropagation();
  const item = menuItems.find((m) => m.id === id);
  if (!item) return;

  launchPlasmaComet(e.clientX, e.clientY);
  addItemToCart(item, 'พอดี 50%', false);
}

function launchPlasmaComet(startX, startY) {
  const cartBtn = document.getElementById('open-cart-btn');
  const targetRect = cartBtn.getBoundingClientRect();
  const endX = targetRect.left + targetRect.width / 2;
  const endY = targetRect.top + targetRect.height / 2;

  const comet = document.createElement('div');
  comet.style.cssText = `
    position: fixed;
    left: ${startX}px;
    top: ${startY}px;
    width: 16px;
    height: 16px;
    border-radius: 9999px;
    background: radial-gradient(circle, #FFFFFF 10%, #3B82F6 55%, #1D4ED8 100%);
    box-shadow: 0 0 22px #1D4ED8, 0 0 40px #60A5FA;
    pointer-events: none;
    z-index: 9998;
    transform: translate(-50%, -50%);
  `;
  document.body.appendChild(comet);

  const midX = (startX + endX) / 2 - 60;
  const midY = Math.min(startY, endY) - 90;

  const anim = comet.animate(
    [
      { left: `${startX}px`, top: `${startY}px`, transform: 'translate(-50%, -50%) scale(1.2)', opacity: 1 },
      { left: `${midX}px`, top: `${midY}px`, transform: 'translate(-50%, -50%) scale(1.5)', opacity: 1, offset: 0.5 },
      { left: `${endX}px`, top: `${endY}px`, transform: 'translate(-50%, -50%) scale(0.4)', opacity: 0.2 }
    ],
    {
      duration: 620,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)'
    }
  );

  anim.onfinish = () => {
    comet.remove();
    cartBtn.classList.remove('box-impact');
    void cartBtn.offsetWidth;
    cartBtn.classList.add('box-impact');
    createShockwave(endX, endY, 90, '2px solid rgba(59, 130, 246, 0.8)');
  };
}

// ==========================================
// 7. DISH CUSTOMIZATION MODAL
// ==========================================
const dishModal = document.getElementById('dish-modal');
const dishModalCard = document.getElementById('dish-modal-card');
const addonSilver = document.getElementById('addon-silver');

function openDishModal(id) {
  const item = menuItems.find((m) => m.id === id);
  if (!item) return;

  activeModalDish = item;
  selectedSweet = 'พอดี 50%';
  addonSilver.checked = false;

  document.getElementById('modal-img').src = item.img;
  document.getElementById('modal-tag').textContent = item.tag;
  document.getElementById('modal-cal').textContent = item.cal;
  document.getElementById('modal-en').textContent = item.en;
  document.getElementById('modal-title').textContent = item.name;
  document.getElementById('modal-desc').textContent = item.desc;
  updateModalPrice();

  document.querySelectorAll('.sweet-btn').forEach((btn) => {
    const isDefault = btn.dataset.sweet === 'พอดี 50%';
    btn.classList.toggle('active', isDefault);
    btn.classList.toggle('border-[#1D4ED8]', isDefault);
    btn.classList.toggle('bg-blue-50', isDefault);
    btn.classList.toggle('text-[#1D4ED8]', isDefault);
    btn.classList.toggle('font-semibold', isDefault);
    btn.classList.toggle('border-slate-200', !isDefault);
    btn.classList.toggle('text-slate-600', !isDefault);
  });

  dishModal.classList.remove('hidden');
  dishModal.classList.add('flex');
  requestAnimationFrame(() => {
    dishModal.classList.remove('opacity-0');
    dishModalCard.classList.remove('scale-95');
  });
}

function closeDishModal() {
  dishModal.classList.add('opacity-0');
  dishModalCard.classList.add('scale-95');
  setTimeout(() => {
    dishModal.classList.add('hidden');
    dishModal.classList.remove('flex');
  }, 300);
}

function updateModalPrice() {
  if (!activeModalDish) return;
  const extra = addonSilver.checked ? 45 : 0;
  document.getElementById('modal-price').textContent = `฿${activeModalDish.price + extra}`;
}

addonSilver.addEventListener('change', updateModalPrice);
document.getElementById('close-dish-modal').addEventListener('click', closeDishModal);
dishModal.addEventListener('click', (e) => {
  if (e.target === dishModal) closeDishModal();
});

document.querySelectorAll('.sweet-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    selectedSweet = btn.dataset.sweet;
    document.querySelectorAll('.sweet-btn').forEach((b) => {
      b.classList.remove('active', 'border-[#1D4ED8]', 'bg-blue-50', 'text-[#1D4ED8]', 'font-semibold');
      b.classList.add('border-slate-200', 'text-slate-600');
    });
    btn.classList.add('active', 'border-[#1D4ED8]', 'bg-blue-50', 'text-[#1D4ED8]', 'font-semibold');
    btn.classList.remove('border-slate-200', 'text-slate-600');
  });
});

document.getElementById('modal-add-btn').addEventListener('click', (e) => {
  if (!activeModalDish) return;
  launchPlasmaComet(e.clientX, e.clientY);
  addItemToCart(activeModalDish, selectedSweet, addonSilver.checked);
  closeDishModal();
});

// ==========================================
// 8. PASTRY BOX CART DRAWER & CHECKOUT
// ==========================================
const cartDrawer = document.getElementById('cart-drawer');
const cartBackdrop = document.getElementById('cart-backdrop');
const cartPanel = document.getElementById('cart-panel');

document.getElementById('open-cart-btn').addEventListener('click', openCart);
document.getElementById('close-cart-btn').addEventListener('click', closeCart);
cartBackdrop.addEventListener('click', closeCart);

function openCart() {
  cartDrawer.classList.remove('hidden');
  requestAnimationFrame(() => {
    cartBackdrop.classList.remove('opacity-0');
    cartPanel.classList.remove('translate-x-full');
  });
}

function closeCart() {
  cartBackdrop.classList.add('opacity-0');
  cartPanel.classList.add('translate-x-full');
  setTimeout(() => {
    cartDrawer.classList.add('hidden');
  }, 450);
}

function addItemToCart(item, sweet, hasSilver) {
  const optionLabel = hasSilver ? `หวาน${sweet} + แผ่นเงิน` : `หวาน${sweet}`;
  const finalPrice = item.price + (hasSilver ? 45 : 0);

  const existing = cart.find((c) => c.id === item.id && c.option === optionLabel);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: item.id,
      name: item.name,
      price: finalPrice,
      qty: 1,
      option: optionLabel,
      img: item.img
    });
  }
  updateCartUI();
}

function changeQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  updateCartUI();
}

function updateCartUI() {
  const badge = document.getElementById('cart-badge');
  const container = document.getElementById('cart-items-container');
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  badge.textContent = totalQty;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="py-12 text-center text-slate-400">
        <p class="text-sm font-medium">ยังไม่มีขนมในกล่องของคุณ</p>
        <p class="text-xs mt-1">เลือกเมนูซิกเนเจอร์จากหน้าร้านได้เลยครับ</p>
      </div>
    `;
  } else {
    container.innerHTML = cart
      .map(
        (item, idx) => `
      <div class="flex items-center gap-3.5 p-3 rounded-2xl bg-slate-50/80 border border-slate-100">
        <img src="${item.img}" alt="${item.name}" class="w-16 h-16 rounded-xl object-cover shrink-0" />
        <div class="flex-1 min-w-0">
          <h4 class="text-xs font-bold text-[#0F172A] truncate">${item.name}</h4>
          <p class="text-[11px] text-[#1D4ED8] mt-0.5">${item.option}</p>
          <p class="font-display text-sm font-extrabold text-[#0F172A] mt-1">฿${item.price * item.qty}</p>
        </div>
        <div class="flex items-center gap-2 bg-white border border-slate-200 rounded-full px-2 py-1">
          <button onclick="changeQty(${idx}, -1)" class="w-6 h-6 rounded-full text-slate-600 hover:bg-blue-50 hover:text-[#1D4ED8] font-bold text-xs">−</button>
          <span class="text-xs font-mono font-bold w-4 text-center">${item.qty}</span>
          <button onclick="changeQty(${idx}, 1)" class="w-6 h-6 rounded-full text-slate-600 hover:bg-blue-50 hover:text-[#1D4ED8] font-bold text-xs">+</button>
        </div>
      </div>
    `
      )
      .join('');
  }

  // Totals & Free Shipping Bar (Goal: 650 THB)
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const freeGoal = 650;
  const progress = Math.min(100, Math.round((subtotal / freeGoal) * 100));
  const remaining = Math.max(0, freeGoal - subtotal);

  document.getElementById('shipping-bar').style.width = `${progress}%`;
  document.getElementById('shipping-percent').textContent = `${progress}%`;
  document.getElementById('shipping-msg').textContent =
    remaining === 0 ? '🎉 ปลดล็อกสิทธิ์ส่งฟรีด่วนพิเศษแล้ว!' : `สั่งเพิ่ม ฿${remaining} เพื่อรับสิทธิ์ส่งฟรี`;

  const discount = discountApplied ? Math.round(subtotal * 0.2) : 0;
  const shipping = subtotal === 0 || remaining === 0 ? 0 : 45;
  const total = Math.max(0, subtotal - discount + shipping);

  document.getElementById('cart-subtotal').textContent = `฿${subtotal}`;
  document.getElementById('cart-shipping').textContent = shipping === 0 ? 'ฟรี' : `฿${shipping}`;
  document.getElementById('cart-total').textContent = `฿${total}`;

  const discountRow = document.getElementById('discount-row');
  if (discountApplied && subtotal > 0) {
    discountRow.classList.remove('hidden');
    discountRow.classList.add('flex');
    document.getElementById('cart-discount').textContent = `-฿${discount}`;
  } else {
    discountRow.classList.add('hidden');
    discountRow.classList.remove('flex');
  }
}

// Promo Code
function copyPromoCode() {
  navigator.clipboard?.writeText('BEAM20');
  const pill = document.getElementById('promo-pill');
  const originalHTML = pill.innerHTML;
  pill.innerHTML = '<span>COPIED! ✓</span>';
  pill.classList.add('bg-[#0F172A]');
  setTimeout(() => {
    pill.innerHTML = originalHTML;
    pill.classList.remove('bg-[#0F172A]');
  }, 1600);
}

document.getElementById('apply-promo-btn').addEventListener('click', () => {
  const code = document.getElementById('promo-input').value.trim().toUpperCase();
  if (code === 'BEAM20') {
    discountApplied = true;
    updateCartUI();
  }
});

// Checkout & Cobalt Confetti Celebration
document.getElementById('checkout-btn').addEventListener('click', () => {
  if (cart.length === 0) return;
  closeCart();
  const successModal = document.getElementById('success-modal');
  successModal.classList.remove('hidden');
  successModal.classList.add('flex');
  launchCobaltConfetti();
});

document.getElementById('close-success-btn').addEventListener('click', () => {
  const successModal = document.getElementById('success-modal');
  successModal.classList.add('hidden');
  successModal.classList.remove('flex');
  cart = [];
  discountApplied = false;
  updateCartUI();
});

function launchCobaltConfetti() {
  const colors = ['#1D4ED8', '#3B82F6', '#60A5FA', '#0EA5E9', '#E2E8F0'];
  for (let i = 0; i < 65; i++) {
    const piece = document.createElement('div');
    const size = Math.random() * 8 + 5;
    piece.style.cssText = `
      position: fixed;
      left: 50%;
      top: 45%;
      width: ${size}px;
      height: ${size * 0.6}px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      border-radius: 2px;
      pointer-events: none;
      z-index: 9999;
    `;
    document.body.appendChild(piece);

    const angle = Math.random() * Math.PI * 2;
    const velocity = 140 + Math.random() * 280;
    const tx = Math.cos(angle) * velocity;
    const ty = Math.sin(angle) * velocity - 80;

    const anim = piece.animate(
      [
        { transform: 'translate(-50%, -50%) rotate(0deg)', opacity: 1 },
        { transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty + 220}px)) rotate(${Math.random() * 720}deg)`, opacity: 0 }
      ],
      {
        duration: 1200 + Math.random() * 600,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)'
      }
    );
    anim.onfinish = () => piece.remove();
  }
}

// Scroll Reveal Observer
function triggerReveals() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll('.reveal-up').forEach((el) => observer.observe(el));
}

// ==========================================
// 9. ADMIN SYSTEM
// ==========================================
const ADMIN_PASSWORD = '68202042752';
const adminLoginModal = document.getElementById('admin-login-modal');
const adminDashboardModal = document.getElementById('admin-dashboard-modal');
const adminPasswordInput = document.getElementById('admin-password');
const adminLoginError = document.getElementById('admin-login-error');

function openAdminLogin() {
  if (sessionStorage.getItem('beamCafeAdminAuth') === 'true') {
    openAdminDashboard();
    return;
  }
  adminLoginModal.classList.remove('hidden');
  adminLoginModal.classList.add('flex');
  adminPasswordInput.value = '';
  adminLoginError.classList.add('hidden');
  setTimeout(() => adminPasswordInput.focus(), 50);
}

function closeAdminLogin() {
  adminLoginModal.classList.add('hidden');
  adminLoginModal.classList.remove('flex');
}

function openAdminDashboard() {
  closeAdminLogin();
  adminDashboardModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  resetAdminForm();
  renderAdminMenuList();
  updateAdminStats();
}

function closeAdminDashboard() {
  sessionStorage.removeItem('beamCafeAdminAuth');
  adminDashboardModal.classList.add('hidden');
  document.body.style.overflow = '';
}

document.getElementById('open-admin-btn').addEventListener('click', openAdminLogin);
document.getElementById('close-admin-login').addEventListener('click', closeAdminLogin);
adminLoginModal.addEventListener('click', (event) => {
  if (event.target === adminLoginModal) closeAdminLogin();
});

document.getElementById('admin-login-form').addEventListener('submit', (event) => {
  event.preventDefault();
  if (adminPasswordInput.value === ADMIN_PASSWORD) {
    sessionStorage.setItem('beamCafeAdminAuth', 'true');
    openAdminDashboard();
  } else {
    adminLoginError.classList.remove('hidden');
    adminPasswordInput.select();
  }
});

document.getElementById('close-admin-dashboard').addEventListener('click', closeAdminDashboard);

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function saveMenuData() {
  try {
    localStorage.setItem('beamCafeMenuItems', JSON.stringify(menuItems));
  } catch (error) {
    console.warn('Unable to save menu data:', error);
  }
  renderMenu();
  renderAdminMenuList();
  updateAdminStats();
  updateFilterCounts();
}

function updateFilterCounts() {
  const drinkCount = menuItems.filter((item) => item.menuType === 'drink').length;
  const dessertCount = menuItems.filter((item) => item.menuType === 'dessert').length;
  const allButton = document.querySelector('[data-filter="all"]');
  const drinkButton = document.querySelector('[data-filter="drink"]');
  const dessertButton = document.querySelector('[data-filter="dessert"]');
  if (allButton) allButton.textContent = `ทั้งหมด (${menuItems.length})`;
  if (drinkButton) drinkButton.textContent = `เครื่องดื่ม (${drinkCount})`;
  if (dessertButton) dessertButton.textContent = `ของหวาน (${dessertCount})`;
  document.getElementById('item-count').textContent =
    currentFilter === 'all'
      ? menuItems.length
      : menuItems.filter((item) => item.menuType === currentFilter).length;
}

function updateAdminStats() {
  const drinkCount = menuItems.filter((item) => item.menuType === 'drink').length;
  const dessertCount = menuItems.filter((item) => item.menuType === 'dessert').length;
  const maxPrice = menuItems.reduce((maximum, item) => Math.max(maximum, Number(item.price) || 0), 0);
  document.getElementById('admin-total-count').textContent = menuItems.length;
  document.getElementById('admin-drink-count').textContent = drinkCount;
  document.getElementById('admin-dessert-count').textContent = dessertCount;
  document.getElementById('admin-max-price').textContent = `฿${maxPrice}`;
}

function renderAdminMenuList() {
  const list = document.getElementById('admin-menu-list');
  if (menuItems.length === 0) {
    list.innerHTML = '<div class="py-16 text-center text-xs text-slate-400">ยังไม่มีเมนูในระบบ</div>';
    return;
  }
  list.innerHTML = menuItems
    .map(
      (item) => `
      <div class="flex items-center gap-3 px-5 py-4">
        <img src="${escapeHtml(item.img)}" alt="" class="w-14 h-14 rounded-xl object-cover bg-slate-100 shrink-0" />
        <div class="min-w-0 flex-1">
          <div class="flex items-center gap-2">
            <span class="rounded-full bg-blue-50 px-2 py-1 text-[9px] font-mono font-bold text-[#1D4ED8]">${item.menuType === 'drink' ? 'เครื่องดื่ม' : 'ของหวาน'}</span>
            <span class="text-[10px] font-mono text-slate-400">#${item.id}</span>
          </div>
          <h4 class="mt-1 truncate text-xs font-bold text-[#0F172A]">${escapeHtml(item.name)}</h4>
          <p class="text-[11px] text-slate-400">฿${Number(item.price) || 0}</p>
        </div>
        <div class="flex gap-1.5 shrink-0">
          <button type="button" onclick="editAdminMenuItem(${item.id})" class="rounded-full border border-slate-200 px-3 py-2 text-[11px] font-semibold text-slate-500 hover:border-[#1D4ED8] hover:text-[#1D4ED8]">แก้ไข</button>
          <button type="button" onclick="deleteAdminMenuItem(${item.id})" class="rounded-full border border-red-100 px-3 py-2 text-[11px] font-semibold text-red-400 hover:bg-red-50">ลบ</button>
        </div>
      </div>
    `
    )
    .join('');
}

function resetAdminForm() {
  document.getElementById('admin-menu-form').reset();
  document.getElementById('admin-edit-id').value = '';
  document.getElementById('admin-form-title').textContent = 'เพิ่มเมนูใหม่';
  document.getElementById('admin-item-type').value = 'drink';
}

document.getElementById('admin-reset-form').addEventListener('click', resetAdminForm);

document.getElementById('admin-item-file').addEventListener('change', (event) => {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    document.getElementById('admin-item-img').value = reader.result;
  };
  reader.readAsDataURL(file);
});

document.getElementById('admin-menu-form').addEventListener('submit', (event) => {
  event.preventDefault();

  const editId = Number(document.getElementById('admin-edit-id').value);
  const menuType = document.getElementById('admin-item-type').value;
  const uploadedImage = document.getElementById('admin-item-img').value.trim();
  const itemData = {
    menuType,
    category: menuType === 'drink' ? 'coffee' : 'signature',
    tag: menuType === 'drink' ? 'BEAM DRINK' : 'BEAM DESSERT',
    en: document.getElementById('admin-item-en').value.trim().toUpperCase(),
    name: document.getElementById('admin-item-name').value.trim(),
    desc: document.getElementById('admin-item-desc').value.trim(),
    price: Number(document.getElementById('admin-item-price').value),
    cal: document.getElementById('admin-item-cal').value.trim() || 'NEW MENU',
    prep: '5 MIN',
    img: uploadedImage || (menuType === 'drink'
      ? 'assets/beam-black-coffee.png'
      : 'assets/almond-chocolate-pain-au-chocolat.png')
  };

  if (editId) {
    const index = menuItems.findIndex((item) => item.id === editId);
    if (index !== -1) {
      menuItems[index] = { ...menuItems[index], ...itemData };
    }
  } else {
    const nextId = menuItems.reduce((maximum, item) => Math.max(maximum, Number(item.id) || 0), 0) + 1;
    menuItems.push({ id: nextId, ...itemData });
  }

  saveMenuData();
  resetAdminForm();
});

function editAdminMenuItem(id) {
  const item = menuItems.find((menuItem) => menuItem.id === id);
  if (!item) return;
  document.getElementById('admin-edit-id').value = item.id;
  document.getElementById('admin-form-title').textContent = 'แก้ไขเมนู';
  document.getElementById('admin-item-name').value = item.name;
  document.getElementById('admin-item-en').value = item.en;
  document.getElementById('admin-item-type').value = item.menuType;
  document.getElementById('admin-item-desc').value = item.desc;
  document.getElementById('admin-item-price').value = item.price;
  document.getElementById('admin-item-cal').value = item.cal;
  document.getElementById('admin-item-img').value = item.img;
  document.getElementById('admin-item-name').focus();
}

function deleteAdminMenuItem(id) {
  const item = menuItems.find((menuItem) => menuItem.id === id);
  if (!item || !window.confirm(`ลบเมนู “${item.name}” หรือไม่?`)) return;
  const index = menuItems.findIndex((menuItem) => menuItem.id === id);
  menuItems.splice(index, 1);
  saveMenuData();
  resetAdminForm();
}

document.getElementById('admin-reset-data').addEventListener('click', () => {
  if (!window.confirm('รีเซ็ตเมนูทั้งหมดกลับเป็นค่าเริ่มต้นหรือไม่?')) return;
  localStorage.removeItem('beamCafeMenuItems');
  menuItems.splice(0, menuItems.length, ...defaultMenuItems.map((item) => ({ ...item })));
  saveMenuData();
  resetAdminForm();
});