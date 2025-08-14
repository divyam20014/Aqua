
import type { Supplier, DeliverySlot, SubscriptionPlan, CartItem } from '../types';
import { MOCK_SUPPLIERS, MOCK_DELIVERY_SLOTS, MOCK_SUBSCRIPTION_PLANS } from '../constants';

const API_LATENCY = 500; // ms

// In a real app, this would be a real API call.
// We are mocking it with a timeout to simulate network delay.

export const fetchSuppliersByPincode = (pincode: string): Promise<Supplier[]> => {
  console.log(`Fetching suppliers for pincode: ${pincode}`);
  return new Promise((resolve) => {
    setTimeout(() => {
      const filteredSuppliers = MOCK_SUPPLIERS.filter(s => s.pincodes.includes(pincode) && s.isVerified);
      resolve(filteredSuppliers);
    }, API_LATENCY);
  });
};

export const fetchDeliverySlots = (): Promise<DeliverySlot[]> => {
  console.log("Fetching available delivery slots");
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_DELIVERY_SLOTS);
    }, API_LATENCY);
  });
};

export const fetchSubscriptionPlans = (): Promise<SubscriptionPlan[]> => {
  console.log("Fetching subscription plans");
   return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_SUBSCRIPTION_PLANS);
    }, API_LATENCY);
  });
}

export const placeOrder = (cart: CartItem[], address: string, slot: string): Promise<{ success: boolean; orderId: string; message: string }> => {
  console.log("Placing order with cart:", cart, "Address:", address, "Slot:", slot);
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate validation: cross-check stock
      for (const item of cart) {
        const supplier = MOCK_SUPPLIERS.find(s => s.id === item.supplierId);
        const brand = supplier?.brands.find(b => b.id === item.brand.id);
        if (!brand || brand.stock < item.quantity) {
          const errorMessage = `Order failed: Not enough stock for ${item.brand.name}. Available: ${brand?.stock || 0}.`;
          console.error("Error Log:", errorMessage);
          reject({ success: false, orderId: '', message: errorMessage });
          return;
        }
      }
      
      // Simulate payment failure randomly
      if (Math.random() < 0.1) {
          const errorMessage = 'Payment failed. Please try again.';
          console.error("Error Log:", errorMessage);
          reject({ success: false, orderId: '', message: errorMessage });
          return;
      }
      
      // Deduct stock (in a real scenario, this would be transactional)
       cart.forEach(item => {
        const supplier = MOCK_SUPPLIERS.find(s => s.id === item.supplierId);
        const brand = supplier?.brands.find(b => b.id === item.brand.id);
        if(brand) {
            brand.stock -= item.quantity;
        }
       });

      const orderId = `ORD-${Date.now()}`;
      console.log(`Order successful. Order ID: ${orderId}`);
      resolve({ success: true, orderId, message: 'Order placed successfully!' });
    }, API_LATENCY * 2);
  });
};

export const verifyCorporateAccount = (accountId: string): Promise<{success: boolean}> => {
    console.log(`Verifying corporate account: ${accountId}`);
    return new Promise((resolve) => {
        setTimeout(() => {
            // Mock logic: all accounts starting with 'CORP' are valid
            if(accountId.startsWith('CORP')) {
                resolve({success: true});
            } else {
                resolve({success: false});
            }
        }, API_LATENCY);
    });
};

export const submitSupplierApplication = (formData: any): Promise<{success: boolean; message: string}> => {
    console.log('Submitting new supplier application', formData);
    return new Promise((resolve) => {
        setTimeout(() => {
            // Mock logic: simple validation
            if(formData.name && formData.pincode && formData.document) {
                resolve({success: true, message: "Application submitted! We will review and get back to you."});
            } else {
                 const errorMessage = 'Application failed: Please fill all required fields.';
                 console.error("Error Log:", errorMessage);
                 resolve({success: false, message: errorMessage});
            }
        }, API_LATENCY * 2);
    })
}
