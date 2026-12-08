// Product data: edit this list to change what the store sells
var P = [
  {id:1,  n:"Ankara tote bag",        c:"Fashion", p:8500,  e:"👜", bg:"#f2c230"},
  {id:2,  n:"Adire scarf",            c:"Fashion", p:6000,  e:"🧣", bg:"#7fb3e6"},
  {id:3,  n:"Leather slides",         c:"Fashion", p:12500, e:"🩴", bg:"#e8a27c"},
  {id:4,  n:"Raw shea butter, 500g",  c:"Beauty",  p:4500,  e:"🧴", bg:"#f3e3b3"},
  {id:5,  n:"Black soap bar",         c:"Beauty",  p:1800,  e:"🧼", bg:"#b9c9b0"},
  {id:6,  n:"Suya spice, 250g",       c:"Food",    p:2500,  e:"🌶️", bg:"#f09a8a"},
  {id:7,  n:"Palm oil, 2 litres",     c:"Food",    p:7200,  e:"🫙", bg:"#f2b36b"},
  {id:8,  n:"Honey, 1 litre",         c:"Food",    p:5800,  e:"🍯", bg:"#f5d76e"},
  {id:9,  n:"20,000mAh power bank",   c:"Tech",    p:15500, e:"🔋", bg:"#9fd8b8"},
  {id:10, n:"Bluetooth speaker",      c:"Tech",    p:19000, e:"🔊", bg:"#a9b4e8"},
  {id:11, n:"Phone stand",            c:"Tech",    p:3200,  e:"📱", bg:"#c8d0cc"},
  {id:12, n:"Ceramic mug set",        c:"Home",    p:9800,  e:"☕", bg:"#e6b8d4"}
];

var cart = {};
var cat = "All";
var $ = function (id) { return document.getElementById(id); };

// Load saved cart
try { cart = JSON.parse(localStorage.getItem("kobo-cart") || "{}") || {}; } catch (e) { cart = {}; }

function money(n) { return "₦" + n.toLocaleString("en-NG"); }

function save() {
  try { localStorage.setItem("kobo-cart", JSON.stringify(cart)); } catch (e) {}
}

// Category buttons
function chips() {
  var cats = ["All"].concat(
    P.map(function (x) { return x.c; })
     .filter(function (v, i, a) { return a.indexOf(v) === i; })
  );
  $("chips").innerHTML = cats.map(function (c) {
    return '<button class="chip" aria-pressed="' + (c === cat) + '" data-c="' + c + '">' + c + '</button>';
  }).join("");
}

// Product grid (with search and category filter)
function grid() {
  var q = $("q").value.toLowerCase();
  var list = P.filter(function (x) {
    return (cat === "All" || x.c === cat) && x.n.toLowerCase().indexOf(q) > -1;
  });
  $("grid").innerHTML = list.length
    ? list.map(function (x) {
        return '<article class="card">' +
          '<div class="pic" style="background:' + x.bg + '" aria-hidden="true">' + x.e + '</div>' +
          '<div class="info"><h3>' + x.n + '</h3><small>' + x.c + '</small>' +
          '<div class="row"><span class="price">' + money(x.p) + '</span>' +
          '<button class="add" data-a="' + x.id + '">Add to cart</button></div></div></article>';
      }).join("")
    : '<p class="empty">No products match. Try another search or category.</p>';
}

// Cart drawer
function draw() {
  var ids = Object.keys(cart).filter(function (k) { return cart[k] > 0; });
  var total = 0, count = 0;

  $("items").innerHTML = ids.length
    ? ids.map(function (k) {
        var x = P.filter(function (p) { return p.id == k; })[0];
        var q = cart[k];
        total += x.p * q;
        count += q;
        return '<div class="line"><span class="t">' + x.e + '</span>' +
          '<div class="n">' + x.n + '<small>' + money(x.p) + '</small></div>' +
          '<div class="qty"><button data-m="' + k + '" aria-label="Remove one">−</button>' +
          '<span>' + q + '</span>' +
          '<button data-a="' + k + '" aria-label="Add one">+</button></div></div>';
      }).join("")
    : '<p class="empty">Your cart is empty. Add something from the store.</p>';

  $("total").textContent = money(total);
  $("count").textContent = count;
  $("pay").disabled = !ids.length;
  save();
}

