
import React, { useState, useEffect, useContext } from 'react';
import SupplierCard from '../components/SupplierCard';
import type { Supplier } from '../types';
import { fetchSuppliersByPincode } from '../services/apiService';
import { AppContext } from '../context/AppContext';
import Spinner from '../components/Spinner';

const HomePage: React.FC = () => {
    const [suppliers, setSuppliers] = useState<Supplier[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [pincode, setPincode] = useState('110001');
    const { showToast } = useContext(AppContext);

    useEffect(() => {
        const loadSuppliers = async () => {
            setIsLoading(true);
            try {
                const data = await fetchSuppliersByPincode(pincode);
                setSuppliers(data);
                if (data.length === 0) {
                    showToast(`No suppliers found for pincode ${pincode}.`, 'info');
                }
            } catch (error) {
                console.error("Failed to fetch suppliers:", error);
                showToast('Could not fetch suppliers. Please try again.', 'error');
            } finally {
                setIsLoading(false);
            }
        };
        
        if(pincode.length === 6) {
             loadSuppliers();
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pincode]);

    return (
        <div>
            <div className="bg-white p-4 rounded-xl shadow-sm mb-6">
                 <h2 className="text-2xl font-bold text-dark mb-2">Pure water, delivered fast.</h2>
                 <p className="text-gray-600 mb-4">Enter your pincode to find verified water suppliers near you.</p>
                 <div className="flex items-center gap-2">
                    <input 
                        type="text" 
                        value={pincode} 
                        onChange={(e) => setPincode(e.target.value)} 
                        placeholder="Enter 6-digit Pincode" 
                        maxLength={6}
                        className="w-full md:w-1/3 border-gray-300 border rounded-lg p-3 text-lg focus:ring-2 focus:ring-primary focus:border-primary transition"
                    />
                 </div>
            </div>

            {isLoading ? (
                <div className="flex justify-center items-center py-20">
                    <div className="text-center">
                        <Spinner />
                        <p className="mt-2 text-lg text-gray-500">Finding suppliers near you...</p>
                    </div>
                </div>
            ) : suppliers.length > 0 ? (
                <div>
                    {suppliers.map(supplier => (
                        <SupplierCard key={supplier.id} supplier={supplier} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-white rounded-xl shadow-sm">
                    <h3 className="text-xl font-semibold text-gray-700">No Suppliers Found</h3>
                    <p className="text-gray-500 mt-2">We are not yet serving pincode {pincode}. We are expanding quickly!</p>
                </div>
            )}
        </div>
    );
};

export default HomePage;
