/* ============================================
   Tinyexports — Staging JS
   Self-contained: All logic for staging pages
   ============================================ */

// ─── Utility ───────────────────────────────────────────
function showToast(message, duration = 3000) {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    toast.style.transition = 'all 0.3s ease-out';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

function generateSparkline(container, values) {
  const max = Math.max(...values);
  values.forEach(v => {
    const bar = document.createElement('div');
    bar.className = 'sparkline-bar';
    bar.style.height = `${(v / max) * 100}%`;
    container.appendChild(bar);
  });
}


// ─── Tab Switching ─────────────────────────────────────
function switchTrendTab(category) {
  document.querySelectorAll('#trendTabs .tab-item').forEach(t => t.classList.remove('active'));
  event.target.classList.add('active');
  renderTrendingProducts(category);
}

function switchPlatformTab(category) {
  // Update tab buttons
  document.querySelectorAll('#platformTabs .tab-item').forEach(t => t.classList.remove('active'));
  event.target.classList.add('active');

  // Show/hide panels
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  const panel = document.getElementById(`panel-${category}`);
  if (panel) panel.classList.add('active');
}


// ─── ADS SPY: Platform Search ──────────────────────────
function searchPlatform(platform) {
  const query = document.getElementById('adSearchInput')?.value?.trim();
  if (!query) {
    showToast('⚠️ Enter a keyword to search');
    return;
  }

  const urls = {
    meta: `https://www.facebook.com/ads/library/?active_status=all&ad_type=all&country=IN&q=${encodeURIComponent(query)}`,
    tiktok: `https://ads.tiktok.com/business/creativecenter/inspiration/topads/pc/en?keyword=${encodeURIComponent(query)}&country=IN`,
    google: `https://adstransparency.google.com/?region=IN&query=${encodeURIComponent(query)}`,
    amazon: `https://www.amazon.in/s?k=${encodeURIComponent(query)}`,
    flipkart: `https://www.flipkart.com/search?q=${encodeURIComponent(query)}`,
    indiamart: `https://dir.indiamart.com/search.mp?ss=${encodeURIComponent(query)}`
  };

  const url = urls[platform];
  if (url) {
    window.open(url, '_blank');
    showToast(`🔍 Searching ${platform} for "${query}"...`);
  }
}


// ─── ADS SPY: AI Product Analyzer ──────────────────────
function analyzeProduct() {
  const input = document.getElementById('aiProductInput');
  const query = input?.value?.trim();
  if (!query) return;

  const container = document.getElementById('aiResults');
  container.classList.add('visible');
  container.innerHTML = `
    <div style="text-align:center; padding: var(--space-2xl); color: var(--text-muted);">
      <div style="font-size: 2rem; animation: float 1.5s ease-in-out infinite;">🧠</div>
      <p style="margin-top: var(--space-md);">Analyzing "${query}"...</p>
    </div>
  `;

  // Simulate analysis delay
  setTimeout(() => {
    const analysis = generateProductAnalysis(query);
    container.innerHTML = renderAnalysisResults(analysis);
    showToast(`✅ Analysis complete for "${query}"`);
  }, 1500);
}

function generateProductAnalysis(product) {
  // Simulated AI analysis (in production, this would call a real API)
  const hash = product.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const seed = hash % 100;

  const competition = seed < 30 ? 'Low' : seed < 65 ? 'Medium' : 'High';
  const competitionColor = { Low: 'var(--color-success)', Medium: 'var(--color-warning)', High: 'var(--color-danger)' };

  const trendScore = Math.min(95, Math.max(25, 40 + (hash % 55)));
  const marginEstimate = Math.min(55, Math.max(18, 25 + (hash % 30)));
  const searchVolume = Math.min(95, Math.max(15, 30 + (hash % 65)));
  const codViability = seed > 20 ? 'High' : 'Medium';
  const seasonal = seed % 3 === 0 ? 'Yes — peak in Oct-Jan' : 'Evergreen';

  const categories = ['Home & Kitchen', 'Office', 'Lifestyle', 'Personal Care', 'Health', 'Fashion Accessories'];
  const category = categories[hash % categories.length];

  const supplierHubs = [
    'Delhi NCR / IndiaMART', 'Mumbai wholesale', 'Jaipur artisans',
    'Moradabad (metalwork)', 'Saharanpur (woodcraft)', 'Kerala (coconut/natural)',
    'Gujarat (glass/ceramics)', 'Tirupur (textiles)'
  ];

  const concerns = [];
  if (marginEstimate < 25) concerns.push('⚠️ Low margins — consider bundling to increase AOV');
  if (competition === 'High') concerns.push('⚠️ Saturated market — differentiate with branding/bundling');
  if (product.toLowerCase().includes('electronic') || product.toLowerCase().includes('charger'))
    concerns.push('🔴 Electronics require BIS certification in India');
  if (product.toLowerCase().includes('glass') || product.toLowerCase().includes('ceramic'))
    concerns.push('⚠️ Fragile — invest in bubble packaging; expect 3-5% breakage');
  if (concerns.length === 0) concerns.push('✅ No major red flags detected');

  return {
    product,
    category,
    competition,
    competitionColor: competitionColor[competition],
    trendScore,
    marginEstimate,
    searchVolume,
    codViability,
    seasonal,
    supplierHub: supplierHubs[hash % supplierHubs.length],
    concerns,
    verdict: trendScore > 60 && marginEstimate > 30 ? 'Go' : trendScore > 45 ? 'Test' : 'Skip',
    verdictEmoji: trendScore > 60 && marginEstimate > 30 ? '🟢' : trendScore > 45 ? '🟡' : '🔴'
  };
}

function renderAnalysisResults(a) {
  return `
    <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--space-md); margin-bottom: var(--space-xl);" class="animate-slide-up">
      <div style="padding: var(--space-lg); border-radius: var(--radius-md); background: var(--bg-tertiary); text-align: center;">
        <div style="font-size: var(--text-xs); color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: var(--space-xs);">Trend Score</div>
        <div style="font-family: var(--font-display); font-size: var(--text-2xl); font-weight: 800; color: var(--color-primary-light);">${a.trendScore}/100</div>
        <div class="sparkline-container" style="justify-content: center; margin-top: var(--space-sm);" id="sparkTrend"></div>
      </div>
      <div style="padding: var(--space-lg); border-radius: var(--radius-md); background: var(--bg-tertiary); text-align: center;">
        <div style="font-size: var(--text-xs); color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: var(--space-xs);">Competition</div>
        <div style="font-family: var(--font-display); font-size: var(--text-2xl); font-weight: 800; color: ${a.competitionColor};">${a.competition}</div>
        <div style="font-size: var(--text-xs); color: var(--text-muted); margin-top: var(--space-sm);">${a.competition === 'Low' ? 'Good opportunity' : a.competition === 'Medium' ? 'Differentiate' : 'Hard to enter'}</div>
      </div>
      <div style="padding: var(--space-lg); border-radius: var(--radius-md); background: var(--bg-tertiary); text-align: center;">
        <div style="font-size: var(--text-xs); color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: var(--space-xs);">Est. Margin</div>
        <div style="font-family: var(--font-display); font-size: var(--text-2xl); font-weight: 800; color: ${a.marginEstimate > 30 ? 'var(--color-success)' : 'var(--color-warning)'};">${a.marginEstimate}%</div>
        <div style="font-size: var(--text-xs); color: var(--text-muted); margin-top: var(--space-sm);">After all costs</div>
      </div>
      <div style="padding: var(--space-lg); border-radius: var(--radius-md); background: var(--bg-tertiary); text-align: center;">
        <div style="font-size: var(--text-xs); color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: var(--space-xs);">Verdict</div>
        <div style="font-family: var(--font-display); font-size: var(--text-2xl); font-weight: 800;">${a.verdictEmoji} ${a.verdict}</div>
        <div style="font-size: var(--text-xs); color: var(--text-muted); margin-top: var(--space-sm);">${a.verdict === 'Go' ? 'Proceed to source' : a.verdict === 'Test' ? 'Test with small order' : 'Consider alternatives'}</div>
      </div>
    </div>

    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-lg);" class="animate-slide-up">
      <div style="padding: var(--space-xl); border-radius: var(--radius-lg); background: var(--bg-tertiary); border: 1px solid var(--border-subtle);">
        <h4 style="font-family: var(--font-display); font-weight: 700; margin-bottom: var(--space-lg);">📊 Market Data</h4>
        <div style="display: flex; flex-direction: column; gap: var(--space-md); font-size: var(--text-sm);">
          <div style="display: flex; justify-content: space-between;">
            <span style="color: var(--text-muted);">Category</span>
            <span style="font-weight: 600;">${a.category}</span>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="color: var(--text-muted);">Search Volume</span>
            <span style="font-weight: 600; color: var(--color-primary-light);">${a.searchVolume}/100</span>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="color: var(--text-muted);">COD Viability</span>
            <span style="font-weight: 600; color: var(--color-success);">${a.codViability}</span>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="color: var(--text-muted);">Seasonal</span>
            <span style="font-weight: 600;">${a.seasonal}</span>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="color: var(--text-muted);">Supplier Hub</span>
            <span style="font-weight: 600;">${a.supplierHub}</span>
          </div>
        </div>
      </div>

      <div style="padding: var(--space-xl); border-radius: var(--radius-lg); background: var(--bg-tertiary); border: 1px solid var(--border-subtle);">
        <h4 style="font-family: var(--font-display); font-weight: 700; margin-bottom: var(--space-lg);">⚡ Risk Assessment</h4>
        <div style="display: flex; flex-direction: column; gap: var(--space-sm);">
          ${a.concerns.map(c => `<div style="font-size: var(--text-sm); padding: var(--space-sm) var(--space-md); border-radius: var(--radius-sm); background: var(--bg-secondary);">${c}</div>`).join('')}
        </div>

        <div style="margin-top: var(--space-xl); display: flex; gap: var(--space-sm);">
          <button class="btn btn-outline btn-sm" onclick="window.open('https://trends.google.com/trends/explore?geo=IN&q=${encodeURIComponent(a.product)}', '_blank')">
            📊 Google Trends
          </button>
          <button class="btn btn-outline btn-sm" onclick="window.open('https://www.amazon.in/s?k=${encodeURIComponent(a.product)}', '_blank')">
            📦 Amazon IN
          </button>
        </div>
      </div>
    </div>
  `;
}


// ─── ADS SPY: Trending Products ────────────────────────
const TRENDING_DATA = {
  eco: [
    { name: 'Bamboo Toothbrush (Pack of 4)', trend: 92, meta: 'Home & Personal Care · ₹199-399', growth: '+34%' },
    { name: 'Reusable Beeswax Food Wraps', trend: 88, meta: 'Kitchen · ₹599-999', growth: '+28%' },
    { name: 'Coconut Shell Bowl Set', trend: 85, meta: 'Kitchen & Dining · ₹799-1299', growth: '+45%' },
    { name: 'Natural Loofah Scrubber', trend: 82, meta: 'Kitchen Cleaning · ₹149-449', growth: '+22%' },
    { name: 'Stainless Steel Straw Set', trend: 78, meta: 'Reusable Accessories · ₹299-599', growth: '+18%' },
    { name: 'Jute Shopping Bag (Printed)', trend: 75, meta: 'Bags & Accessories · ₹249-499', growth: '+31%' },
    { name: 'Bamboo Cotton Earbuds', trend: 72, meta: 'Personal Care · ₹99-199', growth: '+15%' },
    { name: 'Recycled Paper Notebook', trend: 68, meta: 'Stationery · ₹199-399', growth: '+12%' },
  ],
  home: [
    { name: 'Macramé Wall Hanging', trend: 91, meta: 'Home Decor · ₹999-2499', growth: '+52%' },
    { name: 'LED String Fairy Lights', trend: 89, meta: 'Lighting · ₹199-599', growth: '+38%' },
    { name: 'Terracotta Planter (Set)', trend: 84, meta: 'Garden & Decor · ₹499-1299', growth: '+29%' },
    { name: 'Cotton Woven Rug (Dhurrie)', trend: 81, meta: 'Floor Decor · ₹999-2999', growth: '+24%' },
    { name: 'Brass Urli / Floating Bowl', trend: 77, meta: 'Traditional Decor · ₹799-1999', growth: '+41%' },
    { name: 'Scented Soy Candle Gift Set', trend: 74, meta: 'Home Fragrance · ₹599-1499', growth: '+33%' },
    { name: 'Wooden Serving Board (Acacia)', trend: 70, meta: 'Kitchen & Dining · ₹699-1599', growth: '+19%' },
    { name: 'Hand-Block Printed Cushions', trend: 67, meta: 'Textiles · ₹499-999', growth: '+26%' },
  ],
  office: [
    { name: 'Bamboo Laptop Stand (Adjustable)', trend: 93, meta: 'Office · ₹1299-2499', growth: '+48%' },
    { name: 'Wooden Desk Organizer', trend: 87, meta: 'Office · ₹999-1999', growth: '+35%' },
    { name: 'Cork Desk Mat / Pad', trend: 83, meta: 'WFH Accessories · ₹599-1299', growth: '+42%' },
    { name: 'Ergonomic Lumbar Cushion', trend: 80, meta: 'Office Health · ₹799-1999', growth: '+27%' },
    { name: 'USB-C Desk Hub / Dock', trend: 76, meta: 'Tech Accessories · ₹1499-3499', growth: '+31%' },
    { name: 'Blue Light Blocking Glasses', trend: 73, meta: 'Eye Care · ₹499-1299', growth: '+20%' },
    { name: 'Noise Cancelling Ear Plugs', trend: 69, meta: 'Focus & Wellness · ₹299-799', growth: '+16%' },
    { name: 'Motivational Desk Calendar', trend: 65, meta: 'Stationery · ₹299-599', growth: '+11%' },
  ],
  lifestyle: [
    { name: 'Cork Yoga Mat (Premium)', trend: 90, meta: 'Fitness · ₹1999-3999', growth: '+37%' },
    { name: 'Insulated Stainless Bottle', trend: 86, meta: 'Travel · ₹699-1499', growth: '+25%' },
    { name: 'Natural Linen Tote Bag', trend: 82, meta: 'Fashion · ₹499-999', growth: '+30%' },
    { name: 'Handmade Seed Paper Diary', trend: 79, meta: 'Gifts · ₹399-799', growth: '+22%' },
    { name: 'Copper Tongue Cleaner', trend: 75, meta: 'Wellness · ₹149-349', growth: '+18%' },
    { name: 'Neem Wood Comb Set', trend: 72, meta: 'Personal Care · ₹249-599', growth: '+15%' },
    { name: 'Organic Cotton Face Mask', trend: 68, meta: 'Personal Care · ₹199-499', growth: '+12%' },
    { name: 'Bamboo Sunglasses', trend: 64, meta: 'Fashion Accessories · ₹699-1499', growth: '+20%' },
  ],
  seasonal: [
    { name: 'Diwali Gift Hamper (Eco)', trend: 95, meta: 'Gifting · ₹999-2999', growth: '+68%' },
    { name: 'Rakhi Gift Box (Sustainable)', trend: 88, meta: 'Gifting · ₹599-1499', growth: '+55%' },
    { name: 'Christmas Decoration Set', trend: 84, meta: 'Festive · ₹499-1299', growth: '+42%' },
    { name: 'Holi Natural Colors Pack', trend: 80, meta: 'Festive · ₹299-699', growth: '+60%' },
    { name: 'Teacher Day Gift Kit', trend: 76, meta: 'Gifting · ₹399-899', growth: '+38%' },
    { name: 'New Year Planner + Seeds', trend: 72, meta: 'Stationery · ₹499-999', growth: '+30%' },
    { name: 'Valentine's Eco Gift Box', trend: 69, meta: 'Gifting · ₹699-1799', growth: '+45%' },
    { name: 'Monsoon Wellness Kit', trend: 65, meta: 'Health · ₹599-1299', growth: '+22%' },
  ]
};

function renderTrendingProducts(category) {
  const container = document.getElementById('trendContent');
  if (!container) return;

  const items = TRENDING_DATA[category] || TRENDING_DATA.eco;

  container.innerHTML = items.map((item, i) => `
    <div class="trend-item animate-slide-up" style="animation-delay: ${i * 50}ms;" onclick="document.getElementById('aiProductInput').value='${item.name.replace(/'/g, "\\'")}'; analyzeProduct();">
      <div class="trend-rank">${i + 1}</div>
      <div class="trend-info">
        <div class="trend-name">${item.name}</div>
        <div class="trend-meta">${item.meta}</div>
      </div>
      <div class="trend-score">
        <div class="trend-bar">
          <div class="trend-bar-fill" style="width: ${item.trend}%;"></div>
        </div>
        <div class="trend-percentage">${item.growth}</div>
      </div>
    </div>
  `).join('');
}


// ─── ADS SPY: Premium Tools Directory ──────────────────
const PREMIUM_TOOLS = [
  {
    name: 'Minea',
    icon: '🎯',
    iconBg: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(99, 102, 241, 0.05))',
    description: 'All-in-one ad spy + product research. Tracks millions of ads across Facebook, Instagram, Pinterest, and TikTok. One-click Shopify import.',
    price: '$49/mo',
    tags: ['All-in-One', 'Shopify Import', 'AI Insights'],
    tagTypes: ['', 'tag-success', 'tag-accent'],
    url: 'https://minea.com',
    india: true,
    recommended: true
  },
  {
    name: 'BigSpy',
    icon: '👁️',
    iconBg: 'linear-gradient(135deg, rgba(6, 182, 212, 0.15), rgba(6, 182, 212, 0.05))',
    description: '1 billion+ ads database across 9 platforms. Budget-friendly with a generous free tier. Great for validating niches.',
    price: 'Free tier / $9/mo+',
    tags: ['Budget-Friendly', 'Huge Database', 'Free Tier'],
    tagTypes: ['tag-success', '', 'tag-warning'],
    url: 'https://bigspy.com',
    india: true,
    recommended: false
  },
  {
    name: 'PowerAdSpy',
    icon: '⚡',
    iconBg: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(245, 158, 11, 0.05))',
    description: 'Multi-network spy covering Facebook, Google, YouTube, Reddit, and native ads. Strong filtering for ecommerce ads.',
    price: '$49/mo',
    tags: ['Multi-Network', 'Google Ads', 'YouTube'],
    tagTypes: ['', 'tag-accent', 'tag-warning'],
    url: 'https://poweradspy.com',
    india: true,
    recommended: false
  },
  {
    name: 'Sell The Trend',
    icon: '📈',
    iconBg: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(16, 185, 129, 0.05))',
    description: 'Winning product discovery with NEXUS AI. Analyzes AliExpress, Amazon, Shopify stores to find trending products.',
    price: '$39/mo',
    tags: ['Product Research', 'AI-Powered', 'Store Analytics'],
    tagTypes: ['tag-success', 'tag-accent', ''],
    url: 'https://sellthetrend.com',
    india: true,
    recommended: false
  },
  {
    name: 'PiPiAds',
    icon: '🎵',
    iconBg: 'linear-gradient(135deg, rgba(239, 68, 68, 0.15), rgba(239, 68, 68, 0.05))',
    description: 'Dominates TikTok ad intelligence. Granular TikTok-specific filters for music, engagement, and ad duration.',
    price: '$77/mo',
    tags: ['TikTok Only', 'Deep Analytics'],
    tagTypes: ['tag-danger', ''],
    url: 'https://pipiads.com',
    india: false,
    recommended: false
  },
  {
    name: 'Kalodata',
    icon: '📊',
    iconBg: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(6, 182, 212, 0.05))',
    description: 'TikTok Commerce intelligence — tracks what\'s actually selling on TikTok Shop. Shows real sales data and creator performance.',
    price: '$19/mo+',
    tags: ['TikTok Shop', 'Sales Data', 'Creator Stats'],
    tagTypes: ['tag-danger', 'tag-success', ''],
    url: 'https://kalodata.com',
    india: false,
    recommended: false
  }
];