function add(id) {
  cart[id] = (cart[id] || 0) + 1;
  $("msg").textContent = "";
  draw();
}

function shut() { document.body.classList.remove("open"); }

// Events
document.addEventListener("click", function (e) {
  var b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.a) { add(b.dataset.a); }
  else if (b.dataset.m) { cart[b.dataset.m]--; draw(); }
  else if (b.dataset.c) { cat = b.dataset.c; chips(); grid(); }
});

$("q").addEventListener("input", grid);
$("open").onclick = function () { document.body.classList.add("open"); };
$("close").onclick = shut;
$("veil").onclick = shut;
document.addEventListener("keydown", function (e) { if (e.key === "Escape") shut(); });

$("pay").onclick = function () {
  cart = {};
  draw();
  $("msg").textContent = "Order placed. This is a demo, so no payment was taken.";
};

// Start
chips();
grid();
draw();
/* ===== utils ===== */
// Small shared helpers: DOM lookup, formatting, escaping, storage
const $ = id => document.getElementById(id);
const fmt = n => '₦' + n.toLocaleString('en-NG');
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// localStorage with an in-memory fallback if storage is blocked
const mem = {};
const store = {
    get(k){ try{ const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; }catch(e){ return mem[k] !== undefined ? mem[k] : null; } },
  set(k,v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){ mem[k] = v; } },
  del(k){ try{ localStorage.removeItem(k); }catch(e){ delete mem[k]; } }
};

