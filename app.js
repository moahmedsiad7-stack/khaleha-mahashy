/* خليها محاشي — cart + order */
(function () {
  'use strict';

  var TILE_SVG = '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path d="M32 13c8.5 6.5 13 13 13 19.5A13 13 0 0 1 19 32.5C19 26 23.5 19.5 32 13z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M32 21v22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M24 33l8 5 8-5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  var WA = '201032904733';
 var FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSeoB2drXwOX3EkErDHZPtHdAZD9InlRH_RuauGex-2c81nRnA/formResponse';
 var ENTRY = {
   name: 'entry.288657698',
   phone: 'entry.188249467',
   area: 'entry.804244072',
   address: 'entry.1372955322',
   time: 'entry.1455028420',
   pay: 'entry.2078696020',
   items: 'entry.1784626248',
   total: 'entry.2138283869',
   notes: 'entry.1712029990',
   units: 'entry.177696847'
 };
  var DELIVERY_FEE = 50;
  var OFFER_DELIVERY = 30;
  var DELIVERY_AREA = 'العاشر من رمضان';

  var dishes = [
    { n: 1, title: 'محشي ورق عنب', price: '105 جنيه', value: 105, group: 'mahshi', ready: true, photo: 'warak.jpg', alt: 'محشي ورق عنب في علبة بلاستيك' },
    { n: 2, title: 'محشي كرنب', price: '95 جنيه', value: 95, group: 'mahshi', ready: true, photo: 'karnab.jpg', alt: 'لفائف محشي كرنب وكوسة في علبتين' },
    { n: 3, title: 'محشي كوسة', price: '95 جنيه', value: 95, group: 'mahshi', ready: true, photo: 'koosa.jpg', alt: 'كوسة محشية في علبة بلاستيك' },
    { n: 4, title: 'حمام', price: '300 جنيه', value: 300, group: 'plates', photo: 'hamam.jpg', alt: 'حمام محمر في ورق فويل' },
    { n: 5, title: 'صينية جلاش جاهزة للتسوية', price: '270 جنيه', value: 270, group: 'plates', ready: true, photo: 'gelaa-ready.svg', alt: 'صينية جلاش مقطعة مربعات في صينية فويل' },
    { n: 30, title: 'صينية جلاش', price: '300 جنيه', value: 300, group: 'plates', photo: 'gelaa-tray.svg', alt: 'صينية جلاش مقطعة مربعات في صينية فويل' },
    { n: 6, title: 'كفتة حاتي', price: '325 جنيه', value: 325, group: 'plates', photo: 'kafta-hati.jpg', alt: 'أصابع كفتة في علبتين' },
    { n: 7, title: 'كفتة روز', price: '300 جنيه', value: 300, group: 'plates', photo: 'kafta-rose.jpg', alt: 'أصابع كفتة وردية مرتبة في علبة' },
    { n: 31, title: 'كفتة روز متصبعة', price: '260 جنيه', value: 260, group: 'plates', photo: 'kafta-rose-ready.svg', alt: 'أصابع كفتة نيئة مرتبة في علب بلاستيك جاهزة للقلي' },
    { n: 8, title: 'فراخ متبلة', price: '250 جنيه', value: 250, group: 'tawook', photo: 'farakh-motabla.jpg', alt: 'قطع فراخ متبلة في كيس بلاستيك' },
    { n: 9, title: 'ممبار بلدي متحمر', price: '300 جنيه', value: 300, group: 'plates', photo: 'mombar.jpg', alt: 'ممبار بلدي متحمر بالبقدونس في ورق فويل' },
    { n: 10, title: 'صينية بطاطس بالفراخ', price: '300 جنيه', value: 300, group: 'plates', photo: 'batates.jpg', alt: 'صينية بطاطس بالفراخ في صينية فويل' },
    { n: 11, title: 'محشي بصل', price: '95 جنيه', value: 95, group: 'mahshi', ready: true, photo: 'basal.jpg', alt: 'بصل محشي في علبة بلاستيك' },
    { n: 12, title: 'كرنب مسلوق', price: '60 جنيه', value: 60, group: 'prep', photo: 'karnab-maslooq.jpg', alt: 'ورق كرنب مسلوق في كيس بلاستيك' },
    { n: 13, title: 'محشي مشكل', price: '95 جنيه', value: 95, group: 'mahshi', photo: 'mashy-mix-ready.svg', alt: 'محشي مشكل بالفلفل والباذنجان في علبة بلاستيك' },
    { n: 14, title: 'محشي بتنجان', price: '95 جنيه', value: 95, group: 'mahshi', ready: true, photo: 'betengan.jpg', alt: 'باذنجان محشي في علبة بلاستيك' },
    { n: 15, title: 'وجبات الخير', price: 'تبدأ من 85 جنيه', value: 85, from: true, group: 'khair', photo: 'khair.jpg', alt: 'صناديق وجبات طعام جاهزة' },
    { n: 16, title: 'محشي فلفل', price: '95 جنيه', value: 95, group: 'mahshi', ready: true, photo: 'pepper.svg', alt: 'فلفل أخضر صغير محشي بالأرز على طبق' },
    { n: 17, title: 'كوسة متقورة', price: '35 جنيه', value: 35, group: 'prep', ready: true, photo: 'koosa-ready.svg', alt: 'كوسة مقورة جاهزة للحشي في صينية' },
    { n: 18, title: 'بتنجان متقور', price: '35 جنيه', value: 35, group: 'prep', ready: true, photo: null, alt: '' },
    { n: 19, title: 'كيس صلصة بيور', price: '40 جنيه', value: 40, group: 'prep', photo: 'salsa.svg', alt: 'كيس صلصة طماطم بيور' },
    { n: 20, title: 'كيس خضرة', price: '20 جنيه', value: 20, group: 'prep', photo: null, alt: '' },
    { n: 21, title: 'كيس بسلة', price: '60 جنيه', value: 60, group: 'prep', photo: null, alt: '' },
    { n: 22, title: 'كيس قلقاس بسلق', price: '50 جنيه', value: 50, group: 'prep', photo: 'qolqas-ready.svg', alt: 'قطع قلقاس مسلوقة في علبتين بلاستيك' },
    { n: 23, title: 'شيش طاووق', price: '270 جنيه', value: 270, group: 'tawook', photo: 'shish.svg', alt: 'أسياخ شيش طاووق متبلة على صينية' },
    { n: 24, title: 'فلفل متقور', price: '35 جنيه', value: 35, group: 'prep', photo: null, alt: '' },
    { n: 25, title: 'بانيه متبل', price: '270 جنيه', value: 270, group: 'tawook', photo: 'baneh.svg', alt: 'بانيه متبل مغطى بالبقسماط في علبة بلاستيك' },
    { n: 32, title: 'شاورما متبلة بدون خضار', price: '290 جنيه', value: 290, group: 'tawook', photo: 'shawarma-ready.svg', alt: 'شاورما متبلة بدون خضار في علبتين بلاستيك' },
    { n: 27, title: 'محشي خس', price: '95 جنيه', value: 95, group: 'mahshi', ready: true, photo: null, alt: '' },
    { n: 28, title: 'صينية مكرونة بشاميل', price: '300 جنيه', value: 300, group: 'plates', photo: 'bechamel-tray.svg', alt: 'صينية مكرونة بشاميل بالجبنة في صينية فويل' },
    { n: 29, title: 'كيس بسلة بالجزر', price: '65 جنيه', value: 65, group: 'prep', photo: null, alt: '' },
    { n: 33, title: 'سمبوسة جبنة نص كيلو', price: '125 جنيه', value: 125, group: 'prep', photo: 'sambousa-ready.svg', alt: 'مثلثات سمبوسة نص كيلو مرتبة في علبة بلاستيك' },
    { n: 34, title: 'سمبوسة لحمة نص كيلو', price: '125 جنيه', value: 125, group: 'prep', photo: 'sambousa-ready.svg', alt: 'مثلثات سمبوسة نص كيلو مرتبة في علبة بلاستيك' },
    { n: 35, title: 'سمبوسة فراخ نص كيلو', price: '125 جنيه', value: 125, group: 'prep', photo: 'sambousa-ready.svg', alt: 'مثلثات سمبوسة نص كيلو مرتبة في علبة بلاستيك' },
    { n: 36, title: 'محشي ورق عنب مستوي', price: '125 جنيه', value: 125, group: 'cooked', photo: 'mahshi-warq-enab-cooked.svg', alt: 'لفائف محشي ورق عنب مستوي على خلفية كريمي' },
    { n: 37, title: 'محشي كرنب مستوي', price: '120 جنيه', value: 120, group: 'cooked', photo: 'mahshi-koronb-cooked.svg', alt: 'لفائف محشي كرنب مستوي في صينية فويل' },
    { n: 38, title: 'محشي مشكل مستوي', price: '120 جنيه', value: 120, group: 'cooked', photo: 'mahshi-mixed-cooked.svg', alt: 'محشي مشكل مستوي بالكوسة والفلفل والباذنجان في صينية فويل' },
    { n: 39, title: 'محشي كوسة مستوي', price: '120 جنيه', value: 120, group: 'cooked', photo: null, alt: '' },
    { n: 40, title: 'محشي بتنجان مستوي', price: '120 جنيه', value: 120, group: 'cooked', photo: null, alt: '' },
    { n: 41, title: 'محشي فلفل مستوي', price: '120 جنيه', value: 120, group: 'cooked', photo: null, alt: '' }
  ];

  var filters = [
    { id: 'all', label: 'كل الأصناف' },
    { id: 'mahshi', label: 'محشي' },
    { id: 'cooked', label: 'محشي مستوي' },
    { id: 'plates', label: 'أطباق وصواني' },
    { id: 'ready', label: 'جاهز للتسوية' },
    { id: 'prep', label: 'توضيب خضار' },
    { id: 'tawook', label: 'الفراخ المتبلة' },
    { id: 'khair', label: 'وجبات الخير' }
  ];

  var byId = {};
  dishes.forEach(function (d) { byId[d.n] = d; });

  /* the 3kg offer: cabbage mahshi only, 285, delivery 30 instead of 50, total 315 */
  var OFFER = {
    n: 26,
    title: 'عرض 3 كيلو محشي كرنب',
    price: '285 جنيه',
    value: 285,
    group: 'mahshi',
    offer: true,
    photo: 'moshakal.jpg',
    alt: 'محشي مشكل بالفلفل والباذنجان في علبة بلاستيك',
    note: '3 كيلو محشي كرنب بـ 285 جنيه، والتوصيل 30 جنيه بدل 50. الإجمالي 315 جنيه.'
  };
  byId[OFFER.n] = OFFER;

  var CART_KEY = 'khaleha.cart.v1';
  var SIZE_KEY = 'khaleha.sizes.v1';
  var INFO_KEY = 'khaleha.info.v1';

  var cart = load(CART_KEY, {});
  var sizes = load(SIZE_KEY, {});
  var cardUI = {};
  var active = 'all';
  var sheetDish = null;
  var sheetQty = 1;

  function load(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }

  var $ = function (id) { return document.getElementById(id); };
  var grid = $('grid');
  var chips = $('chips');
  var countEl = $('count');
  var emptyEl = $('empty');
  var cartBtn = $('cartBtn');
  var cartCount = $('cartCount');

  function money(n) { return n.toLocaleString('en-US') + ' جنيه'; }

  /* ---------- kilo / half kilo ----------
     The mahshi items (fresh and cooked) can be ordered by the kilo or the half
     kilo. The half kilo price is half the kilo price rounded to the nearest 5. */
  function sized(d) {
    return !!(d && (d.group === 'mahshi' || d.group === 'cooked') && !d.offer && !d.from);
  }
  function sizeWord(size) { return size === 'half' ? 'نص كيلو' : 'كيلو'; }
  function halfPrice(v) { return Math.round(v / 2 / 5) * 5; }
  function unitPrice(d, size) {
    return size === 'half' && sized(d) ? halfPrice(d.value) : d.value;
  }
  function currentSize(d) {
    return sized(d) && sizes[d.n] === 'half' ? 'half' : 'kilo';
  }

  /* ---------- catalog ---------- */
  function shown() {
    if (active === 'all') return dishes;
    if (active === 'ready') return dishes.filter(function (d) { return d.ready; });
    return dishes.filter(function (d) { return d.group === active; });
  }

  function renderChips() {
    chips.innerHTML = '';
    filters.forEach(function (f) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (active === f.id ? ' is-on' : '');
      b.textContent = f.label;
      b.setAttribute('aria-pressed', active === f.id ? 'true' : 'false');
      b.addEventListener('click', function () {
        active = f.id;
        renderChips();
        renderGrid();
      });
      chips.appendChild(b);
    });
  }

  function sizeSwitch(d) {
    var wrap = document.createElement('div');
    wrap.className = 'size-switch';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'حجم ' + d.title);
    ['kilo', 'half'].forEach(function (size) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'size-opt' + (currentSize(d) === size ? ' is-on' : '');
      b.setAttribute('data-size', size);
      b.setAttribute('aria-pressed', currentSize(d) === size ? 'true' : 'false');
      b.textContent = sizeWord(size);
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        setSize(d, size);
      });
      wrap.appendChild(b);
    });
    return wrap;
  }

  function setSize(d, size) {
    if (!sized(d)) return;
    sizes[d.n] = size === 'half' ? 'half' : 'kilo';
    save(SIZE_KEY, sizes);
    paintCardSize(d);
  }

  function paintCardSize(d) {
    var ui = cardUI[d.n];
    var price = money(unitPrice(d, currentSize(d)));
    if (ui) {
      ui.pill.textContent = price;
      ui.media.setAttribute('aria-label', d.title + '، ' + price + '. افتح التفاصيل');
      ui.add.setAttribute('aria-label', 'أضف ' + d.title + ' ' + sizeWord(currentSize(d)) + ' للسلة');
      if (ui.sw) {
        Array.prototype.forEach.call(ui.sw.querySelectorAll('.size-opt'), function (b) {
          var on = b.getAttribute('data-size') === currentSize(d);
          b.classList.toggle('is-on', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
      }
    }
    if (sheetDish && sheetDish.n === d.n && !$('dishWrap').hidden) paintSheetSize(d);
  }

  function paintSheetSize(d) {
    var box = $('dishSize');
    if (!box) return;
    box.innerHTML = '';
    if (!sized(d)) { box.hidden = true; return; }
    box.hidden = false;
    ['kilo', 'half'].forEach(function (size) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'size-opt' + (currentSize(d) === size ? ' is-on' : '');
      b.setAttribute('data-size', size);
      b.setAttribute('aria-pressed', currentSize(d) === size ? 'true' : 'false');
      b.textContent = sizeWord(size) + ' · ' + money(unitPrice(d, size));
      b.addEventListener('click', function () { setSize(d, size); });
      box.appendChild(b);
    });
    $('dishPrice').textContent = money(unitPrice(d, currentSize(d)));
  }

  function renderGrid() {
    var list = shown();
    cardUI = {};
    countEl.textContent = list.length === dishes.length
      ? dishes.length + ' صنف'
      : list.length + ' من ' + dishes.length + ' صنف';
    emptyEl.hidden = list.length !== 0;
    grid.innerHTML = '';
    list.forEach(function (d, i) {
      var card = document.createElement('article');
      card.className = 'card';
      card.style.animationDelay = Math.min(i * 22, 220) + 'ms';

      var media = document.createElement('button');
      media.type = 'button';
      media.className = 'card-media';
      media.setAttribute('aria-label', d.title + '، ' + d.price + '. افتح التفاصيل');
      if (d.photo) {
        var img = document.createElement('img');
        img.src = d.photo;
        img.alt = d.alt;
        img.loading = 'lazy';
        img.decoding = 'async';
        img.width = 400;
        img.height = 400;
        media.appendChild(img);
      } else {
        var tile = document.createElement('span');
        tile.className = 'card-tile';
        tile.innerHTML = TILE_SVG;
        media.appendChild(tile);
      }
      if (d.ready) {
        var tag = document.createElement('span');
        tag.className = 'tag';
        tag.textContent = 'جاهز للتسوية';
        media.appendChild(tag);
      }
      media.addEventListener('click', function () { openSheet(d); });

      var body = document.createElement('div');
      body.className = 'card-body';

      var name = document.createElement('h3');
      name.className = 'card-name';
      name.textContent = d.title;

      var foot = document.createElement('div');
      foot.className = 'card-foot';

      var pill = document.createElement('span');
      pill.className = 'pill';
      pill.textContent = sized(d) ? money(unitPrice(d, currentSize(d))) : d.price;

      var add = document.createElement('button');
      add.type = 'button';
      add.className = 'add';
      add.textContent = 'اطلب';
      add.setAttribute('aria-label', 'أضف ' + d.title + (sized(d) ? ' ' + sizeWord(currentSize(d)) : '') + ' للسلة');
      add.addEventListener('click', function () {
        addToCart(d.n, 1, currentSize(d));
        add.textContent = 'اتضاف ✓';
        add.classList.add('is-added');
        window.setTimeout(function () {
          add.textContent = 'اطلب';
          add.classList.remove('is-added');
        }, 1100);
      });

      var sw = sized(d) ? sizeSwitch(d) : null;
      foot.appendChild(pill);
      foot.appendChild(add);
      body.appendChild(name);
      if (sw) body.appendChild(sw);
      body.appendChild(foot);
      card.appendChild(media);
      card.appendChild(body);
      grid.appendChild(card);
      cardUI[d.n] = { pill: pill, media: media, add: add, sw: sw };
      if (sized(d)) paintCardSize(d);
    });
  }

  /* ---------- cart ---------- */
  /* a line is keyed by dish id, plus 'h' when it is the half kilo, so a kilo and
     a half kilo of the same dish stay two separate lines */
  function cartKey(n, size) { return size === 'half' ? n + 'h' : String(n); }

  function parseKey(k) {
    var s = String(k);
    if (/^\d+h$/.test(s)) return { n: parseInt(s, 10), size: 'half' };
    return { n: parseInt(s, 10), size: 'kilo' };
  }

  function cartLines() {
    return Object.keys(cart).map(function (k) {
      var p = parseKey(k), d = byId[p.n];
      if (!d) return null;
      return {
        key: k, dish: d, qty: cart[k], size: p.size,
        unit: unitPrice(d, p.size),
        sizeText: sized(d) ? sizeWord(p.size) : ''
      };
    }).filter(Boolean);
  }

  function cartTotal() {
    var items = 0, fixedCount = 0, fromItems = [], hasOffer = false;
    cartLines().forEach(function (l) {
      if (l.dish.from) { fromItems.push(l.dish.title); return; }
      if (l.dish.offer) hasOffer = true;
      items += l.unit * l.qty;
      fixedCount += l.qty;
    });
    var delivery = itemCount() > 0 ? (hasOffer ? OFFER_DELIVERY : DELIVERY_FEE) : 0;
    return { items: items, delivery: delivery, total: items + delivery, fixedCount: fixedCount, fromItems: fromItems, offer: hasOffer };
  }

  function itemCount() {
    return Object.keys(cart).reduce(function (sum, k) { return sum + cart[k]; }, 0);
  }

  function addToCart(n, qty, size) {
    var d = byId[n];
    var s = sized(d) ? (size === 'half' ? 'half' : 'kilo') : 'kilo';
    var k = cartKey(n, s);
    cart[k] = Math.min(20, (cart[k] || 0) + qty);
    save(CART_KEY, cart);
    paintCart();
    toast(d.title + (sized(d) ? ' ' + sizeWord(s) : '') + ' اتضاف للسلة');
    cartCount.classList.remove('bump');
    void cartCount.offsetWidth;
    cartCount.classList.add('bump');
  }

  function setQty(key, qty) {
    if (qty <= 0) delete cart[key];
    else cart[key] = Math.min(20, qty);
    save(CART_KEY, cart);
    paintCart();
  }

  function paintCart() {
    var n = itemCount();
    cartCount.textContent = n;
    cartCount.hidden = n === 0;
    cartBtn.setAttribute('aria-label', n === 0 ? 'سلة الطلب، فاضية' : 'سلة الطلب، ' + n + ' أصناف');

    var lines = $('lines');
    lines.innerHTML = '';
    var list = cartLines();
    $('cartEmpty').hidden = list.length > 0;
    $('totals').hidden = list.length === 0;
    $('toCheckout').disabled = list.length === 0;

    list.forEach(function (l) {
      var li = document.createElement('li');
      li.className = 'line';

      var img;
      if (l.dish.photo) {
        img = document.createElement('img');
        img.className = 'line-img';
        img.src = l.dish.photo;
        img.alt = '';
        img.width = 54;
        img.height = 54;
      } else {
        img = document.createElement('span');
        img.className = 'line-tile';
        img.innerHTML = TILE_SVG;
      }

      var main = document.createElement('div');
      main.className = 'line-main';
      var lineLabel = l.dish.title + (l.sizeText ? ' ' + l.sizeText : '');
      var nm = document.createElement('div');
      nm.className = 'line-name';
      nm.textContent = l.sizeText ? l.dish.title + ' — ' + l.sizeText : l.dish.title;
      var unit = document.createElement('div');
      unit.className = 'line-unit';
      unit.textContent = l.dish.from ? 'تبدأ من 85 جنيه' : money(l.unit);
      main.appendChild(nm);
      main.appendChild(unit);

      var side = document.createElement('div');
      side.className = 'line-side';
      var topRow = document.createElement('div');
      topRow.className = 'line-top';

      var q = document.createElement('div');
      q.className = 'line-qty';
      q.setAttribute('role', 'group');
      q.setAttribute('aria-label', 'كمية ' + lineLabel);
      var minus = document.createElement('button');
      minus.type = 'button';
      minus.textContent = '−';
      minus.setAttribute('aria-label', 'قلل كمية ' + lineLabel);
      var val = document.createElement('span');
      val.textContent = l.qty;
      val.setAttribute('aria-live', 'polite');
      var plus = document.createElement('button');
      plus.type = 'button';
      plus.textContent = '+';
      plus.setAttribute('aria-label', 'زود كمية ' + lineLabel);
      plus.disabled = l.qty >= 20;
      minus.addEventListener('click', function () { setQty(l.key, l.qty - 1); });
      plus.addEventListener('click', function () { setQty(l.key, l.qty + 1); });
      q.appendChild(minus);
      q.appendChild(val);
      q.appendChild(plus);

      var tot = document.createElement('div');
      tot.className = 'line-total';
      tot.textContent = l.dish.from ? 'السعر على واتساب' : money(l.unit * l.qty);

      var rm = document.createElement('button');
      rm.type = 'button';
      rm.className = 'line-remove';
      rm.textContent = 'شيل';
      rm.setAttribute('aria-label', 'شيل ' + lineLabel + ' من السلة');
      rm.addEventListener('click', function () { setQty(l.key, 0); });

      topRow.appendChild(tot);
      topRow.appendChild(rm);
      side.appendChild(topRow);
      side.appendChild(q);

      li.appendChild(img);
      li.appendChild(main);
      li.appendChild(side);
      lines.appendChild(li);
    });

    var t = cartTotal();
    $('itemsValue').textContent = money(t.items);
    $('deliveryValue').textContent = money(t.delivery);
    $('totalValue').textContent = money(t.total);
    var note = $('totalNote');
    if (t.fromItems.length) {
      note.hidden = false;
      note.textContent = 'الإجمالي محسوب على الأصناف بسعر ثابت. ' + t.fromItems.join('، ') + ' سعرها بيتحدد على واتساب.';
    } else {
      note.hidden = true;
    }
    var offerNote = $('offerNote');
    if (offerNote) offerNote.hidden = !t.offer;
  }

  /* ---------- dish sheet ---------- */
  function openSheet(d) {
    sheetDish = d;
    sheetQty = 1;
    if (d.photo) {
      $('dishPhoto').src = d.photo;
      $('dishPhoto').alt = d.alt;
      $('dishPhoto').hidden = false;
      $('dishTile').hidden = true;
    } else {
      $('dishPhoto').removeAttribute('src');
      $('dishPhoto').alt = '';
      $('dishPhoto').hidden = true;
      $('dishTile').hidden = false;
    }
    $('dishName').textContent = d.title;
    $('dishPrice').textContent = sized(d) ? money(unitPrice(d, currentSize(d))) : d.price;
    paintSheetSize(d);
    $('dishNote').textContent = d.note
      ? d.note
      : (d.from
        ? 'تبدأ من 85 جنيه، والتفاصيل تتفق عليها على واتساب.'
        : (d.ready ? 'جاهز للتسوية. اختار الكمية وزودها على سلة الطلب.' : 'اختار الكمية وزودها على سلة الطلب.'));
    $('qVal').textContent = '1';
    $('qMinus').disabled = true;
    $('qPlus').disabled = false;
    $('dishWrap').hidden = false;
    lockScroll(true);
    $('dishWrap').querySelector('.sheet-x').focus();
  }

  function closeSheet() {
    $('dishWrap').hidden = true;
    lockScroll(false);
  }

  $('qMinus').addEventListener('click', function () {
    sheetQty = Math.max(1, sheetQty - 1);
    $('qVal').textContent = sheetQty;
    $('qMinus').disabled = sheetQty === 1;
    $('qPlus').disabled = sheetQty >= 20;
  });
  $('qPlus').addEventListener('click', function () {
    sheetQty = Math.min(20, sheetQty + 1);
    $('qVal').textContent = sheetQty;
    $('qMinus').disabled = sheetQty === 1;
    $('qPlus').disabled = sheetQty >= 20;
  });
  $('dishAdd').addEventListener('click', function () {
    if (!sheetDish) return;
    addToCart(sheetDish.n, sheetQty, currentSize(sheetDish));
    closeSheet();
  });

  /* ---------- cart panel ---------- */
  function openCart() {
    showStep('cart');
    $('cartWrap').hidden = false;
    lockScroll(true);
  }
  function closeCart() {
    $('cartWrap').hidden = true;
    lockScroll(false);
  }
  function showStep(step) {
    $('stepCart').hidden = step !== 'cart';
    $('stepForm').hidden = step !== 'form';
    $('cartTitle').textContent = step === 'cart' ? 'سلة الطلب' : 'بيانات التوصيل';
    if (step === 'form') {
      prefill();
      updatePreview();
      window.setTimeout(function () { $('fName').focus(); }, 60);
    }
    document.querySelector('.cart-body').scrollTop = 0;
  }

  cartBtn.addEventListener('click', openCart);
  $('heroOrder').addEventListener('click', function () {
    if (itemCount() === 0) {
      document.querySelector('.catalog').scrollIntoView({ behavior: 'smooth', block: 'start' });
      toast('اختار صنف الأول، والسلة هتتجمع لوحدها');
      return;
    }
    openCart();
  });
  $('toCheckout').addEventListener('click', function () { showStep('form'); });
  $('backToCart').addEventListener('click', function () { showStep('cart'); });

  document.addEventListener('click', function (e) {
    var close = e.target.closest('[data-close]');
    if (!close) return;
    if (close.getAttribute('data-close') === 'dish') closeSheet();
    else closeCart();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!$('dishWrap').hidden) closeSheet();
    else if (!$('cartWrap').hidden) closeCart();
  });

  var scrollY = 0;
  function lockScroll(on) {
    if (on) {
      if (document.body.classList.contains('is-locked')) return;
      scrollY = window.scrollY;
      document.body.style.top = -scrollY + 'px';
      document.body.classList.add('is-locked');
    } else {
      if (!$('dishWrap').hidden || !$('cartWrap').hidden) return;
      document.body.classList.remove('is-locked');
      document.body.style.top = '';
      window.scrollTo(0, scrollY);
    }
  }

  /* ---------- checkout ---------- */
  var FIELDS = ['fName', 'fPhone', 'fArea', 'fAddress', 'fTime', 'fNotes'];

  function prefill() {
    var info = load(INFO_KEY, {});
    FIELDS.forEach(function (id) {
      var key = id.slice(1).toLowerCase();
      if (info[key] && !$(id).value) $(id).value = info[key];
    });
    if (!$('fArea').value.trim()) $('fArea').value = DELIVERY_AREA;
  }

  function readForm() {
    var out = {};
    FIELDS.forEach(function (id) { out[id.slice(1).toLowerCase()] = $(id).value.trim(); });
    var pay = document.querySelector('input[name="pay"]:checked');
    out.pay = pay ? pay.value : 'كاش عند الاستلام';
    return out;
  }

  function valid(v) {
    var phone = v.phone.replace(/[^\d+]/g, '');
    var okPhone = phone.replace(/\D/g, '').length >= 9;
    return {
      fName: v.name.length >= 2,
      fPhone: okPhone,
      fArea: v.area.length >= 2,
      fAddress: v.address.length >= 4,
      fTime: v.time.length >= 2
    };
  }

  function buildMessage() {
    var v = readForm();
    var t = cartTotal();
    var out = [];
    out.push('أهلاً، عايز أطلب من خليها محاشي:');
    out.push('');
    cartLines().forEach(function (l) {
      if (l.dish.from) {
        out.push('• ' + l.dish.title + ' × ' + l.qty + ' — تبدأ من 85 جنيه (السعر يتحدد على واتساب)');
      } else if (l.sizeText) {
        out.push('• ' + l.dish.title + ' ' + l.sizeText + ' ×' + l.qty + ' = ' + (l.unit * l.qty) + ' جنيه');
      } else {
        out.push('• ' + l.dish.title + ' × ' + l.qty + ' = ' + (l.unit * l.qty) + ' جنيه');
      }
    });
    out.push('');
    out.push('الأصناف: ' + t.items + ' جنيه');
    out.push('التوصيل (' + DELIVERY_AREA + ')' + (t.offer ? ' — عرض 3 كيلو كرنب' : '') + ': ' + t.delivery + ' جنيه');
    out.push('الإجمالي: ' + t.total + ' جنيه' + (t.fromItems.length ? ' (غير شامل ' + t.fromItems.join('، ') + ')' : ''));
    out.push('');
    out.push('الاسم: ' + (v.name || '—'));
    out.push('الموبايل: ' + (v.phone || '—'));
    out.push('المنطقة: ' + (v.area || '—'));
    out.push('العنوان: ' + (v.address || '—'));
    out.push('وقت التوصيل المفضل: ' + (v.time || '—'));
    out.push('الدفع: ' + (v.pay || 'كاش عند الاستلام'));
    if (v.notes) out.push('ملاحظات: ' + v.notes);
    return out.join('\n');
  }

  function waUrl(text) {
    return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text);
  }

  function updatePreview() {
    var box = $('previewText');
    if (!box) return;
    box.textContent = itemCount() ? buildMessage() : 'السلة فاضية.';
  }

  FIELDS.forEach(function (id) {
    var el = $(id);
    el.addEventListener('input', function () {
      el.closest('.field').classList.remove('is-bad');
      $('formError').hidden = true;
      updatePreview();
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll('input[name="pay"]'), function (r) {
    r.addEventListener('change', updatePreview);
  });

  $('stepForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var v = readForm();
    var ok = valid(v);
    var bad = false;
    Object.keys(ok).forEach(function (id) {
      var field = $(id).closest('.field');
      if (!ok[id]) { field.classList.add('is-bad'); bad = true; }
      else field.classList.remove('is-bad');
    });
    if (itemCount() === 0) { showStep('cart'); return; }
    if (bad) {
      $('formError').hidden = false;
      var first = $('stepForm').querySelector('.field.is-bad input');
      if (first) first.focus();
      return;
    }
    $('formError').hidden = true;
    save(INFO_KEY, v);
    logOrder(v);
    var text = buildMessage();
    var url = waUrl(text);
    var win = window.open(url, '_blank', 'noopener');
    var fallback = $('waFallback');
    if (!win) {
      if (fallback) { fallback.href = url; fallback.hidden = false; fallback.focus(); }
      toast('افتح واتساب من اللينك تحت');
      return;
    }
    if (fallback) fallback.hidden = true;
    toast('جهزنا رسالتك في واتساب، ابعتها من هناك');
    cart = {};
    save(CART_KEY, cart);
    paintCart();
    closeCart();
  });

  function logOrder(v) {
    var t = cartTotal();
    var lines = cartLines();
    var itemsText = lines.map(function (l) {
      return l.dish.title + (l.sizeText ? ' ' + l.sizeText : '') + ' ×' + l.qty;
    }).join(' | ');
    var units = [];
    lines.forEach(function (l) {
      var label = l.dish.title + (l.sizeText ? ' ' + l.sizeText : '');
      for (var i = 0; i < l.qty; i++) units.push(label);
    });
    var payload = {
      name: v.name, phone: v.phone, area: v.area, address: v.address,
      time: v.time, pay: v.pay, items: itemsText, total: t.total,
      notes: v.notes || '', units: units.join('، ')
    };
    if (window.OrderLog && window.OrderLog.submit) {
      window.OrderLog.submit(payload);
      return;
    }
    if (!FORM_URL) return;
    var body = new URLSearchParams();
    body.set(ENTRY.name, v.name);
    body.set(ENTRY.phone, v.phone);
    body.set(ENTRY.area, v.area);
    body.set(ENTRY.address, v.address);
    body.set(ENTRY.time, v.time);
    body.set(ENTRY.pay, v.pay);
    body.set(ENTRY.items, itemsText);
    body.set(ENTRY.total, String(t.total));
    body.set(ENTRY.notes, v.notes || '');
    body.set(ENTRY.units, units.join('، '));
    try {
      fetch(FORM_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' }, body: body.toString(), keepalive: true });
    } catch (e) {}
  }

  /* ---------- toast ---------- */
  var toastTimer = null;
  function toast(msg) {
    var el = $('toast');
    el.textContent = msg;
    el.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.hidden = true; }, 2400);
  }

  /* ---------- init ---------- */
  var offerBtn = document.getElementById('offerAdd');
  if (offerBtn) {
    offerBtn.addEventListener('click', function () { addToCart(OFFER.n, 1); });
  }

  var introEl = document.getElementById('heroIntro');
  if (introEl) {
    introEl.textContent = dishes.length + ' صنف من المحشي والأطباق والصواني. الطلب والاستفسار على واتساب.';
  }
  renderChips();
  renderGrid();
  paintCart();

  window.addEventListener('scroll', function () {
    document.getElementById('siteHead').classList.toggle('is-stuck', window.scrollY > 6);
  }, { passive: true });
})();
