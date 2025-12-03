export interface Product {
  id: string;
  category_id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  image_url: string;
  images?: string[];
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  created_at: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  created_at: string;
}

export interface Order {
  id: string;
  user_id: string;
  status: "pending" | "processing" | "shipped" | "delivered";
  total: number;
  shipping_address: ShippingAddress;
  created_at: string;
}

export interface ShippingAddress {
  full_name: string;
  address: string;
  city: string;
  postal_code: string;
  phone: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  price: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  image_url?: string;
  is_active: boolean;
  created_at: string;
}

export interface Admin {
  id: string;
  user_id: string;
  email: string;
  created_at: string;
}