/* ===== data ===== */
// Menu data and shared app state
const MENU = {
      Specialties: [
    { id: 13, img: 'images/peppered-snails.jpg', n: 'Peppered Snails', d: 'Snails coated in spicy pepper sauce.', p: 6500, t: 'Chef Pick' },
    { id: 14, img: 'images/pepper-soup.jpg', n: 'Pepper Soup', d: 'Pepper soup with assorted meat.', p: 5000, t: 'Hot' },
    { id: 15, img: 'images/jollof-chicken.jpg', n: 'Jollof Rice & Chicken', d: 'Jollof rice with grilled chicken, fried plantain and salad.', p: 4500, t: 'Special' }
  ],
      'Assorted Meat': [
    { 
      id: 30, 
      img: 'images/assorted-1.jpg', 
      n: 'Royal Mixed Grill Platter', 
      d: 'A lavish platter of premium assorted meats, grilled to perfection and tossed in a rich, spicy pepper sauce.', 
      p: 8500, 
      t: 'Chef Special' 
    },
    { 
      id: 31, 
      img: 'images/assorted-2.jpg', 
      n: 'Smoky Peppered Assorted', 
      d: 'Tender, smoky cuts of meat and tripe, generously coated in our signature fiery scotch bonnet blend.', 
      p: 6500, 
      t: 'Hot' 
    },
    { 
      id: 32, 
      img: 'images/assorted-3.jpg', 
      n: 'Island Gizdodo Deluxe', 
      d: 'Sweet fried plantains and savory gizzard mixed with spicy bell peppers and thick, rich tomato sauce.', 
      p: 5500 
    },
    { 
      id: 33, 
      img: 'images/assorted-4.jpg', 
      n: 'Fiery Asun Mix', 
      d: 'Spicy roasted goat meat and assorted offals, heavily spiced with fresh green chilies and onions.', 
      p: 7000, 
      t: 'Spicy' 
    },
    { 
      id: 34, 
      img: 'images/assorted-5.jpg', 
      n: 'Ember Peppered Offals', 
      d: 'A traditional mix of well-seasoned offals and beef, stir-fried with onions and vibrant yellow peppers.', 
      p: 6000 
    },
    { 
      id: 35, 
      img: 'images/assorted-6.jpg', 
      n: 'Akure Special Assorted', 
      d: 'A hearty portion of the finest cuts, slow-cooked in a deeply flavorful, spicy local stew.', 
      p: 7500, 
      t: 'Best Seller' 
    }
  ],
    'Beef': [
    { id: 36, img: 'images/beef-stew-cubes.jpg', n: 'Beef Stew Cubes', d: 'Soft beef cubes in rich tomato pepper stew.', p: 4500, t: 'Chef Pick' },
    { id: 37, img: 'images/beef-potato-stew.jpg', n: 'Beef & Potato Stew', d: 'Beef and potatoes slow-cooked in spicy red sauce.', p: 5000 },
    { id: 38, img: 'images/beef-on-the-bone.jpg', n: 'Beef on the Bone', d: 'Juicy beef on the bone in thick pepper gravy.', p: 5500, t: 'Hot' },
    { id: 39, img: 'images/peppered-beef-curry.jpg', n: 'Peppered Beef Curry', d: 'Beef and cow leg in fiery peppered curry sauce.', p: 6000, t: 'Special' },
    { id: 40, img: 'images/beef-plantain-stew.jpg', n: 'Beef & Plantain Stew', d: 'Dark rich beef stew served with fried plantain.', p: 5000 },
    { id: 41, img: 'images/spicy-beef-curry.jpg', n: 'Spicy Beef Curry', d: 'Tender beef in thick, hot orange curry sauce.', p: 5500 }
  ],

   Chicken: [
    { id: 21, img: 'images/chicken-1.jpg', n: 'Whole Roast Chicken', d: 'Succulent whole chicken roasted with smoky spices and fresh herbs.', p: 12000, t: 'Family Size' },
    { id: 22, img: 'images/chicken-2.jpg', n: 'Spicy Grilled Chicken', d: 'Tender chicken pieces grilled to perfection with a spicy rub.', p: 5500 },
    { id: 23, img: 'images/chicken-3.jpg', n: 'Chicken in Pepper Sauce', d: 'Juicy drumsticks simmered in a rich, spicy pepper sauce.', p: 4800, t: 'Hot' },
    { id: 24, img: 'images/chicken-4.jpg', n: 'Chicken & Mash', d: 'Roasted chicken served over a bed of creamy mashed potatoes.', p: 6000 },
    { id: 25, img: 'images/chicken-5.jpg', n: 'Peppered Drumsticks', d: 'Crispy, golden drumsticks tossed in our signature pepper mix.', p: 5000 },
    { id: 26, img: 'images/chicken-6.jpg', n: 'Smoky Glazed Wings', d: 'Sticky, sweet, and smoky chicken wings, cooked over charcoal.', p: 4500, t: 'Chef Pick' }
  ],
    Fish: [ ],
  Turkey: [],
  Ogufe: [],
  Snail: [],
  Bushmeat: [],
  Ponmo: [],



  Burgers:[
    {id:1,e:'🍔',n:'Ember Classic',d:'Charcoal beef patty, cheddar, pickles, house sauce.',p:4500,t:'Best seller'},
    {id:2,e:'🍔',n:'Double Smoke',d:'Two patties, smoked bacon, caramelised onions.',p:6500},
    {id:3,e:'🍗',n:'Spicy Chicken',d:'Crispy chicken, pepper mayo, slaw.',p:4800,t:'Hot'},
    {id:4,e:'🥬',n:'Garden Grill',d:'Grilled halloumi, avocado, roasted peppers.',p:4200}],
  Pizza:[
    {id:5,e:'🍕',n:'Margherita',d:'Tomato, mozzarella, fresh basil.',p:5500},
    {id:6,e:'🍕',n:'Pepperoni Fire',d:'Spicy pepperoni, chilli oil, mozzarella.',p:7000,t:'Hot'},
    {id:7,e:'🍕',n:'BBQ Chicken',d:'Smoky BBQ sauce, chicken, red onion.',p:7200}],
  Drinks:[
    {id:8,e:'🥤',n:'Chapman',d:'Classic Nigerian fruit cooler, over ice.',p:1800},
    {id:9,e:'🍋',n:'Fresh Lemonade',d:'Squeezed to order, lightly sweet.',p:1500},
    {id:10,e:'🥛',n:'Chocolate Shake',d:'Thick, cold and made with real cocoa.',p:2500}],
  Desserts:[
    {id:11,e:'🍰',n:'Orange Cheesecake',d:'Creamy cheesecake with orange glaze.',p:3000,t:'New'},
    {id:12,e:'🍩',n:'Warm Doughnuts',d:'Six mini doughnuts with chocolate dip.',p:2800}]
};
const ALL = Object.values(MENU).flat(), DELIVERY = 1000;

