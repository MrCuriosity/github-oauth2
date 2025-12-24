import type { Product } from "./types";

/**
 * Mock 产品数据
 */
export function getMockProducts(): Product[] {
  return [
    {
      id: 1,
      name: "laptop",
      title: "MacBook Pro 16",
      price: 2499,
      description: "Powerful laptop for professionals with M3 chip",
    },
    {
      id: 2,
      name: "phone",
      title: "iPhone 15 Pro",
      price: 999,
      description: "Latest iPhone with titanium design",
    },
    {
      id: 3,
      name: "tablet",
      title: "iPad Air",
      price: 599,
      description: "Versatile tablet for work and play",
    },
    {
      id: 4,
      name: "headphones",
      title: "AirPods Pro",
      price: 249,
      description: "Premium wireless earbuds with noise cancellation",
    },
    {
      id: 5,
      name: "watch",
      title: "Apple Watch Series 9",
      price: 399,
      description: "Advanced smartwatch with health tracking",
    },
    {
      id: 6,
      name: "keyboard",
      title: "Mechanical Keyboard",
      price: 129,
      description: "RGB mechanical keyboard for gaming",
    },
    {
      id: 7,
      name: "mouse",
      title: "Wireless Mouse",
      price: 79,
      description: "Ergonomic wireless mouse with precision tracking",
    },
    {
      id: 8,
      name: "monitor",
      title: "4K Display Monitor",
      price: 599,
      description: "27-inch 4K monitor with HDR support",
    },
    {
      id: 9,
      name: "speaker",
      title: "Smart Speaker",
      price: 99,
      description: "Voice-controlled smart speaker with premium sound",
    },
    {
      id: 10,
      name: "camera",
      title: "DSLR Camera",
      price: 1299,
      description: "Professional DSLR camera with 24MP sensor",
    },
  ];
}
