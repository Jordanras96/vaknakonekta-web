// Database types
export interface Product {
  id: string
  name: string
  description: string
  price: number
  image_url: string
  category_id: string
  stock_quantity: number
  is_available: boolean
  rating: number
  created_at: string
  updated_at: string
}

export interface Category {
  id: string
  name: string
  description?: string
  image_url?: string
  created_at: string
}

export interface User {
  id: string
  email: string
  full_name: string
  phone?: string
  address?: string
  city?: string
  region?: string
  postal_code?: string
  created_at: string
}

export interface Order {
  id: string
  user_id?: string
  customer_name: string
  customer_email: string
  customer_phone: string
  customer_address: string
  customer_city: string
  customer_region: string
  customer_postal_code: string
  total_amount: number
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled'
  payment_method: 'bank_transfer' | 'mobile_money' | 'cash_on_delivery'
  created_at: string
  updated_at: string
}

export interface OrderItem {
  id: string
  order_id: string
  product_id: string
  quantity: number
  price: number
  product_name: string
  product_image_url: string
}

export interface BlogPost {
  id: string
  title: string
  content: string
  excerpt: string
  image_url: string
  author: string
  published_at: string
  created_at: string
  updated_at: string
}

export interface Testimonial {
  id: string
  name: string
  position: string
  content: string
  image_url: string
  rating: number
  created_at: string
}

export interface NewsletterSubscription {
  id: string
  email: string
  subscribed_at: string
}

// Cart types (client-side)
export interface CartItem {
  product: Product
  quantity: number
}

export interface Cart {
  items: CartItem[]
  total: number
}