
import type { Supplier, DeliverySlot, SubscriptionPlan } from './types';

export const MOCK_SUPPLIERS: Supplier[] = [
  {
    id: 'S1',
    name: 'Ganga Water Supply',
    brands: [
      { id: 'B1', name: 'Bisleri', price: 80, stock: 50, imageUrl: 'https://picsum.photos/seed/bisleri/100/100' },
      { id: 'B2', name: 'Kinley', price: 75, stock: 30, imageUrl: 'https://picsum.photos/seed/kinley/100/100' },
    ],
    rating: 4.8,
    deliveryTime: '20-30 min',
    pincodes: ['110001', '110002'],
    isVerified: true,
  },
  {
    id: 'S2',
    name: 'Yamuna Purifiers',
    brands: [
      { id: 'B3', name: 'Local RO', price: 50, stock: 100, imageUrl: 'https://picsum.photos/seed/ro/100/100' },
    ],
    rating: 4.5,
    deliveryTime: '30-45 min',
    pincodes: ['110001', '110003'],
    isVerified: true,
  },
  {
    id: 'S3',
    name: 'Aqua Fresh',
    brands: [
      { id: 'B1', name: 'Bisleri', price: 85, stock: 20, imageUrl: 'https://picsum.photos/seed/bisleri/100/100' },
      { id: 'B2', name: 'Kinley', price: 80, stock: 0, imageUrl: 'https://picsum.photos/seed/kinley/100/100' },
    ],
    rating: 4.2,
    deliveryTime: '40-50 min',
    pincodes: ['110002', '110004'],
    isVerified: true,
  },
   {
    id: 'S4',
    name: 'Pure Drop Services',
    brands: [
       { id: 'B3', name: 'Local RO', price: 45, stock: 200, imageUrl: 'https://picsum.photos/seed/ro/100/100' },
       { id: 'B2', name: 'Kinley', price: 78, stock: 40, imageUrl: 'https://picsum.photos/seed/kinley/100/100' },
    ],
    rating: 4.9,
    deliveryTime: '15-25 min',
    pincodes: ['110001', '110004'],
    isVerified: true,
  }
];

export const MOCK_DELIVERY_SLOTS: DeliverySlot[] = [
    { id: 'DS1', time: '9:00 AM - 11:00 AM', isAvailable: true },
    { id: 'DS2', time: '11:00 AM - 1:00 PM', isAvailable: true },
    { id: 'DS3', time: '1:00 PM - 3:00 PM', isAvailable: false },
    { id: 'DS4', time: '3:00 PM - 5:00 PM', isAvailable: true },
    { id: 'DS5', time: '5:00 PM - 7:00 PM', isAvailable: true },
];

export const MOCK_SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'SUB1',
    name: 'Solo Plan',
    description: 'Perfect for individuals.',
    pricePerMonth: 299,
    cansPerWeek: 1,
    discount: 5,
  },
  {
    id: 'SUB2',
    name: 'Family Plan',
    description: 'Ideal for small families.',
    pricePerMonth: 999,
    cansPerWeek: 4,
    discount: 10,
  },
  {
    id: 'SUB3',
    name: 'Pro Plan',
    description: 'For heavy users and small offices.',
    pricePerMonth: 1999,
    cansPerWeek: 10,
    discount: 15,
  },
];


export const DELIVERY_FEE_PER_CAN = 15;
export const EMPTY_CAN_DEPOSIT = 50;