// App state
let cart = {}, tab = 'Specialties';

/* ===== auth ===== */
// Auth: demo accounts kept in this browser, passwords hashed
const user = () => { const e = store.get('egh_session'); const u = (store.get('egh_users')||{})[e]; return u ? {email:e, name:u.name} : null; };
async function sha(s){ const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('ember:' + s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2,'0')).join(''); }

let mode = 'in';
function setMode(m){
  mode = m;
  document.querySelectorAll('#seg button').forEach(b => b.classList.toggle('on', b.dataset.m === m));
  $('nameWrap').hidden = m === 'in'; $('aName').required = m === 'up';
  $('authGo').textContent = m === 'in' ? 'Log in' : 'Create account';
  $('authTitle').textContent = m === 'in' ? 'Welcome back' : 'Join Ember';
  $('authSub').textContent = m === 'in' ? 'Log in to start your order.' : 'Create an account to see the menu.';
  $('aPass').autocomplete = m === 'in' ? 'current-password' : 'new-password';
  $('authMsg').textContent = '';
}
$('seg').onclick = e => { if(e.target.dataset.m) setMode(e.target.dataset.m); };

$('authForm').onsubmit = async e => {
  e.preventDefault();
  const email = $('aEmail').value.trim().toLowerCase(), h = await sha($('aPass').value), msg = $('authMsg');
  const users = store.get('egh_users') || {};
  msg.className = 'msg err';
  if(mode === 'up'){
    if(users[email]){ msg.textContent = 'An account with this email exists. Log in instead.'; return; }
    users[email] = {name: $('aName').value.trim(), hash: h}; store.set('egh_users', users);
  } else if(!users[email] || users[email].hash !== h){
    msg.textContent = 'Email or password is incorrect.'; return;
  }
  store.set('egh_session', email); e.target.reset(); msg.textContent = '';
  location.hash = 'home'; render();
};
const handleLogout = () => { store.del('egh_session'); cart = {}; renderCart(); openCart(false); location.hash = ''; render(); };
if($('logout')) $('logout').onclick = handleLogout;
if($('logoutMobile')) $('logoutMobile').onclick = handleLogout;

// Gate + router: the site only shows when signed in
const PAGES = ['home','menu','about','contact'];
function render(){
  const u = user();
  $('gate').hidden = !!u; $('site').hidden = !u;
  if(!u) return;
   const firstName = u.name.split(' ')[0];
  if ($('who')) $('who').textContent = 'Hi, ' + firstName;
  if ($('whoMobile')) $('whoMobile').innerHTML = `<span style="font-size: 1.2rem;">👤</span> <span>Hi, <span class="user-name" style="color:var(--or); font-weight:700;">${firstName}</span></span>`;
  const h = location.hash.slice(1), p = PAGES.includes(h) ? h : 'home';
  PAGES.forEach(x => $('p-' + x).classList.toggle('on', x === p));
  document.querySelectorAll('#links a').forEach(a => a.classList.toggle('cur', a.dataset.p === p));
  window.scrollTo(0,0);
}
addEventListener('hashchange', render);

/* ===== menu ===== */
// Menu rendering: item cards, category tabs, blocks/slideshow views
const card = i => `<article class="item">
  <div class="pic" aria-hidden="true" style="position:relative; overflow:hidden;">
    ${i.img ? `<img src="${i.img}" alt="${i.n}" style="width:100%;height:100%;object-fit:cover;display:block;transition:transform 0.3s ease;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">` : i.e}
    ${i.t ? `<b style="position:absolute; top:12px; left:12px; z-index:2;">${i.t}</b>` : ''}
  </div>
  <div class="info"><h3>${i.n}</h3><p>${i.d}</p><span style="color:var(--or);font-weight:700">${fmt(i.p)}</span>
  <button class="btn" data-add="${i.id}">Add to cart</button></div>
</article>`;