function renderPremiumTools() {
  const grid = document.getElementById('toolsGrid');
  if (!grid) return;

  grid.innerHTML = PREMIUM_TOOLS.map(tool => `
    <div class="platform-card ${tool.recommended ? 'stg-card-accent' : ''}">
      ${tool.recommended ? '<div style="position:absolute; top: var(--space-md); right: var(--space-md);"><span class="tag tag-success">⭐ Recommended</span></div>' : ''}
      <div class="platform-card-header">
        <div class="platform-card-icon" style="background: ${tool.iconBg};">${tool.icon}</div>
        <div>
          <div class="platform-card-title">${tool.name}</div>
          <div class="platform-card-subtitle">${tool.india ? '🇮🇳 Works for India' : '⚠️ TikTok banned in India'}</div>
        </div>
      </div>
      <div class="platform-card-body">${tool.description}</div>
      <div class="platform-card-tags">
        ${tool.tags.map((tag, i) => `<span class="tag ${tool.tagTypes[i] || ''}">${tag}</span>`).join('')}
      </div>
      <div class="platform-card-footer">
        <span class="price-tag">${tool.price}</span>
        <a href="${tool.url}" target="_blank" class="btn btn-outline btn-sm">Visit →</a>
      </div>
    </div>
  `).join('');
}


