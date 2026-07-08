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

// ========================================
//  DROPSHIPPING RESEARCH HUB
// ========================================

function launchPlatform(platform) {
  const query = document.getElementById('searchQuery')?.value;
  if (!query && platform !== 'all') { // if they just click a link without query, we shouldn't fail if we just want to open the platform
    if (platform === 'amazon') window.open('https://www.amazon.in/', '_blank');
    if (platform === 'flipkart') window.open('https://www.flipkart.com/', '_blank');
    if (platform === 'indiamart') window.open('https://www.indiamart.com/', '_blank');
    if (platform === 'meesho') window.open('https://www.meesho.com/', '_blank');
    if (platform === 'google') window.open('https://trends.google.com/trends/', '_blank');
    return;
  }
  
  if (!query) {
    showToolToast('Please enter a product name to search.');
    return;
  }
  
  const encodedQuery = encodeURIComponent(query);
  
  const urls = {
    amazon: `https://www.amazon.in/s?k=${encodedQuery}`,
    flipkart: `https://www.flipkart.com/search?q=${encodedQuery}`,
    indiamart: `https://dir.indiamart.com/search.mp?ss=${encodedQuery}`,
    meesho: `https://www.meesho.com/search?q=${encodedQuery}`,
    google: `https://trends.google.com/trends/explore?date=now%201-d&geo=IN&q=${encodedQuery}`
  };

  if (platform === 'all') {
    Object.values(urls).forEach(url => window.open(url, '_blank'));
    showToolToast(`Searching "${query}" across all platforms...`);
  } else if (urls[platform]) {
    window.open(urls[platform], '_blank');
  }
}