function renderMenu(){
  $('grid').innerHTML = (MENU[tab] || []).length
    ? MENU[tab].map(card).join('')
    : '<p class="empty" style="padding:20px;color:var(--mu)">No items in this category yet. Coming soon.</p>';
  document.querySelectorAll('#tabs .tab').forEach(b => b.classList.toggle('on', b.dataset.t === tab));
 /* ===== Food Details Modal Logic ===== */
function openFoodModal(id) {
  const item = ALL.find(x => x.id === id);
  if (!item) return;

  const box = $('foodModalBox');
  
  // Build the modal content
  box.innerHTML = `
    <div class="fm-img-wrap">
      ${item.img ? `<img src="${item.img}" alt="${item.n}">` : item.e}
      <button class="fm-close" onclick="document.getElementById('foodModal').classList.remove('open')">×</button>
    </div>
    <div class="fm-content">
      <div class="fm-header">
        <h2>${item.n}</h2>
        <div class="fm-price">${fmt(item.p)}</div>
      </div>
      ${item.t ? `<div class="fm-tags"><span class="fm-tag">${item.t}</span></div>` : ''}
      <p class="fm-desc">${item.d}</p>
      <button class="btn fm-btn" onclick="addToCartFromModal(${item.id})">Add to cart</button>
    </div>
  `;

  $('foodModal').classList.add('open');
}

// Close modal if clicking outside the box
$('foodModal').onclick = e => {
  if (e.target.id === 'foodModal') {
    $('foodModal').classList.remove('open');
  }
};

// Function to add to cart from inside the modal
function addToCartFromModal(id) {
  add(id);
  const btn = $('foodModalBox').querySelector('.fm-btn');
  btn.textContent = 'Added to cart!';
  btn.style.background = '#28a745'; // Green success color
  setTimeout(() => {
    $('foodModal').classList.remove('open');
    // Reset button for next time
    setTimeout(() => { btn.textContent = 'Add to cart'; btn.style.background = 'var(--or)'; }, 300);
  }, 800);
}
}
$('tabs').onclick = e => { 
  const t = e.target.closest('.tab'); 
  if(t && t.dataset.t){ 
    tab = t.dataset.t; 
    $('searchBar').value = ''; // Clears the search bar
    renderMenu(); 
  } 
};

// Search functionality
$('searchBar').addEventListener('input', e => {
  const query = e.target.value.toLowerCase();
  
  if (query === '') {
    renderMenu(); // If the search is empty, go back to showing the active category
    return;
  }

  // Search through all items in ALL
  const results = ALL.filter(item => 
    item.n.toLowerCase().includes(query) || 
    item.d.toLowerCase().includes(query)
  );

  $('grid').innerHTML = results.length 
    ? results.map(card).join('')
    : '<p class="empty" style="padding:20px;color:var(--mu)">No food found matching your search.</p>';
    
  // Remove active state from tabs since we are searching
  document.querySelectorAll('#tabs .tab').forEach(b => b.classList.remove('on'));
});


document.addEventListener('click', e => { const a = e.target.dataset.add; if(a){ add(+a); e.target.textContent = 'Added'; setTimeout(() => e.target.textContent = 'Add to cart', 700); } });

/* ===== cart ===== */
// Cart: add/remove items, totals, drawer open/close
function add(id){ cart[id] = (cart[id]||0) + 1; renderCart(); const b = $('badge'); b.classList.add('pop'); setTimeout(() => b.classList.remove('pop'), 200); }
function setQty(id,d){ cart[id] = (cart[id]||0) + d; if(cart[id] <= 0) delete cart[id]; renderCart(); }
function totals(){ const sub = Object.entries(cart).reduce((s,[id,q]) => s + ALL.find(i => i.id == id).p * q, 0); return {sub, del: sub ? DELIVERY : 0, tot: sub + (sub ? DELIVERY : 0)}; }

