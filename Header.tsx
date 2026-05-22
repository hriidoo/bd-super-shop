import React from 'react';
import { ShoppingCart, Search, User, LogOut, Home, Key, Flame } from 'lucide-react';
import { CartItem } from '../types';

interface HeaderProps {
  cart: CartItem[];
  setIsCartOpen: (open: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  currentView: 'shop' | 'admin';
  setCurrentView: (view: 'shop' | 'admin') => void;
  adminLoggedIn: boolean;
  setAdminLoggedIn: (loggedIn: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({
  cart,
  setIsCartOpen,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  currentView,
  setCurrentView,
  adminLoggedIn,
  setAdminLoggedIn,
}) => {
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-sm border-b border-gray-100">
      {/* Top Bar for alerts/admin preview */}
      <div className="bg-[#f5f5f5] text-xs py-1.5 px-4 hidden sm:block border-b border-gray-200">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-gray-600">
          <div className="flex gap-4">
            <span>Welcome to <strong>SERA DEAL</strong> - Best online prices!</span>
            <span className="text-gray-400">|</span>
            <span className="flex items-center gap-1"><Flame className="w-3.5 h-3.5 text-[#F57224] animate-pulse" /> Double 11 Campaign Live!</span>
          </div>
          <div className="flex gap-4 items-center">
            {currentView === 'shop' ? (
              <button
                onClick={() => {
                  window.location.hash = '#/admin';
                  setCurrentView('admin');
                }}
                className="flex items-center gap-1 text-[#F57224] hover:underline font-semibold font-mono"
              >
                <Key className="w-3 h-3" /> Admin Panel Login
              </button>
            ) : (
              <button
                onClick={() => {
                  window.location.hash = '#/';
                  setCurrentView('shop');
                }}
                className="flex items-center gap-1 text-[#F57224] hover:underline font-semibold font-mono"
              >
                <Home className="w-3 h-3" /> Go to Marketplace
              </button>
            )}
            {adminLoggedIn && (
              <>
                <span className="text-gray-300">|</span>
                <span className="text-emerald-600 font-semibold">Logged in as admin</span>
                <button
                  onClick={() => {
                    setAdminLoggedIn(false);
                    localStorage.removeItem('sera_admin_auth');
                  }}
                  className="flex items-center gap-1 text-red-500 hover:underline text-xs"
                >
                  <LogOut className="w-3 h-3" /> Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-3 md:py-4">
        <div className="grid grid-cols-12 gap-3 md:gap-4 items-center">
          {/* Logo */}
          <div className="col-span-6 sm:col-span-3 flex items-center gap-2">
            <button
              onClick={() => {
                window.location.hash = '#/';
                setCurrentView('shop');
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="flex items-center gap-1 group text-left"
            >
              <div className="bg-[#F57224] text-white p-1.5 md:p-2 rounded-lg flex items-center justify-center font-black tracking-tighter text-lg md:text-xl transform group-hover:scale-105 transition-transform">
                SD
              </div>
              <div>
                <span className="font-extrabold text-xl md:text-2xl text-[#F57224] tracking-tight block leading-none">
                  SERA DEAL
                </span>
                <span className="text-[9px] font-mono tracking-widest text-gray-400 block mt-0.5">
                  PREMIUM QUALITY
                </span>
              </div>
            </button>
          </div>

          {/* Search bar */}
          <div className="col-span-12 sm:col-span-6 order-last sm:order-none">
            <form onSubmit={handleSearchSubmit} className="relative flex w-full">
              <input
                type="text"
                placeholder="Search products in SERA DEAL Bangladesh..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-sm pl-4 pr-12 py-2.5 bg-[#eff0f5] focus:bg-white text-gray-800 placeholder-gray-400 rounded-lg border-2 border-transparent focus:border-[#F57224] outline-none transition-all"
              />
              <button
                type="submit"
                className="absolute right-0 top-0 h-full px-4 text-white bg-[#F57224] hover:bg-[#e05e14] rounded-r-lg flex items-center justify-center transition-colors"
                aria-label="Search button"
              >
                <Search className="w-5 h-5" />
              </button>
            </form>
          </div>

          {/* Quick Controls/Cart */}
          <div className="col-span-6 sm:col-span-3 flex items-center justify-end gap-3 md:gap-4">
            {/* View switcher on Mobile */}
            <div className="sm:hidden flex items-center gap-2">
              {currentView === 'shop' ? (
                <button
                  onClick={() => {
                    window.location.hash = '#/admin';
                    setCurrentView('admin');
                  }}
                  className="p-2 text-gray-600 hover:text-[#F57224] hover:bg-gray-50 rounded-lg border border-gray-200"
                  title="Admin"
                >
                  <Key className="w-5 h-5" />
                </button>
              ) : (
                <button
                  onClick={() => {
                    window.location.hash = '#/';
                    setCurrentView('shop');
                  }}
                  className="p-2 text-gray-600 hover:text-[#F57224] hover:bg-gray-50 rounded-lg border border-gray-200"
                  title="Home"
                >
                  <Home className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-gray-700 hover:text-[#F57224] hover:bg-orange-50 rounded-lg transition-colors flex items-center gap-1.5 border border-transparent hover:border-orange-200"
              aria-label="Toggle cart"
            >
              <ShoppingCart className="w-5 md:w-6 h-5 md:h-6" />
              <span className="hidden md:inline text-xs font-semibold">Cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#F57224] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white animate-bounce-short">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Admin Profile shortcut status */}
            <div className="hidden sm:flex items-center gap-2 border-l border-gray-200 pl-4">
              <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-[#F57224]">
                <User className="w-4 h-4" />
              </div>
              <div className="text-left text-xs">
                <p className="font-semibold text-gray-700">
                  {adminLoggedIn ? 'hriidoo' : 'Guest User'}
                </p>
                <p className="text-gray-400 text-[10px]">
                  {adminLoggedIn ? 'Administrator' : 'Bangladesh'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