// ─── ADS SPY: Free Tools ───────────────────────────────
const FREE_TOOLS = [
  {
    name: 'Meta Ad Library',
    icon: '📘',
    description: 'Official Facebook/Instagram ad transparency tool. See every active ad from any brand — free and unfiltered.',
    url: 'https://www.facebook.com/ads/library/?active_status=all&ad_type=all&country=IN',
    tags: ['Free', 'Official', 'Essential']
  },
  {
    name: 'TikTok Creative Center',
    icon: '🎵',
    description: 'Find viral ad formats, trending hashtags, and music. Useful for creative inspiration even though TikTok is banned in India.',
    url: 'https://ads.tiktok.com/business/creativecenter/inspiration/topads/pc/en',
    tags: ['Free', 'Creative Ideas']
  },
  {
    name: 'Google Trends',
    icon: '📊',
    description: 'Validate whether a product is trending up or dying. Compare multiple products. Essential for seasonal timing.',
    url: 'https://trends.google.com/trends/explore?geo=IN',
    tags: ['Free', 'Trend Validation']
  },
  {
    name: 'Google Ads Transparency',
    icon: '🔎',
    description: 'See all Google Ads running from any advertiser. Filter by region (India) to see what competitors bid on.',
    url: 'https://adstransparency.google.com/?region=IN',
    tags: ['Free', 'Google Ads']
  },
  {
    name: 'Amazon Movers & Shakers',
    icon: '📦',
    description: 'Products with biggest sales rank jumps in the last 24 hours on Amazon India. Real-time demand signals.',
    url: 'https://www.amazon.in/gp/movers-and-shakers',
    tags: ['Free', 'Real-time']
  },
  {
    name: 'Facebook Audience Insights',
    icon: '👥',
    description: 'Understand your target audience demographics, interests, and behaviors for Indian users. Critical for ad targeting.',
    url: 'https://www.facebook.com/business/insights/tools/audience-insights',
    tags: ['Free', 'Targeting']
  }
];

