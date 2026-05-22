import React from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckoutClick: () => void;
}

export const CartSidebar: React.FC<CartSidebarProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onCheckoutClick,
}) => {
  const subtotal = cart.reduce((sum, item) => {
    const activePrice = item.product.discountPrice ?? item.product.price;
    return sum + activePrice * item.quantity;
  }, 0);

  const deliveryFee = cart.length > 0 ? 120 : 0; // Standard Bangladesh home distribution fee
  const grandTotal = subtotal + deliveryFee;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop overlay */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full transform transition-transform duration-300">
          {/* Header of Sidebar */}
          <div className="px-4 py-6 border-b border-gray-100 flex items-center justify-between bg-gray-55">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#F57224]" />
              <h2 className="text-lg font-bold text-gray-800">My SERA DEAL Cart</h2>
            </div>
            <button
              onClick={onClose}
              className="p-1 px-2 rounded-md hover:bg-gray-100 text-gray-400 hover:text-gray-600 outline-none"
              aria-label="Close cart sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Contents */}
          <div className="flex-1 overflow-y-auto py-4 px-4 space-y-4">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-80 text-center space-y-4">
                <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center text-[#F57224]">
                  <ShoppingBag className="w-10 h-10" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-700 text-md">Your cart is empty</h3>
                  <p className="text-gray-400 text-xs mt-1 max-w-xs">
                    Explore our amazing Flash Sales or search thousands of products in the store to find your deal!
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="bg-[#F57224] text-white px-6 py-2.5 rounded-lg text-xs font-bold hover:bg-[#e05e14] transition-colors shadow"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              cart.map((item) => {
                const price = item.product.discountPrice ?? item.product.price;
                return (
                  <div 
                    key={item.product.id}
                    className="flex gap-3 bg-gray-50 border border-gray-100 p-3 rounded-xl hover:shadow-xs transition-shadow"
                  >
                    <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 border border-gray-200">
                      <img 
                        src={item.product.image} 
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="flex-1 min-w-0 space-y-1">
                      <h4 className="text-xs font-bold text-gray-800 line-clamp-2 leading-snug">
                        {item.product.name}
                      </h4>
                      <p className="text-xs text-gray-400 font-mono">
                        category: {item.product.category}
                      </p>
                      
                      <div className="flex justify-between items-center pt-1">
                        {/* Price rendering */}
                        <div className="flex flex-col">
                          <span className="text-[#F57224] font-bold text-sm">
                            ৳{(price * item.quantity).toLocaleString()}
                          </span>
                          {item.quantity > 1 && (
                            <span className="text-[10px] text-gray-400">
                              ৳{price.toLocaleString()} x {item.quantity}
                            </span>
                          )}
                        </div>

                        {/* Quantity triggers & actions */}
                        <div className="flex items-center gap-1.5 border border-gray-200 bg-white rounded-md p-1 scale-90">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                            className="p-1 text-gray-400 hover:text-[#F57224] hover:bg-gray-50 rounded"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold font-mono px-1.5 text-gray-800">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                            className="p-1 text-gray-500 hover:text-[#F57224] hover:bg-gray-50 rounded"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col justify-between items-end pl-0.5">
                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors duration-200"
                        title="Delete product item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Pricing Totals & checkout step */}
          {cart.length > 0 && (
            <div className="border-t border-gray-100 bg-gray-50 p-4 space-y-4">
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-mono">৳{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Home Delivery (BD Weight Fee)</span>
                  <span className="font-mono">৳{deliveryFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between border-t border-gray-200 pt-2.5 text-sm font-bold text-gray-800">
                  <span>Grand Total</span>
                  <span className="font-mono text-[#F57224] text-md">৳{grandTotal.toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={onCheckoutClick}
                className="w-full bg-[#F57224] hover:bg-[#e05e14] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-transform shadow active:scale-[0.98] outline-none text-sm"
              >
                Proceed to Checkout
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
