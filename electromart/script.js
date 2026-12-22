const products = [
  {id:1,name:"1KΩ Resistor Pack",category:"Resistors",price:99,image:"https://images.unsplash.com/photo-1518770660439-4636190af475?w=500"},
  {id:2,name:"10KΩ Resistor Pack",category:"Resistors",price:119,image:"https://images.unsplash.com/photo-1518770660439-4636190af475?w=500"},
  {id:3,name:"Ceramic Capacitor Kit",category:"Capacitors",price:149,image:"https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500"},
  {id:4,name:"Electrolytic Capacitor Kit",category:"Capacitors",price:199,image:"https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500"},
  {id:5,name:"NE555 Timer IC",category:"IC Chips",price:45,image:"https://images.unsplash.com/photo-1518770660439-4636190af475?w=500"},
  {id:6,name:"LM358 Op-Amp IC",category:"IC Chips",price:35,image:"https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500"},
  {id:7,name:"ATmega328P IC",category:"Microcontrollers",price:299,image:"https://images.unsplash.com/photo-1518770660439-4636190af475?w=500"},
  {id:8,name:"Arduino UNO R3",category:"Arduino Boards",price:499,image:"https://images.unsplash.com/photo-1553406830-ef2513450d76?w=500"},
  {id:9,name:"ESP32 Development Board",category:"Microcontrollers",price:399,image:"https://images.unsplash.com/photo-1553406830-ef2513450d76?w=500"},
  {id:10,name:"BC547 Transistor Pack",category:"Transistors",price:99,image:"https://images.unsplash.com/photo-1518770660439-4636190af475?w=500"},
  {id:11,name:"2N2222 Transistor Pack",category:"Transistors",price:89,image:"https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500"},
  {id:12,name:"1N4007 Diode Pack",category:"Diodes",price:59,image:"https://images.unsplash.com/photo-1518770660439-4636190af475?w=500"},
  {id:13,name:"LED Assortment Kit",category:"Diodes",price:129,image:"https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=500"},
  {id:14,name:"Ultrasonic Sensor HC-SR04",category:"Sensors",price:149,image:"https://images.unsplash.com/photo-1553406830-ef2513450d76?w=500"},
  {id:15,name:"IR Sensor Module",category:"Sensors",price:89,image:"https://images.unsplash.com/photo-1518770660439-4636190af475?w=500"},
  {id:16,name:"DHT11 Temperature Sensor",category:"Sensors",price:129,image:"https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500"},
  {id:17,name:"400 Point Breadboard",category:"Breadboards",price:99,image:"https://images.unsplash.com/photo-1553406830-ef2513450d76?w=500"},
  {id:18,name:"830 Point Breadboard",category:"Breadboards",price:179,image:"https://images.unsplash.com/photo-1518770660439-4636190af475?w=500"},
  {id:19,name:"Jumper Wire Set",category:"Other Components",price:99,image:"https://images.unsplash.com/photo-1553406830-ef2513450d76?w=500"},
  {id:20,name:"Potentiometer 10K",category:"Other Components",price:35,image:"https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500"},
  {id:21,name:"LDR Sensor Pack",category:"Sensors",price:49,image:"https://images.unsplash.com/photo-1518770660439-4636190af475?w=500"},
  {id:22,name:"Relay Module 5V",category:"Other Components",price:119,image:"https://images.unsplash.com/photo-1553406830-ef2513450d76?w=500"},
  {id:23,name:"Voltage Regulator 7805",category:"IC Chips",price:29,image:"https://images.unsplash.com/photo-1518770660439-4636190af475?w=500"},
  {id:24,name:"Motor Driver L298N",category:"IC Chips",price:199,image:"https://images.unsplash.com/photo-1553406830-ef2513450d76?w=500"}
];

let currentUser = JSON.parse(localStorage.getItem("shopzoneUser") || "null");
let cart = JSON.parse(localStorage.getItem("shopzoneCart") || "[]");

function users() {
  return JSON.parse(localStorage.getItem("shopzoneUsers") || "[]");
}

function orders() {
  return JSON.parse(localStorage.getItem("shopzoneOrders") || "[]");
}

function money(n) {
  return "₹" + n.toLocaleString("en-IN");
}

function safe(value) {
  return String(value).replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[c]);
}

function notify(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.style.display = "block";
  setTimeout(() => toast.style.display = "none", 2500);
}

// AUTHENTICATION

