
import React, { useState, useContext } from 'react';
import { verifyCorporateAccount } from '../services/apiService';
import { AppContext } from '../context/AppContext';
import Icon from '../components/Icon';
import Spinner from '../components/Spinner';

const CorporatePage: React.FC = () => {
    const [accountId, setAccountId] = useState('');
    const [isVerified, setIsVerified] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [cans, setCans] = useState(50);
    const { showToast } = useContext(AppContext);

    const handleVerification = async () => {
        setIsLoading(true);
        const result = await verifyCorporateAccount(accountId);
        if (result.success) {
            setIsVerified(true);
            showToast('Account verified successfully!', 'success');
        } else {
            showToast('Invalid Corporate Account ID.', 'error');
        }
        setIsLoading(false);
    };

    const pricePerCan = 45; // Dynamic pricing
    const discount = cans >= 100 ? 0.15 : cans >= 50 ? 0.10 : 0;
    const total = cans * pricePerCan;
    const finalPrice = total * (1 - discount);

    if (!isVerified) {
        return (
            <div className="bg-white p-8 rounded-xl shadow-sm max-w-lg mx-auto">
                <h2 className="text-3xl font-bold text-dark">For Business</h2>
                <p className="mt-2 text-gray-600">Bulk orders for your office, restaurant, or society. Please verify your corporate account to proceed.</p>
                <div className="mt-6">
                    <label htmlFor="accountId" className="block text-sm font-medium text-gray-700">Corporate Account ID</label>
                    <input
                        type="text"
                        id="accountId"
                        value={accountId}
                        onChange={e => setAccountId(e.target.value)}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-primary focus:border-primary"
                        placeholder="e.g., CORP12345"
                    />
                </div>
                <button onClick={handleVerification} className="w-full mt-4 bg-primary text-white font-bold py-3 rounded-lg hover:bg-dark transition-colors flex items-center justify-center gap-2" disabled={isLoading}>
                    {isLoading ? <Spinner/> : 'Verify Account'}
                </button>
            </div>
        );
    }
    
    return (
        <div className="bg-white p-8 rounded-xl shadow-sm">
             <h2 className="text-3xl font-bold text-dark">Bulk Order Dashboard</h2>
             <p className="mt-2 text-gray-600">Welcome, <span className="font-semibold">{accountId}</span>. Place your bulk order below.</p>

             <div className="mt-8">
                <label htmlFor="cans" className="block text-sm font-medium text-gray-700">Number of Cans (20L Local RO)</label>
                <input type="range" min="50" max="500" value={cans} onChange={e => setCans(parseInt(e.target.value))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer mt-2"/>
                <div className="text-center font-bold text-2xl text-primary mt-2">{cans} cans</div>
             </div>

             <div className="mt-6 p-6 bg-light rounded-lg">
                <h4 className="font-bold text-lg">Price Calculation</h4>
                <div className="space-y-2 mt-2 text-sm">
                    <div className="flex justify-between"><span>Base Price ({cans} x ₹{pricePerCan})</span> <span>₹{total.toFixed(2)}</span></div>
                    {discount > 0 && <div className="flex justify-between text-green-600"><span>Volume Discount ({(discount * 100).toFixed(0)}%)</span> <span>- ₹{(total - finalPrice).toFixed(2)}</span></div>}
                    <hr className="my-2 border-dashed"/>
                    <div className="flex justify-between font-bold text-xl"><span>Final Price</span> <span>₹{finalPrice.toFixed(2)}</span></div>
                </div>
             </div>

             <button onClick={() => showToast('Bulk order placed!', 'success')} className="w-full mt-6 bg-primary text-white font-bold py-3 rounded-lg hover:bg-dark transition-colors flex items-center justify-center gap-2">
                <Icon name="cart" className="w-5 h-5"/> Place Bulk Order
             </button>
        </div>
    );
};

export default CorporatePage;
