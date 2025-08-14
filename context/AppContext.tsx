
import React, { createContext, useState, useCallback, ReactNode } from 'react';
import type { CartItem, ToastState, ToastType, Supplier, Brand } from '../types';

interface AppContextType {
  cart: CartItem[];
  addToCart: (supplier: Supplier, brand: Brand) => void;
  removeFromCart: (brandId: string) => void;
  updateQuantity: (brandId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  toast: ToastState;
  showToast: (message: string, type?: ToastType) => void;
}

export const AppContext = createContext<AppContextType>({} as AppContextType);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [toast, setToast] = useState<ToastState>({ message: '', type: 'info', isVisible: false });

  const showToast = useCallback((message: string, type: ToastType = 'info') => {
    setToast({ message, type, isVisible: true });
    setTimeout(() => {
      setToast({ message: '', type: 'info', isVisible: false });
    }, 3000);
  }, []);

  const addToCart = (supplier: Supplier, brand: Brand) => {
    if (brand.stock === 0) {
      showToast('This item is out of stock.', 'error');
      return;
    }
    
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.brand.id === brand.id);
      if (existingItem) {
        if (existingItem.quantity < brand.stock) {
          showToast(`${brand.name} added to cart.`, 'success');
          return prevCart.map(item =>
            item.brand.id === brand.id ? { ...item, quantity: item.quantity + 1 } : item
          );
        } else {
          showToast(`Maximum stock for ${brand.name} reached.`, 'info');
          return prevCart;
        }
      } else {
        if (prevCart.length > 0 && prevCart[0].supplierId !== supplier.id) {
          showToast('You can only order from one supplier at a time.', 'error');
          return prevCart;
        }
        showToast(`${brand.name} added to cart.`, 'success');
        return [...prevCart, { supplierId: supplier.id, supplierName: supplier.name, brand: brand, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (brandId: string) => {
    setCart(prevCart => prevCart.filter(item => item.brand.id !== brandId));
    showToast('Item removed from cart.', 'info');
  };

  const updateQuantity = (brandId: string, quantity: number) => {
    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.brand.id === brandId) {
          if (quantity > 0 && quantity <= item.brand.stock) {
            return { ...item, quantity };
          } else if (quantity > item.brand.stock) {
            showToast(`Only ${item.brand.stock} cans available.`, 'info');
            return { ...item, quantity: item.brand.stock };
          }
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };
  
  const clearCart = () => {
      setCart([]);
  };

  const cartTotal = cart.reduce((total, item) => total + item.brand.price * item.quantity, 0);

  return (
    <AppContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, toast, showToast }}>
      {children}
    </AppContext.Provider>
  );
};