function renderCart(){
  const ids = Object.keys(cart);
 const totalItems = Object.values(cart).reduce((a,b) => a+b, 0);
if ($('badge')) $('badge').textContent = totalItems;
if ($('badgeMobile')) $('badgeMobile').textContent = totalItems;
  $('lines').innerHTML = ids.length ? ids.map(id => {
    const i = ALL.find(x => x.id == id), q = cart[id];
    return `<div class="line">
      <span class="e">${i.img ? `<img src="${i.img}" alt="${i.n}" style="width:100%;height:100%;object-fit:cover;border-radius:8px;">` : i.e}</span>
      <div><b>${i.n}</b><small>${fmt(i.p)} each</small>
        <div class="qty">
          <button data-d="-1" data-id="${id}" aria-label="Decrease">−</button>
          <span>${q}</span>
          <button data-d="1" data-id="${id}" aria-label="Increase">+</button>
        </div>
      </div>
      <div style="text-align:right">
        <b>${fmt(i.p*q)}</b><br>
        <button class="rm" data-rm="${id}">Remove</button>
      </div>
    </div>`;
  }).join('') : '<p class="empty">Your cart is empty.<br>Add something from the menu.</p>';
  const t = totals();
  $('sub').textContent = fmt(t.sub); $('del').textContent = fmt(t.del); $('tot').textContent = fmt(t.tot);
  $('checkout').disabled = !ids.length;
}

$('lines').onclick = e => { const d = e.target.dataset; if(d.d) setQty(+d.id, +d.d); if(d.rm){ delete cart[d.rm]; renderCart(); } };

const openCart = o => { $('drawer').classList.toggle('open', o); $('shade').classList.toggle('open', o); };
if($('openCart')) $('openCart').onclick = () => openCart(true);
if($('openCartMobile')) $('openCartMobile').onclick = () => openCart(true);
if($('closeCart')) $('closeCart').onclick = () => openCart(false);
if($('shade')) $('shade').onclick = () => openCart(false);

