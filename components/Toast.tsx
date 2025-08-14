
import React, { useEffect, useState } from 'react';
import type { ToastType } from '../types';
import Icon from './Icon';

interface ToastProps {
  message: string;
  type: ToastType;
  isVisible: boolean;
}

const Toast: React.FC<ToastProps> = ({ message, type, isVisible }) => {
  const [show, setShow] = useState(isVisible);

  useEffect(() => {
    setShow(isVisible);
  }, [isVisible, message, type]);

  if (!show) return null;

  const baseClasses = 'fixed bottom-5 right-5 flex items-center p-4 rounded-lg shadow-lg text-white transition-all duration-300 transform z-50';
  const typeClasses = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-blue-500',
  };

  const icons = {
      success: <Icon name="check-circle" className="h-6 w-6"/>,
      error: <Icon name="x-circle" className="h-6 w-6"/>,
      info: <Icon name="info" className="h-6 w-6"/>
  }

  return (
    <div className={`${baseClasses} ${typeClasses[type]} ${show ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
        <div className="mr-3">{icons[type]}</div>
        <div>{message}</div>
    </div>
  );
};

export default Toast;
