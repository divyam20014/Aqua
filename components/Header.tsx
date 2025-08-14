
import React from 'react';
import type { Page } from '../App';
import Icon from './Icon';

interface HeaderProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const NavLink: React.FC<{
  page: Page;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  children: React.ReactNode;
}> = ({ page, currentPage, setCurrentPage, children }) => {
  const isActive = currentPage === page;
  return (
    <button
      onClick={() => setCurrentPage(page)}
      className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
        isActive
          ? 'bg-primary text-white shadow-sm'
          : 'text-gray-600 hover:bg-gray-200 hover:text-dark'
      }`}
    >
      {children}
    </button>
  );
};

const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage }) => {
  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-40">
      <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Icon name="water" className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold text-dark cursor-pointer" onClick={() => setCurrentPage('home')}>
            AquaDrop
          </h1>
        </div>
        <div className="hidden md:flex items-center gap-2">
          <NavLink page="home" currentPage={currentPage} setCurrentPage={setCurrentPage}>Home</NavLink>
          <NavLink page="subscriptions" currentPage={currentPage} setCurrentPage={setCurrentPage}>Subscriptions</NavLink>
          <NavLink page="corporate" currentPage={currentPage} setCurrentPage={setCurrentPage}>For Business</NavLink>
          <NavLink page="onboarding" currentPage={currentPage} setCurrentPage={setCurrentPage}>Become a Supplier</NavLink>
        </div>
        <div className="flex items-center gap-4">
           <button className="relative p-2 rounded-full hover:bg-gray-200 transition-colors">
                <Icon name="user" className="h-6 w-6 text-gray-600" />
            </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