function toggleAuth(type) {
  document.getElementById("loginBox").hidden = type !== "login";
  document.getElementById("registerBox").hidden = type !== "register";
}

function startShop() {
  document.getElementById("authScreen").hidden = true;
  document.getElementById("shopApp").hidden = false;

  document.getElementById("welcomeUser").textContent =
    "Hello, " + currentUser.name;

  showPage("home");
}

function logout() {
  currentUser = null;
  localStorage.removeItem("shopzoneUser");
  document.getElementById("shopApp").hidden = true;
  document.getElementById("authScreen").hidden = false;
  toggleAuth("login");
}

document.getElementById("registerForm").addEventListener("submit", e => {
  e.preventDefault();

  const name = document.getElementById("registerName").value.trim();
  const email = document.getElementById("registerEmail").value.trim().toLowerCase();
  const password = document.getElementById("registerPassword").value;

  const allUsers = users();

  if (allUsers.some(u => u.email === email)) {
    alert("Email already registered. Please login.");
    return;
  }

  // Demo only. Production websites must use server-side
  // authentication and securely hashed passwords.
  allUsers.push({name,email,password});

  localStorage.setItem("shopzoneUsers", JSON.stringify(allUsers));

  currentUser = {name,email};
  localStorage.setItem("shopzoneUser", JSON.stringify(currentUser));

  e.target.reset();
  startShop();
  notify("Account created successfully!");
});

document.getElementById("loginForm").addEventListener("submit", e => {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value;

  const user = users().find(u =>
    u.email === email && u.password === password
  );

  if (!user) {
    alert("Invalid email or password.");
    return;
  }

  currentUser = {name:user.name,email:user.email};
  localStorage.setItem("shopzoneUser", JSON.stringify(currentUser));

  e.target.reset();
  startShop();
  notify("Login successful!");
});

// PAGE NAVIGATION

function showPage(page) {
  if (!currentUser) {
    logout();
    return;
  }

  document.querySelectorAll(".page").forEach(p => p.hidden = true);
  document.getElementById(page).hidden = false;

  if (page === "products") renderProducts();
  if (page === "cart") renderCart();
  if (page === "account") renderAccount();
  if (page === "checkout") prepareCheckout();

  window.scrollTo({top:0,behavior:"smooth"});
}

// PRODUCTS

function card(p) {
  return `
    <div class="product-card">
      <img src="${p.image}" alt="${safe(p.name)}" loading="lazy">
      <div class="product-info">
        <h3>${safe(p.name)}</h3>
        <p>${safe(p.category)}</p>
        <div class="price">${money(p.price)}</div>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    </div>`;
}

function renderProducts() {
  const search = document.getElementById("searchInput").value.toLowerCase();
  const category = document.getElementById("categoryFilter").value;
  const sort = document.getElementById("sortFilter").value;

  let list = products.filter(p =>
    (p.name.toLowerCase().includes(search) ||
     p.category.toLowerCase().includes(search)) &&
    (category === "All" || p.category === category)
  );

  if (sort === "low") list.sort((a,b) => a.price-b.price);
  if (sort === "high") list.sort((a,b) => b.price-a.price);

  document.getElementById("productList").innerHTML =
    list.length ? list.map(card).join("") : "<p>No components found.</p>";
}

function filterCategory(category) {
  document.getElementById("categoryFilter").value = category;
  document.getElementById("searchInput").value = "";
  showPage("products");
}

// SHOPPING CART

function saveCart() {
  localStorage.setItem("shopzoneCart",JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  document.getElementById("cartCount").textContent =
    cart.reduce((sum,p) => sum+p.quantity,0);
}

function addToCart(id) {
  const item = cart.find(p => p.id === id);

  if (item) item.quantity++;
  else cart.push({id,quantity:1});

  saveCart();
  notify("Component added to cart!");
}

function changeQuantity(id,amount) {
  const item = cart.find(p => p.id === id);
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(p => p.id !== id);
  }

  saveCart();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(p => p.id !== id);
  saveCart();
  renderCart();
}

function total() {
  return cart.reduce((sum,item) => {
    const p = products.find(x => x.id === item.id);
    return sum + p.price*item.quantity;
  },0);
}

