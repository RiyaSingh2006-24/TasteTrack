const restaurants = [
  {id: 1, name: "Pizza Paradise", cuisine: "Italian, Pizza", rating: 4.5, time: "30-40 min", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop"},
  {id: 2, name: "Burger House", cuisine: "American, Burgers", rating: 4.3, time: "20-30 min", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop"},
  {id: 3, name: "Sushi World", cuisine: "Japanese, Sushi", rating: 4.7, time: "40-50 min", img: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop"},
  {id: 4, name: "Taco Fiesta", cuisine: "Mexican, Tacos", rating: 4.4, time: "25-35 min", img: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop"},
  {id: 5, name: "Curry Kingdom", cuisine: "Indian, Curry", rating: 4.6, time: "35-45 min", img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop"},
  {id: 6, name: "Noodle Bar", cuisine: "Chinese, Noodles", rating: 4.2, time: "20-30 min", img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop"}
];

const menus = {
  1: [
    {id: 101, name: "Margherita Pizza", desc: "Classic tomato and mozzarella", price: 299, img: "https://images.unsplash.com/photo-1601924582975-3ccde7c9c2d2?w=400&h=300&fit=crop"},
    {id: 102, name: "Veggie Supreme", desc: "Loaded with fresh vegetables", price: 329, img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=400&h=300&fit=crop"},
    {id: 103, name: "BBQ Paneer Pizza", desc: "Grilled paneer with BBQ sauce", price: 349, img: "https://images.unsplash.com/photo-1613145993481-3f3e2f3f3f3f?w=400&h=300&fit=crop"}
  ],
  2: [
    {id: 201, name: "Cheese Burger", desc: "Double cheese with veggie patty", price: 249, img: "https://images.unsplash.com/photo-1606755962773-0f3b3f3f3f3f?w=400&h=300&fit=crop"},
    {id: 202, name: "Veggie Burger", desc: "Plant-based patty with lettuce and tomato", price: 179, img: "https://images.unsplash.com/photo-1606756791734-3f3f3f3f3f3f?w=400&h=300&fit=crop"},
    {id: 203, name: "Grilled Paneer Burger", desc: "Spicy grilled paneer burger", price: 229, img: "https://images.unsplash.com/photo-1606756791734-3f3f3f3f3f3f?w=400&h=300&fit=crop"}
  ],
  3: [
    {id: 301, name: "California Roll", desc: "Avocado, cucumber, and mayo", price: 399, img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=400&h=300&fit=crop"},
    {id: 302, name: "Veggie Roll", desc: "Assorted vegetables in seaweed wrap", price: 299, img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=400&h=300&fit=crop"},
    {id: 303, name: "Tempura Roll", desc: "Crispy tempura vegetables", price: 349, img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=400&h=300&fit=crop"}
  ],
  4: [
    {id: 401, name: "Paneer Taco", desc: "Spiced paneer with salsa", price: 199, img: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop"},
    {id: 402, name: "Veg Quesadilla", desc: "Grilled veggies with cheese", price: 249, img: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop"},
    {id: 403, name: "Nachos Supreme", desc: "Loaded nachos with toppings", price: 199, img: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop"}
  ],
  5: [
    {id: 501, name: "Butter Paneer", desc: "Creamy tomato-based curry with paneer", price: 349, img: "https://images.unsplash.com/photo-1604908177522-3f3f3f3f3f3f?w=400&h=300&fit=crop"},
    {id: 502, name: "Paneer Tikka Masala", desc: "Grilled paneer cubes in spicy masala gravy", price: 299, img: "https://images.unsplash.com/photo-1604908177522-3f3f3f3f3f3f?w=400&h=300&fit=crop"},
    {id: 503, name: "Chole Bhature", desc: "Spicy chickpeas with fluffy fried bread", price: 249, img: "https://images.unsplash.com/photo-1604908177522-3f3f3f3f3f3f?w=400&h=300&fit=crop"},
    {id: 504, name: "Veg Biryani", desc: "Aromatic rice with vegetables", price: 329, img: "https://images.unsplash.com/photo-1604908177522-3f3f3f3f3f3f?w=400&h=300&fit=crop"},
    {id: 505, name: "Dal Makhani", desc: "Slow-cooked black lentils in creamy sauce", price: 199, img: "https://images.unsplash.com/photo-1604908177522-3f3f3f3f3f3f?w=400&h=300&fit=crop"},
    {id: 506, name: "Aloo Gobi", desc: "Potato and cauliflower stir-fried with spices", price: 179, img: "https://images.unsplash.com/photo-1604908177522-3f3f3f3f3f3f?w=400&h=300&fit=crop"},
    {id: 507, name: "Tandoori Roti", desc: "Whole wheat flatbread baked in tandoor", price: 49, img: "https://images.unsplash.com/photo-1604908177522-3f3f3f3f3f3f?w=400&h=300&fit=crop"},
    {id: 508, name: "Gulab Jamun", desc: "Sweet milk dumplings in rose syrup", price: 99, img: "https://images.unsplash.com/photo-1604908177522-3f3f3f3f3f3f?w=400&h=300&fit=crop"}
  ],
  6: [
    {id: 601, name: "Veg Chow Mein", desc: "Stir-fried noodles with vegetables", price: 249, img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop"},
    {id: 602, name: "Hakka Noodles", desc: "Spicy noodles with vegetables", price: 199, img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop"},
    {id: 603, name: "Schezwan Fried Rice", desc: "Spicy rice with vegetables", price: 229, img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop"},
    {id: 604, name: "Spring Rolls", desc: "Crispy rolls with veggie filling", price: 149, img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop"}
  ]
};

let cart = [];
let currentRestaurantId = null;

const restaurantGrid = document.getElementById("restaurantGrid");
const menuGrid = document.getElementById("menuGrid");
const restaurantTitle = document.getElementById("restaurantTitle");
const restaurantCuisine = document.getElementById("restaurantCuisine");

function showRestaurants() {
  restaurantGrid.innerHTML = "";
  restaurants.forEach(r => {
    const card = document.createElement("div");
    card.className = "restaurant-card";
    card.innerHTML = `
      <img src="${r.img}" class="restaurant-img" />
      <div class="restaurant-info">
        <div class="restaurant-name">${r.name}</div>
        <div class="restaurant-cuisine">${r.cuisine}</div>
        <div class="restaurant-meta">
          <span>${r.time}</span>
          <span class="rating">${r.rating}</span>
        </div>
      </div>
    `;
    card.onclick = () => showMenu(r.id);
    restaurantGrid.appendChild(card);
  });
}

function showMenu(id) {
  currentRestaurantId = id;
  document.getElementById("homepage").classList.add("hidden");
  document.getElementById("menuPage").classList.remove("hidden");

  const restaurant = restaurants.find(r => r.id === id);
  restaurantTitle.textContent = restaurant.name;
  restaurantCuisine.textContent = restaurant.cuisine;
  menuGrid.innerHTML = "";

  menus[id].forEach(item => {
    const menuItem = document.createElement("div");
    menuItem.className = "menu-item";
    menuItem.innerHTML = `
      <div style="display: flex; align-items: center; gap: 20px; width: 100%;">
        <img src="${item.img}" style="width: 100px; height: 80px; object-fit: cover; border-radius: 10px;" />
        <div style="flex-grow: 1;">
          <h3>${item.name}</h3>
          <p>${item.desc}</p>
          <div class="price">₹${item.price.toLocaleString("en-IN")}</div>
        </div>
        <button class="add-btn">Add</button>
      </div>
    `;
    menuItem.querySelector(".add-btn").onclick = () => addToCart(item);
    menuGrid.appendChild(menuItem);
  });
}

function addToCart(item) {
  const existing = cart.find(i => i.id === item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({...item, qty: 1});
  }
  updateCartCount();
}

function updateCartCount() {
  document.getElementById("cartCount").textContent = cart.length;
  document.getElementById("cartCountMenu").textContent = cart.length;
}

document.getElementById("cartLink").onclick = showCart;
document.getElementById("cartLinkMenu").onclick = showCart;

function showCart() {
  document.getElementById("homepage").classList.add("hidden");
  document.getElementById("menuPage").classList.add("hidden");
  document.getElementById("cartPage").classList.remove("hidden");

  const cartItems = document.getElementById("cartItems");
  const emptyMsg = document.getElementById("emptyCartMsg");
  cartItems.innerHTML = "";

  if (cart.length === 0) {
    emptyMsg.classList.remove("hidden");
    return;
  }

  emptyMsg.classList.add("hidden");
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.qty;
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <div class="cart-item-info">
        <h3>${item.name}</h3>
        <p>₹${item.price.toLocaleString("en-IN")} x ${item.qty}</p>
      </div>
      <div class="quantity-control">
        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
        <span>${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
      </div>
    `;
    cartItems.appendChild(div);
  });

  const totalDiv = document.createElement("div");
  totalDiv.className = "cart-total";
  totalDiv.innerHTML = `
    <div class="total-row"><span>Subtotal</span><span>₹${total.toLocaleString("en-IN")}</span></div>
    <div class="total-row grand"><span>Total</span><span>₹${total.toLocaleString("en-IN")}</span></div>
    <button class="btn" onclick="placeOrder()">Place Order</button>
  `;
  cartItems.appendChild(totalDiv);
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }
  updateCartCount();
  showCart();
}

function placeOrder() {
  const orderId = Math.floor(Math.random() * 1000000);
  document.getElementById("cartPage").classList.add("hidden");
  document.getElementById("orderPage").classList.remove("hidden");
  document.getElementById("orderId").textContent = orderId;
  cart = [];
  updateCartCount();
}

document.getElementById("orderMoreBtn").onclick = () => {
  document.getElementById("orderPage").classList.add("hidden");
  document.getElementById("homepage").classList.remove("hidden");
  showRestaurants();
};

document.getElementById("backToHome").onclick = () => {
  document.getElementById("menuPage").classList.add("hidden");
  document.getElementById("homepage").classList.remove("hidden");
};

document.getElementById("backToHomeFromCart").onclick = () => {
  document.getElementById("cartPage").classList.add("hidden");
  document.getElementById("homepage").classList.remove("hidden");
};

document.getElementById("backToHomeFromOrder").onclick = () => {
  document.getElementById("orderPage").classList.add("hidden");
  document.getElementById("homepage").classList.remove("hidden");
};

document.getElementById("logoutLink").onclick = () => {
  document.getElementById("homepage").classList.add("hidden");
  document.getElementById("loginPage").classList.remove("hidden");
};

document.getElementById("showSignup").onclick = () => {
  document.getElementById("loginPage").classList.add("hidden");
  document.getElementById("signupPage").classList.remove("hidden");
};

document.getElementById("showLogin").onclick = () => {
  document.getElementById("signupPage").classList.add("hidden");
  document.getElementById("loginPage").classList.remove("hidden");
};

document.getElementById("loginForm").onsubmit = (e) => {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  if (!email.includes("@")) {
    document.getElementById("loginEmailError").style.display = "block";
    return;
  }
  if (password.length < 6) {
    document.getElementById("loginPasswordError").style.display = "block";
    return;
  }
  document.getElementById("loginPage").classList.add("hidden");
  document.getElementById("homepage").classList.remove("hidden");
  showRestaurants();
};

document.getElementById("signupForm").onsubmit = (e) => {
  e.preventDefault();
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;
  const confirm = document.getElementById("signupConfirmPassword").value;
  if (!email.includes("@")) {
    document.getElementById("signupEmailError").style.display = "block";
    return;
  }
  if (password.length < 6) {
    document.getElementById("signupPasswordError").style.display = "block";
    return;
  }
};