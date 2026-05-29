import { Order, Category } from "@/types";

export const TENANT_ID = "demo";

export const mockOrders: Order[] = [
  {
    id: "ord-1",
    table: "Mesa 3",
    status: "PENDING",
    createdAt: new Date(Date.now() - 5 * 60000).toISOString(),
    items: [
      {
        id: "oi-1",
        quantity: 2,
        product: { id: "p-1", name: "Cappuccino", price: 1800 },
      },
      {
        id: "oi-2",
        quantity: 1,
        product: { id: "p-5", name: "Sanguche de jamón y queso", price: 3200 },
      },
    ],
  },
  {
    id: "ord-2",
    table: "Mesa 7",
    status: "PENDING",
    createdAt: new Date(Date.now() - 2 * 60000).toISOString(),
    items: [
      {
        id: "oi-3",
        quantity: 3,
        product: { id: "p-2", name: "Latte", price: 1900 },
      },
    ],
  },
  {
    id: "ord-3",
    table: "Mesa 1",
    status: "IN_PROGRESS",
    createdAt: new Date(Date.now() - 12 * 60000).toISOString(),
    items: [
      {
        id: "oi-4",
        quantity: 1,
        product: { id: "p-7", name: "Brownie con helado", price: 2800 },
      },
      {
        id: "oi-5",
        quantity: 2,
        product: { id: "p-8", name: "Cheesecake de frutos rojos", price: 3000 },
      },
    ],
  },
  {
    id: "ord-4",
    table: "Mesa 5",
    status: "READY",
    createdAt: new Date(Date.now() - 20 * 60000).toISOString(),
    items: [
      {
        id: "oi-6",
        quantity: 1,
        product: { id: "p-6", name: "Club sanguche", price: 4100 },
      },
    ],
  },
];

export const mockCategories: Category[] = [
  {
    id: "cat-1",
    name: "Cafetería",
    position: 0,
    products: [
      {
        id: "p-1",
        name: "Cappuccino",
        description: "Espresso con leche vaporizada",
        price: 1800,
        available: true,
        position: 0,
        categoryId: "cat-1",
        imageUrl:
          "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&q=80",
      },
      {
        id: "p-2",
        name: "Latte",
        description: "Espresso suave con mucha leche",
        price: 1900,
        available: true,
        position: 1,
        categoryId: "cat-1",
        imageUrl:
          "https://images.unsplash.com/photo-1561047029-3000c68339ca?w=400&q=80",
      },
      {
        id: "p-4",
        name: "Frappé de caramelo",
        description: "Café frío blendado con caramelo",
        price: 2400,
        available: false,
        position: 2,
        categoryId: "cat-1",
      },
    ],
  },
  {
    id: "cat-2",
    name: "Sanguches",
    position: 1,
    products: [
      {
        id: "p-5",
        name: "Sanguche de jamón y queso",
        description: "Jamón cocido, queso cremoso, pan brioche",
        price: 3200,
        available: true,
        position: 0,
        categoryId: "cat-2",
      },
      {
        id: "p-6",
        name: "Club sanguche",
        description: "Triple de pollo, panceta, lechuga y tomate",
        price: 4100,
        available: true,
        position: 1,
        categoryId: "cat-2",
      },
    ],
  },
];
