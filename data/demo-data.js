const DEMO_ORDERS = [
  // === Coconut Shell Bowl Set (productId: 4) — 3 orders, multi-channel ===
  {
    id: "EV-2026-101",
    date: "2026-06-25T10:30:00Z",
    customer: "Amit Sharma",
    city: "Mumbai",
    channel: "tinyexports",
    fulfillmentMode: "dropship",
    items: [
      { productId: 4, name: "Coconut Shell Bowl Set", qty: 1, price: 1199, cost: 380 }
    ],
    amount: 1199,
    paymentMethod: "UPI",
    status: "Delivered",
    shippingCost: 65,
    packagingCost: 35
  },
  {
    id: "EV-2026-108",
    date: "2026-06-29T16:10:00Z",
    customer: "Meena Iyer",
    city: "Chennai",
    channel: "amazon",
    fulfillmentMode: "dropship",
    items: [
      { productId: 4, name: "Coconut Shell Bowl Set", qty: 1, price: 1199, cost: 380 }
    ],
    amount: 1199,
    paymentMethod: "Prepaid",
    status: "Delivered",
    shippingCost: 0,
    packagingCost: 0
  },
  {
    id: "EV-2026-114",
    date: "2026-07-04T11:00:00Z",
    customer: "Suresh Nair",
    city: "Kochi",
    channel: "flipkart",
    fulfillmentMode: "dropship",
    items: [
      { productId: 4, name: "Coconut Shell Bowl Set", qty: 2, price: 1199, cost: 380 }
    ],
    amount: 2398,
    paymentMethod: "Prepaid",
    status: "Shipped",
    shippingCost: 0,
    packagingCost: 0
  },

  // === Bamboo Laptop Stand (productId: 10) — 3 orders, multi-channel ===
  {
    id: "EV-2026-102",
    date: "2026-06-25T11:45:00Z",
    customer: "Sneha Patel",
    city: "Ahmedabad",
    channel: "amazon",
    fulfillmentMode: "dropship",
    items: [
      { productId: 10, name: "Bamboo Laptop Stand", qty: 1, price: 2199, cost: 780 }
    ],
    amount: 2199,
    paymentMethod: "Prepaid",
    status: "Delivered",
    shippingCost: 0,
    packagingCost: 0
  },
  {
    id: "EV-2026-109",
    date: "2026-06-30T09:30:00Z",
    customer: "Arjun Mehta",
    city: "Pune",
    channel: "tinyexports",
    fulfillmentMode: "dropship",
    items: [
      { productId: 10, name: "Bamboo Laptop Stand", qty: 1, price: 2199, cost: 780 }
    ],
    amount: 2199,
    paymentMethod: "UPI",
    status: "Delivered",
    shippingCost: 70,
    packagingCost: 45
  },
  {
    id: "EV-2026-115",
    date: "2026-07-05T14:20:00Z",
    customer: "Kavita Rao",
    city: "Bangalore",
    channel: "flipkart",
    fulfillmentMode: "dropship",
    items: [
      { productId: 10, name: "Bamboo Laptop Stand", qty: 1, price: 2199, cost: 780 }
    ],
    amount: 2199,
    paymentMethod: "Prepaid",
    status: "Shipped",
    shippingCost: 0,
    packagingCost: 0
  },

  // === Cork Yoga Mat (productId: 5) — 2 orders ===
  {
    id: "EV-2026-103",
    date: "2026-06-26T09:15:00Z",
    customer: "Rajeev Kumar",
    city: "Delhi",
    channel: "flipkart",
    fulfillmentMode: "dropship",
    items: [
      { productId: 5, name: "Cork Yoga Mat", qty: 1, price: 2999, cost: 1200 }
    ],
    amount: 2999,
    paymentMethod: "Prepaid",
    status: "Delivered",
    shippingCost: 0,
    packagingCost: 0
  },
  {
    id: "EV-2026-112",
    date: "2026-07-02T08:45:00Z",
    customer: "Nisha Gupta",
    city: "Jaipur",
    channel: "amazon",
    fulfillmentMode: "dropship",
    items: [
      { productId: 5, name: "Cork Yoga Mat", qty: 1, price: 2999, cost: 1200 }
    ],
    amount: 2999,
    paymentMethod: "Prepaid",
    status: "Sent to Supplier",
    shippingCost: 0,
    packagingCost: 0
  },

  // === Bamboo Cutlery Travel Set (productId: 1) — 3 orders, good velocity ===
  {
    id: "EV-2026-104",
    date: "2026-06-27T14:20:00Z",
    customer: "Priya Singh",
    city: "Bangalore",
    channel: "tinyexports",
    fulfillmentMode: "dropship",
    items: [
      { productId: 1, name: "Bamboo Cutlery Travel Set", qty: 2, price: 899, cost: 280 }
    ],
    amount: 1798,
    paymentMethod: "COD",
    status: "Delivered",
    shippingCost: 80,
    packagingCost: 40
  },
  {
    id: "EV-2026-110",
    date: "2026-07-01T10:00:00Z",
    customer: "Rohit Verma",
    city: "Lucknow",
    channel: "amazon",
    fulfillmentMode: "dropship",
    items: [
      { productId: 1, name: "Bamboo Cutlery Travel Set", qty: 1, price: 899, cost: 280 }
    ],
    amount: 899,
    paymentMethod: "Prepaid",
    status: "Delivered",
    shippingCost: 0,
    packagingCost: 0
  },
  {
    id: "EV-2026-113",
    date: "2026-07-03T17:30:00Z",
    customer: "Ananya Das",
    city: "Kolkata",
    channel: "flipkart",
    fulfillmentMode: "dropship",
    items: [
      { productId: 1, name: "Bamboo Cutlery Travel Set", qty: 1, price: 899, cost: 280 }
    ],
    amount: 899,
    paymentMethod: "Prepaid",
    status: "Confirmed",
    shippingCost: 0,
    packagingCost: 0
  },

  // === Recycled Glass Terrarium (productId: 8) — 2 orders ===
  {
    id: "EV-2026-105",
    date: "2026-06-28T08:05:00Z",
    customer: "Vikram Reddy",
    city: "Hyderabad",
    channel: "amazon",
    fulfillmentMode: "dropship",
    items: [
      { productId: 8, name: "Recycled Glass Terrarium", qty: 1, price: 1899, cost: 720 }
    ],
    amount: 1899,
    paymentMethod: "Prepaid",
    status: "Delivered",
    shippingCost: 0,
    packagingCost: 0
  },
  {
    id: "EV-2026-111",
    date: "2026-07-01T15:45:00Z",
    customer: "Deepa Joshi",
    city: "Indore",
    channel: "tinyexports",
    fulfillmentMode: "dropship",
    items: [
      { productId: 8, name: "Recycled Glass Terrarium", qty: 1, price: 1899, cost: 720 }
    ],
    amount: 1899,
    paymentMethod: "UPI",
    status: "Pending",
    shippingCost: 75,
    packagingCost: 50
  },

  // === Natural Loofah Sponge (productId: 12) — low price, low margin test ===
  {
    id: "EV-2026-106",
    date: "2026-06-28T12:30:00Z",
    customer: "Pooja Thakur",
    city: "Nagpur",
    channel: "tinyexports",
    fulfillmentMode: "dropship",
    items: [
      { productId: 12, name: "Natural Loofah Sponge 6-Pack", qty: 1, price: 449, cost: 150 }
    ],
    amount: 449,
    paymentMethod: "UPI",
    status: "Delivered",
    shippingCost: 60,
    packagingCost: 25
  },

  // === Beeswax Food Wraps (productId: 9) — 1 order ===
  {
    id: "EV-2026-107",
    date: "2026-06-29T09:00:00Z",
    customer: "Sanjay Mishra",
    city: "Patna",
    channel: "flipkart",
    fulfillmentMode: "dropship",
    items: [
      { productId: 9, name: "Beeswax Food Wraps Set", qty: 1, price: 799, cost: 250 }
    ],
    amount: 799,
    paymentMethod: "COD",
    status: "Delivered",
    shippingCost: 0,
    packagingCost: 0
  }
];

function initializeDemoData() {
  // Always refresh demo data so new orders are picked up
  localStorage.setItem('tinyexports_orders', JSON.stringify(DEMO_ORDERS));
}

// Call on load
initializeDemoData();
