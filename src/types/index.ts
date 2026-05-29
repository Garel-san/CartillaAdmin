export type OrderStatus = "PENDING" | "IN_PROGRESS" | "READY" | "CANCELLED";

export interface OrderItem {
  id: string;
  quantity: number;
  note?: string;
  product: {
    id: string;
    name: string;
    price: number;
  };
}

export interface Order {
  id: string;
  table?: string;
  status: OrderStatus;
  createdAt: string;
  items: OrderItem[];
}

export interface Category {
  id: string;
  name: string;
  position: number;
  products: Product[];
}

export interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  imageUrl?: string;
  available: boolean;
  position: number;
  categoryId: string;
}