function renderFreeTools() {
  const grid = document.getElementById('freeToolsGrid');
  if (!grid) return;

  grid.innerHTML = FREE_TOOLS.map(tool => `
    <div class="platform-card" onclick="window.open('${tool.url}', '_blank')" style="cursor: pointer;">
      <div class="platform-card-header">
        <div class="platform-card-icon" style="background: var(--bg-tertiary); font-size: 1.5rem;">${tool.icon}</div>
        <div>
          <div class="platform-card-title">${tool.name}</div>
        </div>
      </div>
      <div class="platform-card-body">${tool.description}</div>
      <div class="platform-card-tags">
        ${tool.tags.map(tag => `<span class="tag tag-success">${tag}</span>`).join('')}
      </div>
    </div>
  `).join('');
}


// ─── PLATFORMS HUB: Render Platform Cards ──────────────
const PLATFORM_DATA = {
  dropshipping: [
    {
      name: 'Snazzyway',
      icon: '🏷️',
      iconBg: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(99, 102, 241, 0.05))',
      subtitle: 'Brand-first dropshipping',
      description: 'India\'s top dropshipping platform for brand building. Better margins than Roposo Clout, faster COD payouts, and white-label packaging. Focuses on fashion, beauty, and lifestyle.',
      tags: ['COD Support', 'Shopify App', 'White-Label'],
      tagTypes: ['tag-success', 'tag-accent', ''],
      price: 'Free to start',
      url: 'https://snazzyway.com',
      recommended: true
    },
    {
      name: 'Dropdash',
      icon: '🚀',
      iconBg: 'linear-gradient(135deg, rgba(6, 182, 212, 0.15), rgba(6, 182, 212, 0.05))',
      subtitle: 'Local Indian suppliers',
      description: 'Wide product catalog from verified Indian suppliers. Strong emphasis on fast domestic shipping (2-5 days). Good for home, kitchen, and lifestyle products.',
      tags: ['Indian Suppliers', 'Fast Shipping', 'Wide Catalog'],
      tagTypes: ['tag-success', '', 'tag-accent'],
      price: 'Free tier available',
      url: 'https://dropdash.in',
      recommended: false
    },
    {
      name: 'Deodap',
      icon: '📦',
      iconBg: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(245, 158, 11, 0.05))',
      subtitle: 'Budget wholesale dropshipping',
      description: 'Massive variety of wholesale products at rock-bottom prices. Best for sellers who want the widest catalog. Quality can vary — QC important.',
      tags: ['Budget', 'Massive Catalog', 'Low MOQ'],
      tagTypes: ['tag-warning', '', 'tag-success'],
      price: 'Free + per order',
      url: 'https://deodap.com',
      recommended: false
    },
    {
      name: 'Glowroad',
      icon: '✨',
      iconBg: 'linear-gradient(135deg, rgba(239, 68, 68, 0.15), rgba(239, 68, 68, 0.05))',
      subtitle: 'Social selling + reselling',
      description: 'Reselling platform popular with home-based sellers. Share products on WhatsApp/social media and earn margins. Built-in logistics.',
      tags: ['Social Selling', 'WhatsApp', 'No Investment'],
      tagTypes: ['', 'tag-success', 'tag-accent'],
      price: 'Free',
      url: 'https://glowroad.com',
      recommended: false
    }
  ],
  influencer: [
    {
      name: 'Reelax',
      icon: '🎬',
      iconBg: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(99, 102, 241, 0.05))',
      subtitle: 'Verified Indian creators',
      description: 'Massive, verified database of creators across 4,000+ Indian cities. Specifically built for the "Bharat" market with deep regional and vernacular coverage.',
      tags: ['4000+ Cities', 'Verified', 'Regional'],
      tagTypes: ['tag-success', 'tag-accent', ''],
      price: 'Plans from ₹5K/mo',
      url: 'https://reelax.co',
      recommended: true
    },
    {
      name: 'Fluencr',
      icon: '🤝',
      iconBg: 'linear-gradient(135deg, rgba(6, 182, 212, 0.15), rgba(6, 182, 212, 0.05))',
      subtitle: 'Direct brand-creator marketplace',
      description: 'Two-sided marketplace where brands post campaigns and creators apply. Reduces middlemen. Popular for beauty, fashion, and lifestyle.',
      tags: ['Marketplace', 'No Middlemen', 'Direct Connect'],
      tagTypes: ['', 'tag-success', 'tag-accent'],
      price: 'Free listing',
      url: 'https://fluencr.co',
      recommended: false
    },
    {
      name: 'Hobo.Video',
      icon: '🤖',
      iconBg: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(16, 185, 129, 0.05))',
      subtitle: 'AI-driven influencer + UGC',
      description: 'AI-powered platform for influencer marketing and UGC (User Generated Content). Great for brands wanting authentic, impact-driven campaigns.',
      tags: ['AI-Powered', 'UGC', 'Campaign Mgmt'],
      tagTypes: ['tag-accent', 'tag-success', ''],
      price: 'Custom pricing',
      url: 'https://hobo.video',
      recommended: false
    },
    {
      name: 'Plixxo',
      icon: '💄',
      iconBg: 'linear-gradient(135deg, rgba(239, 68, 68, 0.15), rgba(239, 68, 68, 0.05))',
      subtitle: 'Beauty & fashion influencers',
      description: 'Established platform by POPxo. Strong in beauty, fashion, and lifestyle categories. Large community of female creators and micro-influencers.',
      tags: ['Beauty', 'Fashion', 'Established'],
      tagTypes: ['tag-danger', '', 'tag-success'],
      price: 'Campaign-based',
      url: 'https://plixxo.com',
      recommended: false
    },
    {
      name: 'HypeAuditor',
      icon: '🔍',
      iconBg: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(245, 158, 11, 0.05))',
      subtitle: 'Analytics + fraud detection',
      description: 'Global platform for deep audience analytics and fake-follower detection. Essential for verifying creators before paying them. Works worldwide including India.',
      tags: ['Analytics', 'Fraud Check', 'Global'],
      tagTypes: ['tag-warning', 'tag-danger', ''],
      price: 'From $199/mo',
      url: 'https://hypeauditor.com',
      recommended: false
    }
  ],
  print: [
    {
      name: 'Qikink',
      icon: '👕',
      iconBg: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(99, 102, 241, 0.05))',
      subtitle: 'Print-on-demand leader (India)',
      description: 'India\'s top POD platform. Custom apparel, mugs, phone cases, and more. Integrates with Shopify and WooCommerce. Ships pan-India with COD.',
      tags: ['Shopify App', 'COD', 'Custom Merch'],
      tagTypes: ['tag-accent', 'tag-success', ''],
      price: 'Free + per order',
      url: 'https://qikink.com',
      recommended: true
    },
    {
      name: 'Printrove',
      icon: '🎨',
      iconBg: 'linear-gradient(135deg, rgba(6, 182, 212, 0.15), rgba(6, 182, 212, 0.05))',
      subtitle: 'Premium print-on-demand',
      description: 'Premium quality POD with focus on apparel. Direct Shopify integration, automated order fulfillment, and pan-India delivery.',
      tags: ['Premium Quality', 'Apparel Focus', 'Auto-Fulfillment'],
      tagTypes: ['tag-warning', '', 'tag-success'],
      price: 'Free + per order',
      url: 'https://printrove.com',
      recommended: false
    },
    {
      name: 'Blinkstore',
      icon: '⚡',
      iconBg: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(245, 158, 11, 0.05))',
      subtitle: 'Quick merch stores',
      description: 'Create your own merch store in minutes. Designed for influencers and creators. Good for branded merchandise and fan products.',
      tags: ['Quick Setup', 'Merch Store', 'Creator-Focused'],
      tagTypes: ['tag-success', '', 'tag-accent'],
      price: 'Free to start',
      url: 'https://blinkstore.in',
      recommended: false
    }
  ],
  social: [
    {
      name: 'Meesho',
      icon: '🛍️',
      iconBg: 'linear-gradient(135deg, rgba(239, 68, 68, 0.15), rgba(239, 68, 68, 0.05))',
      subtitle: 'Mass-market social reselling',
      description: 'India\'s largest social commerce platform. Zero investment reselling — share products on WhatsApp/Facebook, earn commission. Best for Tier 2-3 cities.',
      tags: ['Zero Investment', 'WhatsApp Selling', 'Tier 2-3'],
      tagTypes: ['tag-success', '', 'tag-warning'],
      price: 'Free',
      url: 'https://meesho.com',
      recommended: true
    },
    {
      name: 'Interakt (WhatsApp Commerce)',
      icon: '💬',
      iconBg: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(16, 185, 129, 0.05))',
      subtitle: 'WhatsApp Business API',
      description: 'Sell via WhatsApp with catalog, cart, and checkout. COD verification, automated order confirmations, and customer support — all in WhatsApp.',
      tags: ['WhatsApp API', 'COD Verify', 'Catalog'],
      tagTypes: ['tag-success', 'tag-accent', ''],
      price: 'From ₹999/mo',
      url: 'https://interakt.shop',
      recommended: false
    },
    {
      name: 'DukkanOnline',
      icon: '🏪',
      iconBg: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(99, 102, 241, 0.05))',
      subtitle: 'Quick online store builder',
      description: 'Build a simple online store in minutes. Share via WhatsApp link. No coding required. Great for small sellers just starting out.',
      tags: ['No-Code', 'WhatsApp Share', 'Quick Start'],
      tagTypes: ['tag-accent', 'tag-success', ''],
      price: 'Free / ₹499/mo',
      url: 'https://dukaan.io',
      recommended: false
    },
    {
      name: 'Instagram Shopping',
      icon: '📸',
      iconBg: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(245, 158, 11, 0.05))',
      subtitle: 'Native Instagram commerce',
      description: 'Tag products in your posts and stories. Customers tap to buy. Requires a business account and product catalog (can connect via Shopify).',
      tags: ['Visual Commerce', 'Tap to Buy', 'Stories'],
      tagTypes: ['tag-warning', '', 'tag-accent'],
      price: 'Free',
      url: 'https://business.instagram.com/shopping',
      recommended: false
    }
  ]
};