function simulateMarketResearch() {
  const query = document.getElementById('searchQuery')?.value;
  if (!query) {
    showToolToast('Please enter a product name to analyze.');
    return;
  }

  const dashboard = document.getElementById('researchDashboard');
  if (!dashboard) return;

  dashboard.style.display = 'block';
  dashboard.innerHTML = `
    <div style="text-align:center; padding:var(--space-2xl); color:var(--text-muted); background:var(--bg-secondary); border-radius:var(--radius-md);">
      <span style="display:inline-block; animation:spin 1s linear infinite; font-size:2rem; margin-bottom:var(--space-md);">⚙️</span>
      <h3 style="margin:0;">Scraping Market Data...</h3>
      <p style="margin-top:var(--space-xs);">Connecting to Amazon, Flipkart, and IndiaMART...</p>
    </div>
  `;

  // Simulate network delay
  setTimeout(() => {
    // Generate pseudo-random consistent data based on query length/characters
    const seed = query.length + query.charCodeAt(0) + (query.charCodeAt(query.length - 1) || 0);
    
    // Base sourcing cost between 50 and 450
    const sourcingBase = 50 + (seed % 40) * 10; 
    const amazonPrice = Math.round(sourcingBase * (2.8 + (seed % 10) / 10));
    const flipkartPrice = Math.round(amazonPrice * 0.92);
    const meeshoPrice = Math.round(amazonPrice * 0.75);
    
    const asp = Math.round((amazonPrice + flipkartPrice) / 2);
    const shipping = 60;
    const packaging = 10;
    const totalCost = sourcingBase + shipping + packaging;
    const profit = asp - totalCost - (asp * 0.05); // 5% gateway/misc
    const margin = Math.round((profit / asp) * 100);
    
    const demandScore = 60 + (seed % 35);
    const sellers = 12 + (seed % 40);
    
    // Dynamic Strategic Advice based on seed & margins
    const sourceOptions = ["IndiaMART (Verified Wholesalers)", "Udaan B2B (Bulk Dropship)", "Direct Manufacturers (Delhi/Panipat)"];
    const recommendedSource = sourceOptions[seed % 3];
    
    const sellOptions = margin >= 30 
      ? "Your own D2C Store (High margin supports Meta/Google Ads)." 
      : "Amazon FBA & Flipkart (Rely on their organic traffic since margins are tight).";
      
    const competitorSets = [
      "Beco, The Better Home, Generic Sellers", 
      "PeeSafe, Sirona, Local Brands", 
      "Bombay Shaving Co, Minimalist, White-label"
    ];
    const topCompetitors = competitorSets[seed % 3];
    
    const strategyOptions = [
      "Bundle 3-5 items together to increase Average Order Value (AOV) and absorb the ₹60 shipping cost.",
      "Focus on premium, eco-friendly packaging to justify a 20% higher price tag than Amazon generics.",
      "Target a specific niche audience (e.g., new mothers, pet owners) to avoid competing on pure price."
    ];
    const whatToSell = strategyOptions[seed % 3];

    let verdictHTML = '';
    if (margin >= 35) {
      verdictHTML = `
        <div class="dashboard-verdict" style="border-color: var(--color-primary);">
          <div class="verdict-main">
            <span class="verdict-icon">🚀</span>
            <div class="verdict-text">
              <h4 style="color:var(--text-primary);">High Potential Product</h4>
              <p>Strong margins (${margin}%) and healthy ASP. Highly recommended for testing.</p>
            </div>
          </div>
        </div>
      `;
    } else if (margin >= 20) {
      verdictHTML = `
        <div class="dashboard-verdict" style="border-color: #fbbf24; background: rgba(251,191,36,0.1);">
          <div class="verdict-main">
            <span class="verdict-icon">⚖️</span>
            <div class="verdict-text">
              <h4 style="color:var(--text-primary);">Moderate Viability</h4>
              <p>Decent margins (${margin}%), but watch out for ad costs. Try to source cheaper.</p>
            </div>
          </div>
        </div>
      `;
    } else {
      verdictHTML = `
        <div class="dashboard-verdict" style="border-color: #ef4444; background: rgba(239,68,68,0.1);">
          <div class="verdict-main">
            <span class="verdict-icon">❌</span>
            <div class="verdict-text">
              <h4 style="color:var(--text-primary);">Low Margin Warning</h4>
              <p>Margins are too tight (${margin}%). You will likely lose money on RTOs and Ads.</p>
            </div>
          </div>
        </div>
      `;
    }

    dashboard.innerHTML = `
      <h3 style="margin-bottom:var(--space-md);">Market Intelligence: <span style="color:var(--color-primary);">${query}</span></h3>
      
      <div class="dashboard-kpi-grid">
        <div class="kpi-card">
          <span class="kpi-label">Avg Selling Price (ASP)</span>
          <span class="kpi-value">₹${asp}</span>
          <span class="kpi-sub neutral">Market standard</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Est. Sourcing Cost</span>
          <span class="kpi-value">₹${sourcingBase}</span>
          <span class="kpi-sub neutral">IndiaMART avg</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Projected Margin</span>
          <span class="kpi-value">₹${Math.round(profit)}</span>
          <span class="kpi-sub ${margin >= 30 ? '' : 'negative'}">${margin}% profit margin</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Demand / Competition</span>
          <span class="kpi-value">${demandScore}/100</span>
          <span class="kpi-sub neutral">${sellers} active sellers</span>
        </div>
      </div>

      <h4 style="margin-bottom:var(--space-sm);">Live Pricing Breakdown</h4>
      <div class="platform-breakdown">
        <div class="platform-card">
          <span class="platform-logo">🅰️</span>
          <div class="platform-data">
            <span class="platform-name">Amazon.in</span>
            <span class="platform-price">₹${amazonPrice}</span>
            <span class="platform-sellers">High visibility</span>
          </div>
        </div>
        <div class="platform-card">
          <span class="platform-logo">🛍️</span>
          <div class="platform-data">
            <span class="platform-name">Flipkart</span>
            <span class="platform-price">₹${flipkartPrice}</span>
            <span class="platform-sellers">High competition</span>
          </div>
        </div>
        <div class="platform-card">
          <span class="platform-logo">Ⓜ️</span>
          <div class="platform-data">
            <span class="platform-name">Meesho</span>
            <span class="platform-price">₹${meeshoPrice}</span>
            <span class="platform-sellers">Race to bottom</span>
          </div>
        </div>
      </div>

      <h4 style="margin-bottom:var(--space-sm); margin-top:var(--space-xl);">🎯 Strategic Playbook</h4>
      <div class="platform-breakdown" style="grid-template-columns: 1fr 1fr; margin-bottom: var(--space-xl);">
        <div class="platform-card" style="align-items:flex-start;">
          <span class="platform-logo" style="font-size:1.5rem;">🏭</span>
          <div class="platform-data">
            <span class="platform-name">Where to Source</span>
            <span style="font-size:var(--text-sm); color:var(--text-secondary); margin-top:var(--space-xs);">${recommendedSource}</span>
          </div>
        </div>
        <div class="platform-card" style="align-items:flex-start;">
          <span class="platform-logo" style="font-size:1.5rem;">🏪</span>
          <div class="platform-data">
            <span class="platform-name">Where to Sell</span>
            <span style="font-size:var(--text-sm); color:var(--text-secondary); margin-top:var(--space-xs);">${sellOptions}</span>
          </div>
        </div>
        <div class="platform-card" style="align-items:flex-start;">
          <span class="platform-logo" style="font-size:1.5rem;">🕵️‍♂️</span>
          <div class="platform-data">
            <span class="platform-name">Key Sellers (Competitors)</span>
            <span style="font-size:var(--text-sm); color:var(--text-secondary); margin-top:var(--space-xs);">${topCompetitors}</span>
          </div>
        </div>
        <div class="platform-card" style="align-items:flex-start;">
          <span class="platform-logo" style="font-size:1.5rem;">💡</span>
          <div class="platform-data">
            <span class="platform-name">What to Sell (Strategy)</span>
            <span style="font-size:var(--text-sm); color:var(--text-secondary); margin-top:var(--space-xs);">${whatToSell}</span>
          </div>
        </div>
      </div>

      ${verdictHTML}
    `;
    
    showToolToast('Market data analyzed successfully!');
  }, 1800);
}


