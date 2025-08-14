
import React, { useState, useEffect } from 'react';
import SubscriptionCard from '../components/SubscriptionCard';
import type { SubscriptionPlan } from '../types';
import { fetchSubscriptionPlans } from '../services/apiService';
import Spinner from '../components/Spinner';

const SubscriptionsPage: React.FC = () => {
    const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const getPlans = async () => {
            setIsLoading(true);
            const data = await fetchSubscriptionPlans();
            setPlans(data);
            setIsLoading(false);
        };
        getPlans();
    }, []);

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-3xl font-bold text-dark">Subscription Plans</h2>
            <p className="mt-2 text-gray-600">Save more with our monthly plans. Get regular deliveries and exclusive discounts.</p>
            
            {isLoading ? (
                <div className="flex justify-center py-20"><Spinner /></div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
                    {plans.map(plan => (
                        <SubscriptionCard key={plan.id} plan={plan} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default SubscriptionsPage;
