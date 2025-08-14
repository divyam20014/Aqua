
export interface Supplier {
  id: string;
  name: string;
  brands: Brand[];
  rating: number;
  deliveryTime: string; // e.g., "25-35 min"
  pincodes: string[];
  isVerified: boolean;
}

export interface Brand {
  id: string;
  name: 'Bisleri' | 'Kinley' | 'Local RO';
  price: number;
  stock: number;
  imageUrl: string;
}

export interface CartItem {
  supplierId: string;
  supplierName: string;
  brand: Brand;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  totalAmount: number;
  deliveryAddress: string;
  deliverySlot: string;
  status: 'Pending' | 'Confirmed' | 'Out for Delivery' | 'Delivered' | 'Cancelled';
  orderDate: Date;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  description: string;
  pricePerMonth: number;
  cansPerWeek: number;
  discount: number;
}

export interface DeliverySlot {
  id: string;
  time: string; // e.g., "9:00 AM - 11:00 AM"
  isAvailable: boolean;
}

export type ToastType = 'success' | 'error' | 'info';

export interface ToastState {
  message: string;
  type: ToastType;
  isVisible: boolean;
}

export interface ChatMessage {
    role: 'user' | 'model';
    text: string;
}
