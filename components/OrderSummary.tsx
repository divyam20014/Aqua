
import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { DELIVERY_FEE_PER_CAN, EMPTY_CAN_DEPOSIT } from '../constants';
import Icon from './Icon';
import DeliverySlotPicker from './DeliverySlotPicker';
import Modal from './Modal';
import { placeOrder } from '../services/apiService';
import Spinner from './Spinner';

const OrderSummary: React.FC = () => {
  const { cart, cartTotal, updateQuantity, removeFromCart, clearCart, showToast } = useContext(AppContext);
  const [isOrdering, setIsOrdering] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [address, setAddress] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const deliveryFee = totalItems * DELIVERY_FEE_PER_CAN;
  const deposit = totalItems * EMPTY_CAN_DEPOSIT;
  const grandTotal = cartTotal + deliveryFee + deposit;

  const handlePlaceOrder = async () => {
    if(!address.trim()) {
        showToast('Please enter a delivery address.', 'error');
        return;
    }
    if(!selectedSlot) {
        showToast('Please select a delivery slot.', 'error');
        return;
    }
    
    setIsLoading(true);
    try {
        const result = await placeOrder(cart, address, selectedSlot);
        if(result.success) {
            showToast(result.message, 'success');
            clearCart();
            setIsOrdering(false);
            setShowConfirmModal(false);
            setAddress('');
            setSelectedSlot('');
        }
    } catch (error: any) {
        showToast(error.message || 'An unknown error occurred.', 'error');
    } finally {
        setIsLoading(false);
    }
  };

  if (!isOrdering && cart.length === 0) {
    return (
      <div className="sticky top-24 bg-white p-6 rounded-xl shadow-md">
        <h3 className="text-xl font-bold text-dark mb-4">Your Cart</h3>
        <div className="text-center py-10">
            <Icon name="cart" className="h-16 w-16 mx-auto text-gray-300"/>
            <p className="mt-4 text-gray-500">Your cart is empty.</p>
            <p className="text-sm text-gray-400">Add water cans to get started!</p>
        </div>
      </div>
    );
  }

  if(!isOrdering && cart.length > 0) {
    return (
       <div className="sticky top-24 bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-xl font-bold text-dark mb-4">Order Summary</h3>
        <p className="text-sm text-gray-500 mb-4">From: <span className="font-semibold">{cart[0]?.supplierName}</span></p>

        <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
            {cart.map(item => (
                <div key={item.brand.id} className="flex justify-between items-center">
                    <div>
                        <p className="font-semibold">{item.brand.name}</p>
                        <p className="text-sm text-gray-500">₹{item.brand.price} x {item.quantity}</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <input type="number" value={item.quantity} onChange={e => updateQuantity(item.brand.id, parseInt(e.target.value))} className="w-16 text-center border rounded-md" min="1" max={item.brand.stock}/>
                        <button onClick={() => removeFromCart(item.brand.id)} className="text-red-500 hover:text-red-700 p-1 rounded-full hover:bg-red-100">
                           <Icon name="trash" className="h-5 w-5"/>
                        </button>
                    </div>
                </div>
            ))}
        </div>
        <hr className="my-4" />
        <div className="space-y-2 text-sm">
          <div className="flex justify-between"><span>Subtotal</span> <span>₹{cartTotal.toFixed(2)}</span></div>
          <div className="flex justify-between"><span>Delivery Fee</span> <span>₹{deliveryFee.toFixed(2)}</span></div>
          <div className="flex justify-between"><span>Refundable Deposit</span> <span>₹{deposit.toFixed(2)}</span></div>
        </div>
        <hr className="my-4" />
        <div className="flex justify-between font-bold text-lg">
          <span>Total</span>
          <span>₹{grandTotal.toFixed(2)}</span>
        </div>
        <button onClick={() => setIsOrdering(true)} className="w-full bg-primary text-white font-bold py-3 rounded-lg mt-6 hover:bg-dark transition-colors">
          Proceed to Checkout
        </button>
      </div>
    )
  }

  return (
     <div className="sticky top-24 bg-white p-6 rounded-xl shadow-lg">
        <div className="flex items-center gap-2 mb-4">
            <button onClick={() => setIsOrdering(false)} className="p-1 rounded-full hover:bg-gray-200">
                <Icon name="arrow-left" className="h-5 w-5 text-gray-600"/>
            </button>
            <h3 className="text-xl font-bold text-dark">Checkout</h3>
        </div>

        <div className="space-y-4">
            <div>
                <label htmlFor="address" className="block text-sm font-medium text-gray-700">Delivery Address</label>
                <textarea id="address" value={address} onChange={e => setAddress(e.target.value)} rows={3} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary" placeholder="Enter your full address"></textarea>
            </div>
             <div>
                <label className="block text-sm font-medium text-gray-700">Delivery Slot</label>
                <DeliverySlotPicker selectedSlot={selectedSlot} onSelectSlot={setSelectedSlot} />
            </div>
             <div>
                <label className="block text-sm font-medium text-gray-700">Payment</label>
                <div className="mt-1 bg-gray-100 p-3 rounded-md text-gray-600 text-sm">UPI, Cards, and Wallets supported.</div>
            </div>
        </div>
        
        <button onClick={() => setShowConfirmModal(true)} className="w-full bg-primary text-white font-bold py-3 rounded-lg mt-6 hover:bg-dark transition-colors flex items-center justify-center gap-2" disabled={isLoading}>
          {isLoading ? <Spinner /> : `Pay ₹${grandTotal.toFixed(2)}`}
        </button>

         <Modal
            isOpen={showConfirmModal}
            onClose={() => setShowConfirmModal(false)}
            title="Confirm Order"
        >
            <p>Please confirm your order details.</p>
            <p className="mt-2 text-sm text-gray-600">Address: {address || 'Not provided'}</p>
            <p className="text-sm text-gray-600">Slot: {selectedSlot || 'Not selected'}</p>
            <p className="mt-4 font-bold text-lg">Total: ₹{grandTotal.toFixed(2)}</p>
            <div className="flex justify-end gap-3 mt-6">
                <button onClick={() => setShowConfirmModal(false)} className="px-4 py-2 bg-gray-200 rounded-md">Cancel</button>
                <button onClick={handlePlaceOrder} className="px-4 py-2 bg-primary text-white rounded-md flex items-center gap-2" disabled={isLoading}>
                    {isLoading ? <Spinner/> : "Confirm & Pay"}
                </button>
            </div>
        </Modal>
      </div>
  )
};

export default OrderSummary;
