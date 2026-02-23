// Shipping Address Type
export interface ShippingAddress {
  details: string;
  phone: string;
  city: string;
}

// User in Order Type
export interface OrderUser {
  _id: string;
  name: string;
  email: string;
  phone: string;
}

// Subcategory Type
export interface Subcategory {
  _id: string;
  name: string;
  slug: string;
  category: string;
}

// Category Type
export interface ProductCategory {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

// Brand Type
export interface Brand {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

// Product Type
export interface OrderProduct {
  _id: string;
  title: string;
  imageCover: string;
  ratingsAverage: number;
  ratingsQuantity: number;
  subcategory: Subcategory[];
  category: ProductCategory;
  brand: Brand;
  id: string;
}

// Cart Item in Order Type
export interface OrderCartItem {
  _id: string;
  count: number;
  product: OrderProduct;
  price: number;
}

// Payment Method Type
  export type paymentMethodType = "cash" | "card";
// Order Type
export interface Order {
  _id: string;
  user: OrderUser;
  cartItems: OrderCartItem[];
  shippingAddress: ShippingAddress;
  taxPrice: number;
  shippingPrice: number;
  totalOrderPrice: number;
  paymentMethodType: paymentMethodType;
  isPaid: boolean;
  isDelivered: boolean;
  paidAt?: string;
  createdAt: string;
  updatedAt: string;
  id: number;
  __v: number;
}

// Orders Response Type (array of orders)
export type OrdersResponse = Order[];