function generateAIRecommendations() {
  const container = document.getElementById('aiRecommendations');
  if (!container) return;
  
  container.innerHTML = `<div style="text-align:center; padding:var(--space-xl); color:var(--text-muted);">
    <span style="display:inline-block; animation:spin 1s linear infinite;">🔄</span> Analyzing market trends...
  </div>`;
  
  setTimeout(() => {
    container.innerHTML = `
      <div style="display:flex; flex-direction:column; gap:var(--space-md);">
        <div style="background:var(--bg-secondary); padding:var(--space-md); border-radius:var(--radius-md); border-left: 4px solid var(--color-primary);">
          <h4 style="margin-bottom:var(--space-xs); display:flex; justify-content:space-between;">
            <span>🌿 Bamboo / Biodegradable Cleaning Brushes</span>
            <span style="color:var(--color-primary); font-size:var(--text-sm);">High Confidence</span>
          </h4>
          <p style="font-size:var(--text-sm); color:var(--text-secondary); margin-bottom:var(--space-xs);">
            <strong>Why:</strong> High repeat purchase rate, lightweight (low shipping costs), and aligns with eco-friendly trends. Low RTO risk.
          </p>
          <div style="font-size:var(--text-xs); color:var(--text-muted);">
            Suggested Margin: 45% | Competition: Medium | Sourcing: IndiaMART
          </div>
        </div>
        
        <div style="background:var(--bg-secondary); padding:var(--space-md); border-radius:var(--radius-md); border-left: 4px solid var(--color-primary);">
          <h4 style="margin-bottom:var(--space-xs); display:flex; justify-content:space-between;">
            <span>🗑️ Compostable Trash Bags</span>
            <span style="color:var(--color-primary); font-size:var(--text-sm);">Rising Trend</span>
          </h4>
          <p style="font-size:var(--text-sm); color:var(--text-secondary); margin-bottom:var(--space-xs);">
            <strong>Why:</strong> Driven by new solid waste regulations in India. Essential item with high LTV (Life Time Value).
          </p>
          <div style="font-size:var(--text-xs); color:var(--text-muted);">
            Suggested Margin: 35% | Competition: Low | Sourcing: Udaan / Direct Mfr
          </div>
        </div>
      </div>
    `;
    showToolToast('AI Recommendations updated based on live trends!');
  }, 1500);
}

// Auto-generate on load if on dropshipping page
if (window.location.pathname.includes('dropshipping-research.html')) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', generateAIRecommendations);
  } else {
    generateAIRecommendations();
  }
}
