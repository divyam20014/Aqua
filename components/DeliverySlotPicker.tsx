
import React, { useState, useEffect } from 'react';
import type { DeliverySlot } from '../types';
import { fetchDeliverySlots } from '../services/apiService';
import Spinner from './Spinner';

interface DeliverySlotPickerProps {
    selectedSlot: string;
    onSelectSlot: (slotId: string) => void;
}

const DeliverySlotPicker: React.FC<DeliverySlotPickerProps> = ({ selectedSlot, onSelectSlot }) => {
    const [slots, setSlots] = useState<DeliverySlot[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const getSlots = async () => {
            setIsLoading(true);
            const availableSlots = await fetchDeliverySlots();
            setSlots(availableSlots);
            setIsLoading(false);
        };
        getSlots();
    }, []);

    if(isLoading) {
        return <div className="flex items-center gap-2 text-gray-500"><Spinner /> Loading slots...</div>
    }

    return (
        <div className="grid grid-cols-2 gap-2 mt-2">
            {slots.map(slot => (
                <button
                    key={slot.id}
                    onClick={() => onSelectSlot(slot.time)}
                    disabled={!slot.isAvailable}
                    className={`p-2 border rounded-md text-sm text-center transition-colors ${
                        selectedSlot === slot.time
                            ? 'bg-primary text-white border-primary'
                            : slot.isAvailable
                            ? 'bg-white hover:bg-light'
                            : 'bg-gray-100 text-gray-400 cursor-not-allowed line-through'
                    }`}
                >
                    {slot.time}
                </button>
            ))}
        </div>
    );
};

export default DeliverySlotPicker;
