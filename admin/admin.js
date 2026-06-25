/* Admin Dashboard Logic */
document.addEventListener('DOMContentLoaded', () => {
  // Animate stat numbers on load
  document.querySelectorAll('.admin-stat-value').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(10px)';
    setTimeout(() => {
      el.style.transition = 'all 0.5s ease-out';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 200);
  });

  // Animate chart bars
  document.querySelectorAll('.chart-bar').forEach((bar, i) => {
    const height = bar.style.height;
    bar.style.height = '0%';
    setTimeout(() => {
      bar.style.transition = 'height 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
      bar.style.height = height;
    }, 300 + (i * 100));
  });

  // Animate progress bars
  document.querySelectorAll('.progress-fill').forEach((fill, i) => {
    const width = fill.style.width;
    fill.style.width = '0%';
    setTimeout(() => {
      fill.style.width = width;
    }, 500 + (i * 150));
  });

  // Init product form if on products page
  initProductForm();

  // Show demo MVP disclaimer
  setTimeout(() => {
    showAdminToast('⚠️ Admin MVP: Changes are local and not saved to a database.');
  }, 500);
});

function initProductForm() {
  const form = document.getElementById('addProductForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const product = {
      name: document.getElementById('prodName').value,
      price: document.getElementById('prodPrice').value,
      originalPrice: document.getElementById('prodOriginalPrice').value,
      category: document.getElementById('prodCategory').value,
      description: document.getElementById('prodDescription').value,
    };

    // Add to table
    const tbody = document.getElementById('productsTableBody');
    if (tbody) {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${tbody.children.length + 13}</td>
        <td><strong>${product.name}</strong></td>
        <td>${product.category}</td>
        <td>₹${parseInt(product.price).toLocaleString('en-IN')}</td>
        <td><span class="status-badge status-delivered">Active</span></td>
        <td>
          <button class="btn btn-ghost btn-sm" onclick="this.closest('tr').remove()">🗑️</button>
        </td>
      `;
      tbody.prepend(tr);
    }

    // Reset and show success
    form.reset();
    showAdminToast('✅ Product added successfully!');
  });
}

function showAdminToast(message) {
  const existing = document.querySelector('.admin-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'admin-toast';
  toast.style.cssText = `
    position: fixed; bottom: 24px; right: 24px; z-index: 999;
    padding: 12px 24px; border-radius: 10px;
    background: var(--bg-tertiary); border: 1px solid var(--color-primary);
    color: var(--text-primary); font-size: 14px; font-weight: 500;
    box-shadow: 0 8px 32px rgba(0,0,0,0.4);
    animation: slideInRight 0.3s ease-out;
  `;
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100px)';
    toast.style.transition = 'all 0.3s ease-out';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}
