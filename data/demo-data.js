const DEMO_ORDERS = [
  {
    "id": "EV-2026-101",
    "date": "2026-06-25T10:30:00Z",
    "customer": "Amit Sharma",
    "city": "Mumbai",
    "channel": "inovistics",
    "fulfillmentMode": "dropship",
    "items": [
      {
        "productId": 2,
        "name": "Double Wall Insulated Stainless Steel Water Bottle (1000 ML)",
        "qty": 1,
        "price": 1199,
        "cost": 586.63
      }
    ],
    "amount": 1199,
    "paymentMethod": "UPI",
    "status": "Delivered",
    "shippingCost": 65,
    "packagingCost": 35
  },
  {
    "id": "EV-2026-108",
    "date": "2026-06-29T16:10:00Z",
    "customer": "Meena Iyer",
    "city": "Chennai",
    "channel": "amazon",
    "fulfillmentMode": "dropship",
    "items": [
      {
        "productId": 2,
        "name": "Double Wall Insulated Stainless Steel Water Bottle (1000 ML)",
        "qty": 1,
        "price": 1199,
        "cost": 586.63
      }
    ],
    "amount": 1199,
    "paymentMethod": "Prepaid",
    "status": "Delivered",
    "shippingCost": 0,
    "packagingCost": 0
  },
  {
    "id": "EV-2026-114",
    "date": "2026-07-04T11:00:00Z",
    "customer": "Suresh Nair",
    "city": "Kochi",
    "channel": "flipkart",
    "fulfillmentMode": "dropship",
    "items": [
      {
        "productId": 2,
        "name": "Double Wall Insulated Stainless Steel Water Bottle (1000 ML)",
        "qty": 2,
        "price": 1199,
        "cost": 586.63
      }
    ],
    "amount": 2398,
    "paymentMethod": "Prepaid",
    "status": "Shipped",
    "shippingCost": 0,
    "packagingCost": 0
  },
  {
    "id": "EV-2026-102",
    "date": "2026-06-25T11:45:00Z",
    "customer": "Sneha Patel",
    "city": "Ahmedabad",
    "channel": "amazon",
    "fulfillmentMode": "dropship",
    "items": [
      {
        "productId": 7,
        "name": "Smart Ambient Jellyfish Lava Lamp",
        "qty": 1,
        "price": 1599,
        "cost": 773.33
      }
    ],
    "amount": 1599,
    "paymentMethod": "Prepaid",
    "status": "Delivered",
    "shippingCost": 0,
    "packagingCost": 0
  },
  {
    "id": "EV-2026-109",
    "date": "2026-06-30T09:30:00Z",
    "customer": "Arjun Mehta",
    "city": "Pune",
    "channel": "inovistics",
    "fulfillmentMode": "dropship",
    "items": [
      {
        "productId": 7,
        "name": "Smart Ambient Jellyfish Lava Lamp",
        "qty": 1,
        "price": 1599,
        "cost": 773.33
      }
    ],
    "amount": 1599,
    "paymentMethod": "UPI",
    "status": "Delivered",
    "shippingCost": 70,
    "packagingCost": 45
  },
  {
    "id": "EV-2026-115",
    "date": "2026-07-05T14:20:00Z",
    "customer": "Kavita Rao",
    "city": "Bangalore",
    "channel": "flipkart",
    "fulfillmentMode": "dropship",
    "items": [
      {
        "productId": 7,
        "name": "Smart Ambient Jellyfish Lava Lamp",
        "qty": 1,
        "price": 1599,
        "cost": 773.33
      }
    ],
    "amount": 1599,
    "paymentMethod": "Prepaid",
    "status": "Shipped",
    "shippingCost": 0,
    "packagingCost": 0
  },
  {
    "id": "EV-2026-103",
    "date": "2026-06-26T09:15:00Z",
    "customer": "Rajeev Kumar",
    "city": "Delhi",
    "channel": "flipkart",
    "fulfillmentMode": "dropship",
    "items": [
      {
        "productId": 3,
        "name": "9 in 1 Cordless Electric Spin Scrubber",
        "qty": 1,
        "price": 1499,
        "cost": 662.86
      }
    ],
    "amount": 1499,
    "paymentMethod": "Prepaid",
    "status": "Delivered",
    "shippingCost": 0,
    "packagingCost": 0
  },
  {
    "id": "EV-2026-112",
    "date": "2026-07-02T08:45:00Z",
    "customer": "Nisha Gupta",
    "city": "Jaipur",
    "channel": "amazon",
    "fulfillmentMode": "dropship",
    "items": [
      {
        "productId": 3,
        "name": "9 in 1 Cordless Electric Spin Scrubber",
        "qty": 1,
        "price": 1499,
        "cost": 662.86
      }
    ],
    "amount": 1499,
    "paymentMethod": "Prepaid",
    "status": "Sent to Supplier",
    "shippingCost": 0,
    "packagingCost": 0
  },
  {
    "id": "EV-2026-104",
    "date": "2026-06-27T14:20:00Z",
    "customer": "Priya Singh",
    "city": "Bangalore",
    "channel": "inovistics",
    "fulfillmentMode": "dropship",
    "items": [
      {
        "productId": 13,
        "name": "3 in 1 Foldable Wireless Charging Station",
        "qty": 2,
        "price": 899,
        "cost": 442.37
      }
    ],
    "amount": 1798,
    "paymentMethod": "COD",
    "status": "Delivered",
    "shippingCost": 80,
    "packagingCost": 40
  },
  {
    "id": "EV-2026-110",
    "date": "2026-07-01T10:00:00Z",
    "customer": "Rohit Verma",
    "city": "Lucknow",
    "channel": "amazon",
    "fulfillmentMode": "dropship",
    "items": [
      {
        "productId": 13,
        "name": "3 in 1 Foldable Wireless Charging Station",
        "qty": 1,
        "price": 899,
        "cost": 442.37
      }
    ],
    "amount": 899,
    "paymentMethod": "Prepaid",
    "status": "Delivered",
    "shippingCost": 0,
    "packagingCost": 0
  },
  {
    "id": "EV-2026-113",
    "date": "2026-07-03T17:30:00Z",
    "customer": "Ananya Das",
    "city": "Kolkata",
    "channel": "flipkart",
    "fulfillmentMode": "dropship",
    "items": [
      {
        "productId": 13,
        "name": "3 in 1 Foldable Wireless Charging Station",
        "qty": 1,
        "price": 899,
        "cost": 442.37
      }
    ],
    "amount": 899,
    "paymentMethod": "Prepaid",
    "status": "Confirmed",
    "shippingCost": 0,
    "packagingCost": 0
  },
  {
    "id": "EV-2026-105",
    "date": "2026-06-28T08:05:00Z",
    "customer": "Vikram Reddy",
    "city": "Hyderabad",
    "channel": "amazon",
    "fulfillmentMode": "dropship",
    "items": [
      {
        "productId": 8,
        "name": "Minimalist USB Charging Touch Table Lamp",
        "qty": 1,
        "price": 1499,
        "cost": 718.1
      }
    ],
    "amount": 1499,
    "paymentMethod": "Prepaid",
    "status": "Delivered",
    "shippingCost": 0,
    "packagingCost": 0
  },
  {
    "id": "EV-2026-111",
    "date": "2026-07-01T15:45:00Z",
    "customer": "Deepa Joshi",
    "city": "Indore",
    "channel": "inovistics",
    "fulfillmentMode": "dropship",
    "items": [
      {
        "productId": 8,
        "name": "Minimalist USB Charging Touch Table Lamp",
        "qty": 1,
        "price": 1499,
        "cost": 718.1
      }
    ],
    "amount": 1899,
    "paymentMethod": "UPI",
    "status": "Pending",
    "shippingCost": 75,
    "packagingCost": 50
  },
  {
    "id": "EV-2026-106",
    "date": "2026-06-28T12:30:00Z",
    "customer": "Pooja Thakur",
    "city": "Nagpur",
    "channel": "inovistics",
    "fulfillmentMode": "dropship",
    "items": [
      {
        "productId": 6,
        "name": "Dining Table Round Placemats Set (Cream, 4 Pcs)",
        "qty": 1,
        "price": 499,
        "cost": 206.44
      }
    ],
    "amount": 499,
    "paymentMethod": "UPI",
    "status": "Delivered",
    "shippingCost": 60,
    "packagingCost": 25
  },
  {
    "id": "EV-2026-107",
    "date": "2026-06-29T09:00:00Z",
    "customer": "Sanjay Mishra",
    "city": "Patna",
    "channel": "flipkart",
    "fulfillmentMode": "dropship",
    "items": [
      {
        "productId": 11,
        "name": "K9 Wireless Clip-on Mini Lapel Microphone",
        "qty": 1,
        "price": 999,
        "cost": 530.85
      }
    ],
    "amount": 999,
    "paymentMethod": "COD",
    "status": "Delivered",
    "shippingCost": 0,
    "packagingCost": 0
  }
];

function initializeDemoData() {
  localStorage.setItem('inovistics_orders', JSON.stringify(DEMO_ORDERS));
}

initializeDemoData();
