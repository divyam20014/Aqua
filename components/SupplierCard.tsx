
import React, { useContext } from 'react';
import type { Supplier, Brand } from '../types';
import { AppContext } from '../context/AppContext';
import Icon from './Icon';

interface SupplierCardProps {
  supplier: Supplier;
}

const BrandItem: React.FC<{ supplier: Supplier; brand: Brand }> = ({ supplier, brand }) => {
    const { addToCart } = useContext(AppContext);
    const isOutOfStock = brand.stock === 0;

    return (
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3">
                <img src={brand.imageUrl} alt={brand.name} className="h-12 w-12 rounded-md object-cover" />
                <div>
                    <p className="font-semibold text-gray-800">{brand.name}</p>
                    <p className="text-sm text-primary font-bold">₹{brand.price}</p>
                </div>
            </div>
            <div className="text-right">
                <button
                    onClick={() => addToCart(supplier, brand)}
                    disabled={isOutOfStock}
                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 flex items-center gap-1.5 ${
                        isOutOfStock
                        ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                        : 'bg-secondary text-white hover:bg-primary'
                    }`}
                >
                    <Icon name="plus" className="h-4 w-4" />
                    Add
                </button>
                <p className={`text-xs mt-1 ${isOutOfStock ? 'text-red-500' : 'text-gray-500'}`}>
                    {isOutOfStock ? 'Out of stock' : `Stock: ${brand.stock}`}
                </p>
            </div>
        </div>
    );
};


const SupplierCard: React.FC<SupplierCardProps> = ({ supplier }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden transition-shadow duration-300 hover:shadow-lg mb-6">
      <div className="p-5">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-bold text-dark">{supplier.name}</h3>
            <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                <div className="flex items-center gap-1">
                    <Icon name="star" className="h-4 w-4 text-yellow-500" />
                    <span>{supplier.rating}</span>
                </div>
                 <div className="flex items-center gap-1">
                    <Icon name="clock" className="h-4 w-4 text-gray-500" />
                    <span>{supplier.deliveryTime}</span>
                </div>
            </div>
          </div>
          {supplier.isVerified && (
            <div className="flex items-center gap-1 bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded-full">
                <Icon name="check" className="h-4 w-4" />
                Verified
            </div>
          )}
        </div>
        <div className="mt-4 space-y-3">
            {supplier.brands.map(brand => (
                <BrandItem key={brand.id} supplier={supplier} brand={brand} />
            ))}
        </div>
      </div>
    </div>
  );
};

export default SupplierCard;