function renderPlatformCards() {
  Object.keys(PLATFORM_DATA).forEach(category => {
    const grid = document.getElementById(`${category}Grid`);
    if (!grid) return;

    grid.innerHTML = PLATFORM_DATA[category].map(platform => `
      <div class="platform-card ${platform.recommended ? 'stg-card-accent' : ''}">
        ${platform.recommended ? '<div style="position:absolute; top: var(--space-md); right: var(--space-md);"><span class="tag tag-success">⭐ Top Pick</span></div>' : ''}
        <div class="platform-card-header">
          <div class="platform-card-icon" style="background: ${platform.iconBg};">${platform.icon}</div>
          <div>
            <div class="platform-card-title">${platform.name}</div>
            <div class="platform-card-subtitle">${platform.subtitle}</div>
          </div>
        </div>
        <div class="platform-card-body">${platform.description}</div>
        <div class="platform-card-tags">
          ${platform.tags.map((tag, i) => `<span class="tag ${platform.tagTypes[i] || ''}">${tag}</span>`).join('')}
        </div>
        <div class="platform-card-footer">
          <span class="price-tag">${platform.price}</span>
          <a href="${platform.url}" target="_blank" class="btn btn-outline btn-sm">Visit →</a>
        </div>
      </div>
    `).join('');
  });
}


