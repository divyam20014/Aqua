
import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { submitSupplierApplication } from '../services/apiService';
import Spinner from '../components/Spinner';

const OnboardingPage: React.FC = () => {
    const { showToast } = useContext(AppContext);
    const [formData, setFormData] = useState({ name: '', pincode: '', document: null as File | null });
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setFormData(prev => ({ ...prev, document: e.target.files![0] }));
        }
    };
    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        const result = await submitSupplierApplication(formData);
        showToast(result.message, result.success ? 'success' : 'error');
        if(result.success) {
            setFormData({ name: '', pincode: '', document: null });
        }
        setIsLoading(false);
    };

    return (
        <div className="bg-white p-8 rounded-xl shadow-sm max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-dark">Join AquaDrop as a Supplier</h2>
            <p className="mt-2 text-gray-600">Reach thousands of customers in your area. Complete the form below to get started.</p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">Business Name</label>
                    <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-primary focus:border-primary" />
                </div>
                 <div>
                    <label htmlFor="pincode" className="block text-sm font-medium text-gray-700">Service Pincode</label>
                    <input type="text" name="pincode" id="pincode" required value={formData.pincode} onChange={handleChange} maxLength={6} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-primary focus:border-primary" />
                </div>
                 <div>
                    <label htmlFor="document" className="block text-sm font-medium text-gray-700">Business License/Document</label>
                    <input type="file" name="document" id="document" required onChange={handleFileChange} className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-light file:text-primary hover:file:bg-accent" />
                </div>

                <div>
                    <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary" disabled={isLoading}>
                        {isLoading ? <Spinner /> : 'Submit Application'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default OnboardingPage;
