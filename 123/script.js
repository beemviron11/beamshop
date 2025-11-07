// === LUXE SCRIPT ===
let products = [];
let cart = [];

// Load Products
function loadProducts() {
  const saved = localStorage.getItem('shopProducts');
  products = saved ? JSON.parse(saved) : [
    { id: 1, name: "เสื้อเชิ้ตไหมพรมสุดหรู", price: 2590, img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600" },
    { id: 2, name: "นาฬิกาหรูทองคำขาว", price: 89000, img: "https://images.unsplash.com/photo-1524592094714-0f0654b295fc?w=600" },
    { id: 3, name: "รองเท้าหนังจระเข้", price: 15900, img: "https://images.unsplash.com/photo-1549298916-b41d501d9702?w=600" }
  ];
}

// Render Products
function renderProducts() {
  const container = document.getElementById('products');
  container.innerHTML = '';
  products.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.animationDelay = `${i * 0.1}s`;
    card.innerHTML = `
  <img src="${p.img}" alt="${p.name}" loading="lazy">
  <div class="product-info">
    <h3>${p.name}</h3>
    ${p.desc ? `<p style="font-size: 0.9rem; opacity: 0.8; margin: 0.5rem 0;">${p.desc}</p>` : ''}
    <div class="price">฿${p.price.toLocaleString()}</div>
    <button class="add-to-cart" onclick="addToCart(${p.id})">
      เพิ่มในตะกร้า
    </button>
  </div>
`;
    container.appendChild(card);
  });
}

// Cart Functions (เหมือนเดิม แต่เพิ่มอนิเมชัน)
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(i => i.id === id);
  if (existing) existing.quantity += 1;
  else cart.push({ ...product, quantity: 1 });
  updateCartUI();
  document.querySelector(`[onclick="addToCart(${id})"]`).innerHTML = 'เพิ่มแล้ว!';
  setTimeout(() => {
    document.querySelector(`[onclick="addToCart(${id})"]`).innerHTML = 'เพิ่มในตะกร้า';
  }, 1000);
}

// ... (ฟังก์ชันอื่น ๆ เหมือนเดิม)

// Smooth Scroll
document.getElementById('scrollToProducts').onclick = () => {
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
};

// Header Scroll Effect
window.addEventListener('scroll', () => {
  document.querySelector('.header').classList.toggle('scrolled', window.scrollY > 50);
});

// Particles.js
particlesJS('particles-js', {
  particles: {
    number: { value: 80 },
    color: { value: '#ffd700' },
    shape: { type: 'circle' },
    opacity: { value: 0.5, random: true },
    size: { value: 3, random: true },
    line_linked: { enable: true, distance: 150, color: '#ffd700', opacity: 0.2, width: 1 },
    move: { enable: true, speed: 2 }
  },
  interactivity: {
    events: { onhover: { enable: true, mode: 'repulse' } }
  }
});

// Dark Mode
const themeToggle = document.getElementById('themeToggle');
themeToggle.onclick = () => {
  const isDark = document.body.getAttribute('data-theme') === 'dark';
  document.body.setAttribute('data-theme', isDark ? 'light' : 'dark');
  themeToggle.innerHTML = isDark ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
};

// Init
loadProducts();
renderProducts();
updateCartUI();
