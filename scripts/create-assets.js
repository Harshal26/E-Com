const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', 'assets');
if (!fs.existsSync(root)) fs.mkdirSync(root);

const products = [
  { n: 1, e: '🥢', c: '#d4edda', t: 'Bamboo Cutlery' },
  { n: 2, e: '💧', c: '#cce5ff', t: 'Glass Bottle' },
  { n: 3, e: '📦', c: '#f5e6d3', t: 'Desk Organizer' },
  { n: 4, e: '🥥', c: '#fff3cd', t: 'Coconut Bowls' },
  { n: 5, e: '🧘', c: '#e2d5f1', t: 'Yoga Mat' },
  { n: 6, e: '📱', c: '#d1ecf1', t: 'Charging Pad' },
  { n: 7, e: '🪢', c: '#f8d7da', t: 'Macrame' },
  { n: 8, e: '🌱', c: '#d4edda', t: 'Terrarium' },
  { n: 9, e: '🐝', c: '#fff3cd', t: 'Beeswax Wraps' },
  { n: 10, e: '💻', c: '#e8f5e9', t: 'Laptop Stand' },
  { n: 11, e: '🧺', c: '#f5e6d3', t: 'Sabai Baskets' },
  { n: 12, e: '🧽', c: '#d4edda', t: 'Loofah Sponge' },
];

products.forEach((p) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
  <defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${p.c}"/><stop offset="100%" stop-color="#ffffff"/></linearGradient></defs>
  <rect width="600" height="600" fill="url(#g)"/>
  <text x="300" y="280" text-anchor="middle" font-size="120">${p.e}</text>
  <text x="300" y="380" text-anchor="middle" font-family="Arial,sans-serif" font-size="28" fill="#333">${p.t}</text>
</svg>`;
  fs.writeFileSync(path.join(root, `product-${p.n}.svg`), svg);
});

console.log('Created 12 product SVGs in assets/');
