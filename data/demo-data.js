const DEMO_ORDERS = [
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
    status: "Shipped",
    shippingCost: 0,
    packagingCost: 0
  },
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
    status: "Sent to Supplier",
    shippingCost: 0,
    packagingCost: 0
  },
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
    status: "Confirmed",
    shippingCost: 80,
    packagingCost: 40
  },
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
    status: "Pending",
    shippingCost: 0,
    packagingCost: 0
  }
];

function initializeDemoData() {
  if (!localStorage.getItem('tinyexports_orders')) {
    localStorage.setItem('tinyexports_orders', JSON.stringify(DEMO_ORDERS));
  }
}

// Call on load
initializeDemoData();