/* ===== checkout ===== */
// Checkout modal, order confirmation, contact form, Escape key
$('checkout').onclick = () => {
  const u = user(), t = totals();
  $('box').innerHTML = `<h3>Checkout</h3><p style="margin:0;color:var(--mu)">Total to pay: <b style="color:var(--or)">${fmt(t.tot)}</b></p>
    <form id="orderForm">
      <label>Full name<input required name="name" value="${esc(u.name)}"></label>
      <label>Phone number<input required type="tel" name="phone" autocomplete="tel"></label>
      <label>Delivery address<textarea required rows="2" name="addr"></textarea></label>
      
      <label>Payment method</label>
      <div class="pay-wrapper" style="margin-top: 5px;">
        
        <!-- Laptop View -->
        <select name="pay" id="paySelect" style="width: 100%; padding: 13px; background: #141414; border: 1px solid var(--line); color: var(--tx); border-radius: 10px;">
          <option value="Cash on delivery">Cash on delivery</option>
          <option value="Bank Transfer">Pay via Bank Transfer</option>
        </select>
        
        <!-- Mobile View -->
        <div class="mobile-pay-options">
          <div class="pay-box active" data-value="Cash on delivery">
            <span>💵 Cash on delivery</span>
          </div>
          <div class="pay-box" data-value="Bank Transfer">
            <span>🏦 Pay via Bank Transfer</span>
          </div>
        </div>

        <!-- Bank Transfer Details (Hidden by default) -->
        <div class="bank-details" id="bankDetails">
          <div class="bank-card">
            <p class="bank-title">Transfer to:</p>
            <p class="bank-name">Akure Buka & Island Lounge</p>
            <p class="bank-num">0123456789</p>
            <p class="bank-bank">Opay / Moniepoint / GTBank</p>
          </div>
          <p style="font-size: 0.85rem; color: var(--mu); margin-top: 10px; text-align: center;">
            Please send your payment receipt to WhatsApp: <b>+2349164690041</b>
          </p>
        </div>

      </div>

      <button class="btn" type="submit">Place order</button>
      <button class="btn ghost" type="button" id="cancelOrder">Back to cart</button>
    </form>`;
    
  $('modal').classList.add('open');
  $('cancelOrder').onclick = () => $('modal').classList.remove('open');
  
  $('orderForm').onsubmit = ev => {
    ev.preventDefault();
    const f = new FormData(ev.target), ref = 'EGH-' + Math.floor(1000 + Math.random()*9000);
    
    // Save order logic (Assuming this is already correct from your previous code)
    const orders = store.get('egh_orders') || [];
    const orderItems = Object.keys(cart).map(id => {
      const item = ALL.find(x => x.id == id);
      return { name: item.n, qty: cart[id], price: item.p };
    });
    orders.push({
      ref: ref, name: f.get('name'), phone: f.get('phone'), address: f.get('addr'),
      pay: f.get('pay'), total: t.tot, items: orderItems, date: new Date().toLocaleDateString()
    });
    $('orderForm').onsubmit = async ev => {
    ev.preventDefault();
    const f = new FormData(ev.target);
    
    const orderData = {
        name: f.get('name'),
        phone: f.get('phone'),
        address: f.get('addr'),
        payment: f.get('pay'),
        total: t.tot,
        items: Object.keys(cart).map(id => {
            const item = ALL.find(x => x.id == id);
            return { id: item.id, qty: cart[id], price: item.p };
        })
    };

    // Send to Backend
    try {
        const response = await fetch('http://localhost:5000/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderData)
        });
        const data = await response.json();
        
        if (data.success) {
            $('box').innerHTML = `<div class="done"><div class="big">🔥</div><h3>Order confirmed</h3>
              <p>Thanks, ${esc(orderData.name)}. Your order <b>${data.ref}</b> is being prepared.</p>
              <p style="color:var(--mu)">Total ${fmt(orderData.total)} · ${esc(orderData.payment)}</p><button class="btn" id="doneBtn">Done</button></div>`;
            cart = {}; renderCart(); openCart(false);
            $('doneBtn').onclick = () => $('modal').classList.remove('open');
        }
    } catch (error) {
        alert("Error placing order. Check if backend is running.");
    }
};

    $('box').innerHTML = `<div class="done"><div class="big">🔥</div><h3>Order confirmed</h3>
      <p>Thanks, ${esc(f.get('name'))}. Your order <b>${ref}</b> is being prepared and will reach you in about 40 minutes.</p>
      <p style="color:var(--mu)">Total ${fmt(t.tot)} · ${esc(f.get('pay'))}</p><button class="btn" id="doneBtn">Done</button></div>`;
    cart = {}; renderCart(); openCart(false);
    $('doneBtn').onclick = () => $('modal').classList.remove('open');
  };
};
$('modal').onclick = e => { if(e.target.id === 'modal') $('modal').classList.remove('open'); };
addEventListener('keydown', e => { if(e.key === 'Escape'){ openCart(false); $('modal').classList.remove('open'); } });
$('contactForm').onsubmit = e => { e.preventDefault(); $('cmsg').textContent = 'Message sent. We will reply within a day.'; e.target.reset(); };