// ─── SHOPIFY GUIDE: Shopify Apps ───────────────────────
const SHOPIFY_APPS = [
  {
    name: 'Shiprocket',
    icon: '🚚',
    category: 'Shipping & Fulfillment',
    description: 'Multi-courier aggregator with auto AWB generation, tracking, COD reconciliation, and RTO management.',
    price: 'Free base + per shipment',
    priority: 'Essential'
  },
  {
    name: 'Razorpay / Shopify Payments',
    icon: '💳',
    category: 'Payments',
    description: 'UPI, cards, netbanking, wallets. Razorpay is the fallback if Shopify Payments India isn\'t available for your category.',
    price: '2% + GST per txn',
    priority: 'Essential'
  },
  {
    name: 'Interakt / WATI',
    icon: '💬',
    category: 'WhatsApp',
    description: 'WhatsApp Business API for order confirmations, COD verification, abandoned cart recovery, and customer support.',
    price: 'From ₹999/mo',
    priority: 'Essential'
  },
  {
    name: 'Judge.me',
    icon: '⭐',
    category: 'Reviews',
    description: 'Collect and display real customer reviews. Photo reviews, email requests, and SEO-friendly review snippets.',
    price: 'Free / $15/mo',
    priority: 'High'
  },
  {
    name: 'Plug in SEO',
    icon: '🔎',
    category: 'SEO',
    description: 'Auto-optimize product meta titles, descriptions, alt tags, and sitemaps. Finds and fixes SEO issues.',
    price: 'Free / $29/mo',
    priority: 'High'
  },
  {
    name: 'ReConvert',
    icon: '🔁',
    category: 'Upsell',
    description: 'Post-purchase upsells and thank-you page customization. Increase AOV by recommending complementary products after checkout.',
    price: 'From $4.99/mo',
    priority: 'Medium'
  },
  {
    name: 'Snazzyway / Dropdash',
    icon: '📦',
    category: 'Dropshipping',
    description: 'If using dropshipping, install the supplier app to sync products and auto-fulfill orders.',
    price: 'Free + per order',
    priority: 'If dropshipping'
  },
  {
    name: 'Qikink',
    icon: '👕',
    category: 'Print-on-Demand',
    description: 'Connect for custom branded merchandise. Designs print and ship automatically when customers order.',
    price: 'Free + per order',
    priority: 'If POD'
  }
];

function renderShopifyApps() {
  const grid = document.getElementById('shopifyAppsGrid');
  if (!grid) return;

  const priorityColors = {
    'Essential': 'tag-danger',
    'High': 'tag-warning',
    'Medium': 'tag-success',
    'If dropshipping': 'tag-accent',
    'If POD': 'tag-accent'
  };

  grid.innerHTML = SHOPIFY_APPS.map(app => `
    <div class="platform-card">
      <div class="platform-card-header">
        <div class="platform-card-icon" style="background: var(--bg-tertiary); font-size: 1.5rem;">${app.icon}</div>
        <div>
          <div class="platform-card-title">${app.name}</div>
          <div class="platform-card-subtitle">${app.category}</div>
        </div>
      </div>
      <div class="platform-card-body">${app.description}</div>
      <div class="platform-card-footer">
        <span class="price-tag">${app.price}</span>
        <span class="tag ${priorityColors[app.priority] || ''}">${app.priority}</span>
      </div>
    </div>
  `).join('');
}
