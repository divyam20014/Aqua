
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-white mt-auto">
      <div className="container mx-auto px-4 py-6 text-center">
        <p>&copy; {new Date().getFullYear()} AquaDrop. All rights reserved.</p>
        <p className="text-sm text-gray-400 mt-1">Your trusted partner for clean water, delivered.</p>
      </div>
    </footer>
  );
};

export default Footer;
