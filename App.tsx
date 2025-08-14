
import React, { useState, useContext } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './views/HomePage';
import SubscriptionsPage from './views/SubscriptionsPage';
import CorporatePage from './views/CorporatePage';
import OnboardingPage from './views/OnboardingPage';
import { AppContext } from './context/AppContext';
import OrderSummary from './components/OrderSummary';
import Toast from './components/Toast';
import ChatBot from './components/ChatBot';

export type Page = 'home' | 'subscriptions' | 'corporate' | 'onboarding';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const { toast } = useContext(AppContext);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'subscriptions':
        return <SubscriptionsPage />;
      case 'corporate':
        return <CorporatePage />;
      case 'onboarding':
        return <OnboardingPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="bg-gray-50 font-sans text-gray-800 min-h-screen flex flex-col">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-3/4">
            {renderPage()}
          </div>
          <div className="lg:w-1/4">
            <OrderSummary />
          </div>
        </div>
      </main>
      <Footer />
      <Toast message={toast.message} type={toast.type} isVisible={toast.isVisible} />
      <ChatBot />
    </div>
  );
}
