import React, { useState, useEffect } from 'react';
import { 
  Flame, ShoppingCart, ShoppingBag, Sparkles, Filter, ChevronRight, Check,
  Search, Star, ShieldCheck, Heart, Trash2, ArrowRight, UserPlus, Info
} from 'lucide-react';
import { Product, CartItem, Order, Category } from './types';
import { INITIAL_PRODUCTS } from './data/mockProducts';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { PromoCarousel } from './components/PromoCarousel';
import { CartSidebar } from './components/CartSidebar';
import { CheckoutModal } from './components/CheckoutModal';
import { AdminPanel } from './components/AdminPanel';

export default function App() {
  // Sync state with LocalStorage or falls back to defaults
  const [products, setProducts] = useState<Product[]>(() => {
    const cached = localStorage.getItem('sera_deal_products');
    if (cached) {
      try { return JSON.parse(cached); } catch (e) { console.error(e); }
    }
    return INITIAL_PRODUCTS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const cached = localStorage.getItem('sera_deal_orders');
    if (cached) {
      try { return JSON.parse(cached); } catch (e) { console.error(e); }
    }
    return [];
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const cached = localStorage.getItem('sera_deal_cart');
    if (cached) {
      try { return JSON.parse(cached); } catch (e) { console.error(e); }
    }
    return [];
  });

  // Admin authentication
  const [adminLoggedIn, setAdminLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('sera_admin_auth') === 'true';
  });

  // View routing & parameters
  const [currentView, setCurrentView] = useState<'shop' | 'admin'>('shop');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  
  // Modals / sidebars drawers
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Success Notification banner
  const [successToast, setSuccessToast] = useState<string | null>(null);

  // Favorite Items list
  const [favorites, setFavorites] = useState<string[]>(() => {
    const cached = localStorage.getItem('sera_deal_favorites');
    if (cached) {
      try { return JSON.parse(cached); } catch (e) { console.error(e); }
    }
    return [];
  });

  // Countdown timer clock module
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 42, seconds: 59 });

  // Sync hash routing on window location hash changes
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.includes('/admin')) {
        setCurrentView('admin');
      } else {
        setCurrentView('shop');
      }
    };
    
    // Check initially
    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Update localStorage hooks
  useEffect(() => {
    localStorage.setItem('sera_deal_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('sera_deal_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('sera_deal_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('sera_deal_favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Flash Countdown timer logic (ticks down continuously to midnight)
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const nextMidnight = new Date();
      nextMidnight.setHours(24, 0, 0, 0);
      
      const diffMs = nextMidnight.getTime() - now.getTime();
      
      const hours = Math.floor(diffMs / (1000 * 60 * 60));
      const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);
      
      setTimeLeft({ hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Product helper functions
  const handleAddProduct = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
    showToast(`Product "${newProduct.name}" posted successfully.`);
  };

  const handleEditProduct = (updatedProduct: Product) => {
    setProducts((prev) => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
    showToast(`Product Specifications updated successfully.`);
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter(p => p.id !== productId));
    showToast(`Product listing purged from catalogue.`);
  };

  // Cart helper functions
  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    showToast(`"${product.name}" added to cart!`);
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCart((prev) => prev.map(item => 
      item.product.id === productId ? { ...item, quantity } : item
    ));
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => prev.filter(item => item.product.id !== productId));
    showToast("Product removed from bag");
  };

  const handleOrderPlaced = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
  };

  const handleUpdateOrderStatus = (orderId: string, status: 'Pending' | 'Approved' | 'Rejected') => {
    setOrders((prev) => prev.map(ord => 
      ord.id === orderId ? { ...ord, status } : ord
    ));
  };

  const handleDeleteOrder = (orderId: string) => {
    setOrders((prev) => prev.filter(ord => ord.id !== orderId));
    showToast(`Order "${orderId}" deleted from logs.`);
  };

  const handleEditOrder = (updatedOrder: Order) => {
    setOrders((prev) => prev.map(ord => ord.id === updatedOrder.id ? updatedOrder : ord));
    showToast(`Order details updated successfully.`);
  };

  const toggleFavorite = (productId: string) => {
    setFavorites((prev) => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };

  const showToast = (message: string) => {
    setSuccessToast(message);
    setTimeout(() => {
      setSuccessToast(null);
    }, 3000);
  };

  // Filter computation logic (Search terms + active categories selection)
  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const flashSaleProducts = products.filter(p => p.isFlashSale && p.discountPrice);

  const formatTime = (val: number) => val.toString().padStart(2, '0');

  return (
    <div className="min-h-screen bg-[#f5f5f9] text-gray-800 flex flex-col font-sans selection:bg-[#F57224]/30 selection:text-gray-900">
      
      {/* Dynamic Toast Alert Banner */}
      {successToast && (
        <div className="fixed bottom-6 left-6 z-50 bg-[#2d2d2d] text-white px-5 py-3.5 rounded-xl shadow-2xl flex items-center gap-3 border border-zinc-700 animate-slide-up hover:scale-105 transition-transform">
          <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
            ✓
          </div>
          <span className="text-xs font-semibold">{successToast}</span>
        </div>
      )}

      {/* Branded Header navigation menu */}
      <Header
        cart={cart}
        setIsCartOpen={setIsCartOpen}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        currentView={currentView}
        setCurrentView={setCurrentView}
        adminLoggedIn={adminLoggedIn}
        setAdminLoggedIn={setAdminLoggedIn}
      />

      {/* Main Layout containers */}
      <div className="flex-1 w-full">
        {currentView === 'admin' ? (
          /* Locked administrative dashboard portal */
          <AdminPanel
            orders={orders}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onDeleteOrder={handleDeleteOrder}
            onEditOrder={handleEditOrder}
            products={products}
            onAddProduct={handleAddProduct}
            onEditProduct={handleEditProduct}
            onDeleteProduct={handleDeleteProduct}
            adminLoggedIn={adminLoggedIn}
            setAdminLoggedIn={setAdminLoggedIn}
          />
        ) : (
          /* Customer-facing marketplace storefront */
          <div className="space-y-10 py-6 md:py-8 max-w-7xl mx-auto px-4">
            
            {/* Top promotional banner alert */}
            <div className="bg-[#feeeeb] border border-[#fddbd3] p-3 rounded-2xl flex flex-col sm:flex-row justify-between items-center text-xs gap-3">
              <div className="flex items-center gap-2 text-[#F57224] text-center sm:text-left">
                <Flame className="w-4 h-4 text-[#F57224] animate-pulse shrink-0" />
                <span className="font-semibold text-gray-800">
                  Daraz Inspired Grand Launch! Standard Delivery charges fixed at only ৳120 countrywide.
                </span>
              </div>
              <button
                onClick={() => {
                  window.location.hash = '#/admin';
                  setCurrentView('admin');
                }}
                className="bg-[#F57224] hover:bg-[#e05e14]/90 text-white font-bold text-[10px] uppercase font-mono px-3 py-1 rounded"
              >
                Mock Admin Login
              </button>
            </div>

            {/* Promo slider of active campaigns */}
            <PromoCarousel onCategorySelect={(cat) => setSelectedCategory(cat as Category)} />

            {/* Dynamic filter categories scrolling list */}
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-1 border-b border-gray-200">
                <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider flex items-center gap-1.5 font-sans">
                  <Filter className="w-4 h-4 text-[#F57224]" />
                  Explore Top Categories
                </h3>
                <button 
                  onClick={() => setSelectedCategory('All')} 
                  className="text-xs text-[#F57224] hover:underline"
                >
                  View All Products
                </button>
              </div>

              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                {['All', 'Electronics', 'Men\'s Fashion', 'Women\'s Fashion', 'Home & Living', 'Groceries', 'Beauty & Health'].map((cat) => {
                  const isSelected = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat as any)}
                      className={`px-4.5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap outline-none cursor-pointer ${
                        isSelected 
                          ? 'bg-[#F57224] text-white shadow-md transform scale-105' 
                          : 'bg-white text-gray-600 hover:bg-orange-50/50 hover:text-[#F57224] border border-gray-150'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Real-time Flash Sale Countdown grid (Daraz trademark feature) */}
            {flashSaleProducts.length > 0 && selectedCategory === 'All' && !searchQuery && (
              <div className="bg-white border border-[#fddbd3] rounded-3xl p-5 md:p-6 shadow-md space-y-6">
                
                {/* Sale heading countdown blocks */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-orange-50/70">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="bg-[#F57224] text-white text-xs font-extrabold px-3 py-1.5 rounded-lg flex items-center gap-1 uppercase tracking-wide">
                      <Flame className="w-3.5 h-3.5 fill-current animate-pulse" />
                      Flash Sale
                    </span>
                    <h3 className="text-sm font-bold text-gray-800 uppercase tracking-widest font-mono">
                      Closing in
                    </h3>
                    
                    {/* Countdown clock blocks */}
                    <div className="flex items-center gap-1">
                      <span className="bg-[#2d2d2d] text-white font-mono text-xs font-black p-1.5 px-2.5 rounded-md min-w-[28px] text-center">
                        {formatTime(timeLeft.hours)}
                      </span>
                      <span className="text-gray-900 font-extrabold text-sm">:</span>
                      <span className="bg-[#2d2d2d] text-white font-mono text-xs font-black p-1.5 px-2.5 rounded-md min-w-[28px] text-center">
                        {formatTime(timeLeft.minutes)}
                      </span>
                      <span className="text-gray-900 font-extrabold text-sm">:</span>
                      <span className="bg-[#F57224] text-white font-mono text-xs font-black p-1.5 px-2.5 rounded-md min-w-[28px] text-center">
                        {formatTime(timeLeft.seconds)}
                      </span>
                    </div>
                  </div>

                  <div className="text-xs text-center sm:text-right">
                    <span className="text-gray-500">Campaign Platform: </span>
                    <strong className="text-[#F57224]">SERA DEAL Double 11</strong>
                  </div>
                </div>

                {/* Horizontal flow/Grid with dynamic discount percent rendering */}
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {flashSaleProducts.slice(0, 6).map((product) => {
                    const price = product.price;
                    const discPrice = product.discountPrice!;
                    const percent = Math.round(((price - discPrice) / price) * 100);

                    return (
                      <div 
                        key={product.id}
                        className="bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-md transition-all flex flex-col justify-between group relative"
                      >
                        {/* Discount Badge */}
                        <div className="absolute top-2.5 left-2.5 bg-[#F57224] text-white font-black text-[9px] px-2 py-0.5 rounded-md z-10 font-mono">
                          -{percent}% OFF
                        </div>

                        {/* Favourite Toggle */}
                        <button
                          onClick={() => toggleFavorite(product.id)}
                          className="absolute top-2.5 right-2.5 p-1.5 bg-white/80 hover:bg-white backdrop-blur-md rounded-full shadow-xs text-gray-400 hover:text-red-500 transition-colors z-10"
                        >
                          <Heart className={`w-3.5 h-3.5 ${favorites.includes(product.id) ? 'fill-red-500 text-red-500' : ''}`} />
                        </button>

                        <div className="aspect-square bg-gray-50 relative overflow-hidden">
                          <img 
                            src={product.image} 
                            alt={product.name} 
                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>

                        <div className="p-3 flex-1 flex flex-col justify-between space-y-1.5">
                          <div>
                            <h4 className="text-[11px] font-bold text-gray-800 line-clamp-2 leading-tight h-8 group-hover:text-[#F57224] transition-colors">
                              {product.name}
                            </h4>
                            
                            <div className="flex flex-col mt-1.5">
                              <span className="text-[#F57224] font-extrabold text-sm font-mono">
                                ৳{discPrice.toLocaleString()}
                              </span>
                              <span className="text-gray-400 line-through text-[10px] font-mono leading-none">
                                ৳{price.toLocaleString()}
                              </span>
                            </div>
                          </div>

                          <div className="pt-2">
                            {product.stock > 0 ? (
                              <button
                                onClick={() => handleAddToCart(product)}
                                className="w-full bg-[#fbd9ca] text-[#F57224] hover:bg-[#F57224] hover:text-white border border-[#fddbd3] transition-all font-bold text-[10px] py-1.5 rounded-lg uppercase tracking-wide outline-none cursor-pointer"
                              >
                                Add to Cart
                              </button>
                            ) : (
                              <span className="block text-[10px] font-bold uppercase tracking-wider text-center text-red-500 bg-red-50 py-1.5 rounded-lg border border-red-100">
                                Out of Stock
                              </span>
                            )}
                          </div>
                        </div>

                      </div>
                    );
                  })}
                </div>

              </div>
            )}

            {/* Standard Catalogue Product Lists */}
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-gray-800 uppercase tracking-wide flex items-center gap-1.5">
                <ShoppingBag className="w-5 h-5 text-[#F57224]" />
                {selectedCategory === 'All' ? 'Our Handpicked Collections' : `${selectedCategory} Catalogue`}
                {searchQuery && ` (Matching "${searchQuery}")`}
              </h3>

              {filteredProducts.length === 0 ? (
                <div className="text-center bg-white border border-gray-150 p-12 py-16 rounded-3xl space-y-4 shadow-xs">
                  <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mx-auto text-[#F57224]">
                    <Search className="w-8 h-8" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-gray-700">No products match your terms</p>
                    <p className="text-gray-400 text-xs max-w-sm mx-auto leading-relaxed">
                      Please try using general wording or search items under categories such as Electronics, Men's Fashion, or Beauty & Health.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('All');
                    }}
                    className="bg-white border border-[#F57224] text-[#F57224] px-6 py-2.5 rounded-xl text-xs font-bold hover:bg-orange-50/50 transition-colors"
                  >
                    Reset Filter Options
                  </button>
                </div>
              ) : (
                /* Primary Products Grid */
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                  {filteredProducts.map((p) => {
                    const price = p.price;
                    const hasDiscount = !!p.discountPrice;
                    const finalPrice = p.discountPrice ?? p.price;

                    return (
                      <div 
                        key={p.id}
                        className="bg-white border border-gray-200 hover:border-orange-200 hover:shadow-lg transition-all rounded-2xl overflow-hidden flex flex-col justify-between group relative"
                      >
                        {p.isFlashSale && (
                          <span className="absolute top-2.5 left-2.5 bg-red-500 text-white font-extrabold text-[8px] font-mono px-1.5 py-0.5 rounded uppercase z-10 animate-pulse">
                            Flash Deal
                          </span>
                        )}

                        <button
                          onClick={() => toggleFavorite(p.id)}
                          className="absolute top-2.5 right-2.5 p-1.5 bg-white/90 hover:bg-white backdrop-blur-md rounded-full shadow-xs text-gray-400 hover:text-red-500 transition-colors z-10"
                        >
                          <Heart className={`w-3.5 h-3.5 stroke-[2] ${favorites.includes(p.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
                        </button>

                        <div className="aspect-square bg-gray-50 relative overflow-hidden">
                          <img 
                            src={p.image} 
                            alt={p.name} 
                            className="w-full h-full object-cover transform scroll-smooth group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>

                        <div className="p-3.5 flex-1 flex flex-col justify-between space-y-3">
                          <div className="space-y-1">
                            {/* Rating and Sales details */}
                            <div className="flex items-center justify-between text-[10px]">
                              <div className="flex items-center text-amber-500">
                                <Star className="w-3 h-3 fill-current" />
                                <span className="font-bold text-gray-700 ml-0.5">{p.rating}</span>
                              </div>
                              <span className="text-gray-400 font-mono">
                                {p.salesCount}+ sold
                              </span>
                            </div>

                            <h4 className="text-xs font-bold text-gray-800 line-clamp-2 leading-relaxed min-h-[36px] group-hover:text-[#F57224] transition-colors" title={p.name}>
                              {p.name}
                            </h4>

                            <div className="flex items-center gap-1.5 flex-wrap pt-1.5">
                              <span className="text-[#F57224] font-black text-sm font-mono">
                                ৳{finalPrice.toLocaleString()}
                              </span>
                              {hasDiscount && (
                                <span className="text-gray-400 line-through text-[10px] font-mono">
                                  ৳{price.toLocaleString()}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="border-t border-gray-100 pt-3">
                            {p.stock > 0 ? (
                              <button
                                onClick={() => handleAddToCart(p)}
                                className="w-full bg-[#fbd9ca]/50 hover:bg-[#F57224] text-[#F57224] hover:text-white transition-colors duration-200 font-bold text-[10px] py-2 rounded-xl uppercase tracking-wide outline-none cursor-pointer text-center"
                              >
                                Add to Cart
                              </button>
                            ) : (
                              <span className="block text-[10px] font-bold uppercase tracking-wider text-center text-red-500 bg-red-50 py-2 rounded-xl">
                                Out of Stock
                              </span>
                            )}
                          </div>
                        </div>

                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Platform Guarantees Section footer banners */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white border border-gray-150 p-6 rounded-3xl mx-auto shadow-xs">
              <div className="flex items-center gap-4">
                <div className="bg-[#fcd0b6] p-3 text-[#F57224] rounded-2xl">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-[#F57224] text-xs uppercase tracking-wide">Secure bKash/Nagad Escrow</h4>
                  <p className="text-[11px] text-gray-400 leading-normal mt-0.5">Payments monitored manually by hriidoo before shipping.</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 border-t md:border-t-0 md:border-x border-gray-200 pt-4 md:pt-0 md:px-6">
                <div className="bg-orange-100 p-3 text-[#F57224] rounded-2xl">
                  <ShoppingCart className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-[#F57224] text-xs uppercase tracking-wide">Unbeatable Low Prices</h4>
                  <p className="text-[11px] text-gray-400 leading-normal mt-0.5">Inspired by Daraz double 11 promotions.</p>
                </div>
              </div>

              <div className="flex items-center gap-4 border-t md:border-t-0 pt-4 md:pt-0">
                <div className="bg-orange-100 p-3 text-[#F57224] rounded-2xl">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-[#F57224] text-xs uppercase tracking-wide">Assured Genuine Products</h4>
                  <p className="text-[11px] text-gray-400 leading-normal mt-0.5 text-ellipsis">A trademark brand of Multinational Online Shop Bangladesh.</p>
                </div>
              </div>
            </div>

          </div>
        )}
      </div>

      {/* Styled Footer copyright block */}
      <Footer />

      {/* Cart Drawer Panel overlay slider */}
      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveFromCart}
        onCheckoutClick={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* Secure checkout form modal with bKash/Nagad */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        onOrderPlaced={handleOrderPlaced}
        onClearCart={() => setCart([])}
      />

    </div>
  );
}