/* ===== main ===== */
// App entry point: first render
renderMenu(); renderCart(); render();
/* ===== Forgot password ===== */
$('forgot').onclick = e => {
  e.preventDefault();
  const email = $('aEmail').value.trim().toLowerCase(), msg = $('authMsg');
  const users = store.get('egh_users') || {};
  if(!email){ msg.className = 'msg err'; msg.textContent = 'Enter your email above first.'; return; }
  if(!users[email]){ msg.className = 'msg err'; msg.textContent = 'No account found with this email.'; return; }
  msg.className = 'msg'; msg.textContent = 'A reset link has been sent to ' + email + '.';
};
$('seg').addEventListener('click', e => { if(e.target.dataset.m) $('forgot').hidden = e.target.dataset.m === 'up'; });
/* ===== Switch between log in / register ===== */
document.querySelectorAll('.switch a').forEach(a => a.onclick = e => { e.preventDefault(); setMode(a.dataset.go); });
const baseSetMode = setMode;
setMode = m => {
  baseSetMode(m);
  $('toUp').hidden = m === 'up';
  $('toIn').hidden = m === 'in';
  $('forgot').hidden = m === 'up';
};
/* ===== Photo wall slideshow ===== */
(function(){
  const wall = $('wall'); if(!wall) return;
  let timer;
  function slide(dir){
    const max = wall.scrollWidth - wall.clientWidth;
    if(max <= 0) return;                       // page is hidden, nothing to slide
    const gap = parseFloat(getComputedStyle(wall).columnGap) || 14;
    const page = wall.clientWidth + gap;       // moves one full set of 3 photos
    let next = wall.scrollLeft + dir * page;
    if(next > max + 4) next = 0;               // loop back to the start
    if(next < -4) next = max;                  // loop to the end
    wall.scrollTo({left: next, behavior: 'smooth'});
  }
  function start(){ stop(); timer = setInterval(() => slide(1), 4000); }
  function stop(){ clearInterval(timer); }

  $('wNext').onclick = () => { slide(1); start(); };
  $('wPrev').onclick = () => { slide(-1); start(); };
  wall.addEventListener('pointerdown', stop);
  wall.addEventListener('pointerup', start);
  wall.addEventListener('mouseenter', stop);
  wall.addEventListener('mouseleave', start);
  start();
})();
/* ===== Mobile Menu Toggle ===== */
const menuBtn = $('menuBtn');
const navLinks = $('links');
if(menuBtn && navLinks) {
  menuBtn.onclick = () => {
    menuBtn.classList.toggle('on');
    navLinks.classList.toggle('open');
  };
  
  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.onclick = () => {
      menuBtn.classList.remove('on');
      navLinks.classList.remove('open');
    };
  });
}
/* ===== Profile Dropdown Logic ===== */
const profileBtn = $('profileBtn');
const profileDropdown = $('profileDropdown');

if (profileBtn && profileDropdown) {
  profileBtn.onclick = (e) => {
    e.stopPropagation(); // Prevents closing immediately when clicking the button
    profileDropdown.classList.toggle('open');
  };

  // Close dropdown if clicking anywhere else on the screen
  document.addEventListener('click', (e) => {
    if (!profileDropdown.contains(e.target) && e.target !== profileBtn) {
      profileDropdown.classList.remove('open');
    }
  });
}

/* ===== init ===== */
// App entry point: first render
renderMenu(); 
renderCart(); 
render();
document.addEventListener('click', (e) => {
  const payBox = e.target.closest('.pay-box');
  if (payBox) {
    document.querySelectorAll('.pay-box').forEach(b => b.classList.remove('active'));
    payBox.classList.add('active');
    if($('paySelect')) $('paySelect').value = payBox.dataset.value;
  }
});
/* ===== Payment Method Logic ===== */
document.addEventListener('change', (e) => {
  if (e.target.id === 'paySelect') {
    toggleBankDetails(e.target.value);
  }
});

document.addEventListener('click', (e) => {
  const payBox = e.target.closest('.pay-box');
  if (payBox) {
    // 1. Update visual active state
    document.querySelectorAll('.pay-box').forEach(b => b.classList.remove('active'));
    payBox.classList.add('active');
    
    // 2. Update the hidden select value
    const val = payBox.dataset.value;
    if($('paySelect')) $('paySelect').value = val;
    
    // 3. Show/hide bank details
    toggleBankDetails(val);
  }
});

function toggleBankDetails(paymentMethod) {
  const bankDetails = $('bankDetails');
  if (!bankDetails) return;
  
  if (paymentMethod === 'Bank Transfer') {
    bankDetails.classList.add('show');
  } else {
    bankDetails.classList.remove('show');
  }
}
// Instead of saving to localStorage, you send the order to the database
async function placeOrder(orderData) {
    const response = await fetch('https://your-backend-api.com/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
    });
    const result = await response.json();
    console.log("Order saved in DB:", result);
}