function renderCart() {
  const container = document.getElementById("cartItems");

  if (!cart.length) {
    container.innerHTML = "<p>Your cart is empty.</p>";
  } else {
    container.innerHTML = cart.map(item => {
      const p = products.find(x => x.id === item.id);

      return `
        <div class="cart-item">
          <img src="${p.image}" alt="${safe(p.name)}">
          <div>
            <h3>${safe(p.name)}</h3>
            <p>${money(p.price)}</p>
          </div>
          <div>
            <button onclick="changeQuantity(${p.id},-1)">−</button>
            ${item.quantity}
            <button onclick="changeQuantity(${p.id},1)">+</button>
          </div>
          <button onclick="removeFromCart(${p.id})">Remove</button>
        </div>`;
    }).join("");
  }

  document.getElementById("subtotal").textContent = money(total());
  document.getElementById("cartTotal").textContent = money(total());
}

// CHECKOUT

function checkout() {
  if (!cart.length) {
    alert("Your cart is empty.");
    return;
  }
  showPage("checkout");
}

function prepareCheckout() {
  document.getElementById("customerName").value = currentUser.name;
  document.getElementById("customerEmail").value = currentUser.email;

  document.getElementById("checkoutSummary").innerHTML =
    `<h3>Order Total: ${money(total())}</h3>`;
}

document.getElementById("checkoutForm").addEventListener("submit", e => {
  e.preventDefault();

  if (!cart.length) {
    alert("Your cart is empty.");
    showPage("cart");
    return;
  }

  const order = {
    id:"SZ" + Date.now().toString().slice(-8),
    email:currentUser.email,
    name:document.getElementById("customerName").value,
    phone:document.getElementById("customerPhone").value,
    address:document.getElementById("customerAddress").value,
    payment:document.getElementById("paymentMethod").value,
    items:cart.map(item => ({
      ...item,
      name:products.find(p => p.id === item.id).name,
      price:products.find(p => p.id === item.id).price
    })),
    total:total(),
    date:new Date().toLocaleString("en-IN"),
    status:"Order Placed"
  };

  const allOrders = orders();
  allOrders.push(order);
  localStorage.setItem("shopzoneOrders",JSON.stringify(allOrders));

  cart = [];
  saveCart();
  e.target.reset();

  alert("Order placed successfully! ID: " + order.id);
  document.getElementById("trackingId").value = order.id;
  showPage("tracking");
  trackOrder();
});

// ACCOUNT AND ORDER HISTORY

function renderAccount() {
  document.getElementById("accountInfo").innerHTML = `
    <h2>${safe(currentUser.name)}</h2>
    <p>Email: ${safe(currentUser.email)}</p>
    <p>Account: Active (Demo)</p>`;

  const list = orders().filter(o => o.email === currentUser.email);

  document.getElementById("orderHistory").innerHTML =
    list.length ? [...list].reverse().map(o => `
      <div class="order-card">
        <h3>Order ID: ${safe(o.id)}</h3>
        <p>Date: ${safe(o.date)}</p>
        <p>Total: ${money(o.total)}</p>
        <p class="status">${safe(o.status)}</p>
        <button class="primary" onclick="openOrder('${o.id}')">
          Track Order
        </button>
      </div>`).join("")
      : "<p>No orders placed yet.</p>";
}

function openOrder(id) {
  document.getElementById("trackingId").value = id;
  showPage("tracking");
  trackOrder();
}

// ORDER TRACKING

function trackOrder() {
  const id = document.getElementById("trackingId").value.trim();

  const order = orders().find(o =>
    o.id.toLowerCase() === id.toLowerCase() &&
    o.email === currentUser.email
  );

  const result = document.getElementById("trackingResult");

  if (!order) {
    result.innerHTML = "<p>Order not found.</p>";
    return;
  }

  result.innerHTML = `
    <div class="order-card">
      <h3>Order Details</h3>
      <p>Order ID: ${safe(order.id)}</p>
      <p>Date: ${safe(order.date)}</p>
      <p>Total: ${money(order.total)}</p>
      <p class="status">Status: ${safe(order.status)}</p>
      <p>Address: ${safe(order.address)}</p>
      <p>Payment: ${order.payment === "COD" ? "Cash on Delivery (Demo)" : "Online Payment (Demo)"}</p>
    </div>`;
}

// STARTUP

document.getElementById("featuredProducts").innerHTML =
  products.slice(0,8).map(card).join("");

updateCartCount();

if (currentUser) {
  startShop();
} else {
  document.getElementById("authScreen").hidden = false;
  document.getElementById("shopApp").hidden = true;
  toggleAuth("login");
}