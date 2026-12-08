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