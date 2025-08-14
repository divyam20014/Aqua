
import React, { useContext } from 'react';
import type { SubscriptionPlan } from '../types';
import Icon from './Icon';
import { AppContext } from '../context/AppContext';

interface SubscriptionCardProps {
    plan: SubscriptionPlan;
}

const SubscriptionCard: React.FC<SubscriptionCardProps> = ({ plan }) => {
    const { showToast } = useContext(AppContext);

    const handleSubscribe = () => {
        showToast(`Subscribed to the ${plan.name}!`, 'success');
    }

    return (
        <div className="bg-white rounded-xl shadow-md p-6 flex flex-col h-full border-2 border-transparent hover:border-primary transition-all duration-300">
            <div className="flex-grow">
                <h3 className="text-xl font-bold text-primary">{plan.name}</h3>
                <p className="text-gray-500 mt-1">{plan.description}</p>
                <div className="my-4">
                    <span className="text-4xl font-bold text-dark">₹{plan.pricePerMonth}</span>
                    <span className="text-gray-500">/month</span>
                </div>
                <ul className="space-y-2 text-gray-600">
                    <li className="flex items-center gap-2">
                        <Icon name="check-circle" className="h-5 w-5 text-green-500" />
                        <span>{plan.cansPerWeek} cans delivered per week</span>
                    </li>
                    <li className="flex items-center gap-2">
                        <Icon name="check-circle" className="h-5 w-5 text-green-500" />
                        <span>{plan.discount}% discount on all orders</span>
                    </li>
                    <li className="flex items-center gap-2">
                        <Icon name="check-circle" className="h-5 w-5 text-green-500" />
                        <span>Free deliveries</span>
                    </li>
                </ul>
            </div>
            <button
                onClick={handleSubscribe}
                className="w-full bg-secondary text-white font-bold py-3 rounded-lg mt-6 hover:bg-primary transition-colors"
            >
                Choose Plan
            </button>
        </div>
    );
};

export default SubscriptionCard;
