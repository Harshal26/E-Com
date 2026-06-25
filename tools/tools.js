/* ============================================
   Research & Calculator Tool Logic
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initScorecard();
  calculateProfit();
});

// ========================================
//  PRODUCT RESEARCH SCORECARD
// ========================================

function initScorecard() {
  const sliders = document.querySelectorAll('.score-slider');
  if (!sliders.length) return;

  sliders.forEach(slider => {
    const label = slider.dataset.label;
    slider.addEventListener('input', () => {
      document.getElementById(`score-${label}`).textContent = slider.value;
      updateTotalScore();
    });
  });

  updateTotalScore();
}

function updateTotalScore() {
  const sliders = document.querySelectorAll('.score-slider');
  if (!sliders.length) return;

  let total = 0;
  sliders.forEach(s => total += parseInt(s.value));

  const el = document.getElementById('totalScoreValue');
  const verdictEl = document.getElementById('totalScoreVerdict');
  const box = document.getElementById('totalScoreBox');

  if (el) el.textContent = total;

  // Update verdict
  box.classList.remove('score-high', 'score-mid', 'score-low');
  if (total >= 70) {
    if (verdictEl) verdictEl.textContent = '🚀 Strong Winner — Go For It!';
    box.classList.add('score-high');
  } else if (total >= 50) {
    if (verdictEl) verdictEl.textContent = '⚠️ Needs More Research';
    box.classList.add('score-mid');
  } else {
    if (verdictEl) verdictEl.textContent = '❌ Skip This Product';
    box.classList.add('score-low');
  }
}

function saveResearch() {
  const name = document.getElementById('researchProductName')?.value || 'Untitled Product';
  const sliders = document.querySelectorAll('.score-slider');
  let total = 0;
  sliders.forEach(s => total += parseInt(s.value));

  // Load saved
  const saved = JSON.parse(localStorage.getItem('Tinyexports_research') || '[]');
  saved.unshift({
    name,
    score: total,
    date: new Date().toLocaleDateString('en-IN'),
    id: Date.now()
  });
  localStorage.setItem('Tinyexports_research', JSON.stringify(saved));

  renderSavedResearch();
  showToolToast(`💾 Research saved for "${name}" (Score: ${total}/100)`);
}

function renderSavedResearch() {
  const container = document.getElementById('savedResearch');
  if (!container) return;

  const saved = JSON.parse(localStorage.getItem('Tinyexports_research') || '[]');

  if (saved.length === 0) {
    container.innerHTML = '<p style="color:var(--text-muted); font-size:var(--text-sm);">No saved research yet.</p>';
    return;
  }

  container.innerHTML = saved.map(item => {
    let scoreColor = item.score >= 70 ? 'var(--color-primary)' : item.score >= 50 ? '#fbbf24' : '#ef4444';
    return `
      <div class="saved-research-item">
        <div>
          <div class="name">${item.name}</div>
          <div style="font-size:var(--text-xs); color:var(--text-muted);">${item.date}</div>
        </div>
        <div style="display:flex; align-items:center; gap:var(--space-md);">
          <span class="score" style="color:${scoreColor};">${item.score}/100</span>
          <button class="btn btn-ghost btn-sm" onclick="deleteResearch(${item.id})" style="color:var(--text-muted);">✕</button>
        </div>
      </div>
    `;
  }).join('');
}

function deleteResearch(id) {
  let saved = JSON.parse(localStorage.getItem('Tinyexports_research') || '[]');
  saved = saved.filter(item => item.id !== id);
  localStorage.setItem('Tinyexports_research', JSON.stringify(saved));
  renderSavedResearch();
}

// Init saved research display
document.addEventListener('DOMContentLoaded', renderSavedResearch);

// ========================================
//  PROFIT CALCULATOR
// ========================================

function calculateProfit() {
  const cost = parseFloat(document.getElementById('calcCost')?.value) || 0;
  const sellingPrice = parseFloat(document.getElementById('calcSellingPrice')?.value) || 0;
  const shipping = parseFloat(document.getElementById('calcShipping')?.value) || 0;
  const packaging = parseFloat(document.getElementById('calcPackaging')?.value) || 0;
  const gstRate = parseFloat(document.getElementById('calcGST')?.value) || 0;
  const gatewayRate = parseFloat(document.getElementById('calcGatewayFee')?.value) || 0;
  const marketing = parseFloat(document.getElementById('calcMarketing')?.value) || 0;
  const rtoRate = parseFloat(document.getElementById('calcRTO')?.value) || 0;
  const volume = parseFloat(document.getElementById('calcVolume')?.value) || 0;

  if (sellingPrice === 0) return;

  // Calculate costs
  const gstAmount = (sellingPrice * gstRate) / (100 + gstRate); // GST is inclusive
  const gatewayFee = (sellingPrice * gatewayRate) / 100;
  const rtoLoss = (cost + shipping) * (rtoRate / 100);

  const totalCost = cost + shipping + packaging + gstAmount + gatewayFee + marketing + rtoLoss;
  const profit = sellingPrice - totalCost;
  const margin = (profit / sellingPrice) * 100;

  // Monthly projections
  const monthlyRevenue = sellingPrice * volume;
  const monthlyCosts = totalCost * volume;
  const monthlyProfit = profit * volume;
  const yearlyProfit = monthlyProfit * 12;

  // Update display
  const set = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  set('resultSellingPrice', formatCurrency(sellingPrice));
  set('resultCost', formatCurrency(cost));
  set('resultShipping', formatCurrency(shipping));
  set('resultPackaging', formatCurrency(packaging));
  set('resultGSTRate', gstRate);
  set('resultGST', formatCurrency(gstAmount));
  set('resultGatewayRate', gatewayRate);
  set('resultGateway', formatCurrency(gatewayFee));
  set('resultMarketing', formatCurrency(marketing));
  set('resultRTO', formatCurrency(rtoLoss));
  
  const profitEl = document.getElementById('resultProfit');
  if (profitEl) {
    profitEl.textContent = formatCurrency(profit);
    profitEl.className = `calc-value ${profit >= 0 ? 'profit-positive' : 'profit-negative'}`;
  }

  set('resultMargin', margin.toFixed(1) + '%');
  const marginEl = document.getElementById('resultMargin');
  if (marginEl) {
    marginEl.style.color = margin >= 30 ? 'var(--color-primary)' : margin >= 15 ? '#fbbf24' : '#ef4444';
  }

  set('resultMonthlyRevenue', formatCurrency(monthlyRevenue));
  set('resultMonthlyCosts', formatCurrency(monthlyCosts));
  
  const monthlyProfitEl = document.getElementById('resultMonthlyProfit');
  if (monthlyProfitEl) {
    monthlyProfitEl.textContent = formatCurrency(monthlyProfit);
    monthlyProfitEl.className = `calc-value ${monthlyProfit >= 0 ? 'profit-positive' : 'profit-negative'}`;
  }

  const yearlyEl = document.getElementById('resultYearlyProfit');
  if (yearlyEl) {
    yearlyEl.textContent = formatCurrency(yearlyProfit);
    yearlyEl.className = `calc-value ${yearlyProfit >= 0 ? 'profit-positive' : 'profit-negative'}`;
  }

  // Verdict
  const verdictTitle = document.getElementById('verdictTitle');
  const verdictText = document.getElementById('verdictText');
  const verdictIcon = document.querySelector('.verdict-icon');
  const verdictCard = document.getElementById('verdictCard');

  if (verdictTitle && verdictText && verdictIcon) {
    if (margin >= 30) {
      verdictIcon.textContent = '🚀';
      verdictTitle.textContent = 'Excellent Product!';
      verdictText.textContent = `${margin.toFixed(1)}% margin — high profitability. Great for scaling with ads.`;
      if (verdictCard) verdictCard.style.borderColor = 'var(--color-primary)';
    } else if (margin >= 20) {
      verdictIcon.textContent = '✅';
      verdictTitle.textContent = 'Good Product!';
      verdictText.textContent = `${margin.toFixed(1)}% margin — viable for dropshipping in India.`;
      if (verdictCard) verdictCard.style.borderColor = 'var(--color-primary)';
    } else if (margin >= 10) {
      verdictIcon.textContent = '⚠️';
      verdictTitle.textContent = 'Marginal — Proceed with Caution';
      verdictText.textContent = `${margin.toFixed(1)}% margin — tight margins. Consider reducing costs or increasing price.`;
      if (verdictCard) verdictCard.style.borderColor = '#fbbf24';
    } else {
      verdictIcon.textContent = '❌';
      verdictTitle.textContent = 'Not Viable';
      verdictText.textContent = `${margin.toFixed(1)}% margin — will lose money. Find cheaper supplier or increase selling price.`;
      if (verdictCard) verdictCard.style.borderColor = '#ef4444';
    }
  }
}

function formatCurrency(amount) {
  return '₹' + Math.round(amount).toLocaleString('en-IN');
}

// ========================================
//  TOAST
// ========================================

function showToolToast(message) {
  const existing = document.querySelector('.tool-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'tool-toast';
  toast.style.cssText = `
    position: fixed; bottom: 24px; right: 24px; z-index: 999;
    padding: 14px 28px; border-radius: 12px;
    background: var(--bg-tertiary); border: 1px solid var(--color-primary);
    color: var(--text-primary); font-size: 14px; font-weight: 500;
    box-shadow: 0 8px 32px rgba(0,0,0,0.5);
    animation: slideInRight 0.3s ease-out;
  `;
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100px)';
    toast.style.transition = 'all 0.3s ease-out';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
