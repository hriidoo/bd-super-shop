import React, { useState, useEffect } from 'react';
import { 
  Lock, CheckCircle2, Plus, Edit, Trash2, LayoutDashboard, ShoppingCart, 
  Package, Check, X, LogIn, ServerCrash, Smartphone, KeyRound, AlertTriangle,
  Search, Download, TrendingUp, Coins, Users, Settings, Clock, Sliders, Eye,
  RefreshCw, Bell, Percent, Info, Save, FileSpreadsheet, UserCheck, ShieldCheck,
  ChevronRight, ArrowRight, ArrowUpRight, HelpCircle, Laptop, Settings2, SlidersHorizontal
} from 'lucide-react';
import { Product, Order, Category } from '../types';

interface AdminPanelProps {
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, status: 'Pending' | 'Approved' | 'Rejected') => void;
  onDeleteOrder?: (orderId: string) => void;
  onEditOrder?: (updatedOrder: Order) => void;
  products: Product[];
  onAddProduct: (newProduct: Product) => void;
  onEditProduct: (updatedProduct: Product) => void;
  onDeleteProduct: (productId: string) => void;
  adminLoggedIn: boolean;
  setAdminLoggedIn: (loggedIn: boolean) => void;
}

const CATEGORIES: Category[] = [
  'Electronics', 'Men\'s Fashion', 'Women\'s Fashion', 'Home & Living', 'Groceries', 'Beauty & Health'
];

interface AuditLog {
  id: string;
  time: string;
  action: string;
  type: 'info' | 'success' | 'warning' | 'danger';
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  orders,
  onUpdateOrderStatus,
  onDeleteOrder,
  onEditOrder,
  products,
  onAddProduct,
  onEditProduct,
  onDeleteProduct,
  adminLoggedIn,
  setAdminLoggedIn,
}) => {
  // Login credentials state
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Tab routing
  const [activeTab, setActiveTab] = useState<'metrics' | 'orders' | 'products' | 'settings'>('metrics');

  // Interactive filters
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<'All' | 'Pending' | 'Approved' | 'Rejected'>('All');
  const [orderPaymentFilter, setOrderPaymentFilter] = useState<'All' | 'bKash' | 'Nagad' | 'Rocket'>('All');
  const [orderSortField, setOrderSortField] = useState<'date' | 'amount'>('date');

  // Product Catalogue filters
  const [productSearch, setProductSearch] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState<Category | 'All'>('All');

  // Selected orders list for bulk operations
  const [selectedOrderIds, setSelectedOrderIds] = useState<string[]>([]);

  // Detailed Order Inspect & Edit Modal
  const [inspectingOrder, setInspectingOrder] = useState<Order | null>(null);
  const [editOrderName, setEditOrderName] = useState('');
  const [editOrderPhone, setEditOrderPhone] = useState('');
  const [editOrderAddress, setEditOrderAddress] = useState('');
  const [editOrderSender, setEditOrderSender] = useState('');
  const [editOrderTxId, setEditOrderTxId] = useState('');
  const [editOrderAmount, setEditOrderAmount] = useState('');
  const [editOrderMethod, setEditOrderMethod] = useState<'bKash' | 'Nagad' | 'Rocket'>('bKash');
  const [editOrderItems, setEditOrderItems] = useState<any[]>([]);

  // Product CRUD state
  const [isEditingProduct, setIsEditingProduct] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Product | null>(null);
  const [prodName, setProdName] = useState('');
  const [prodPrice, setProdPrice] = useState('');
  const [prodDiscountPrice, setProdDiscountPrice] = useState('');
  const [prodCategory, setProdCategory] = useState<Category>('Electronics');
  const [prodImage, setProdImage] = useState('');
  const [prodDescription, setProdDescription] = useState('');
  const [prodStock, setProdStock] = useState('20');
  const [prodIsFlashSale, setProdIsFlashSale] = useState(false);
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  // Dynamic Merchant Rules Settings (Cached state)
  const [bkashNumber, setBkashNumber] = useState(() => localStorage.getItem('sera_bkash_number') || '01700000000');
  const [nagadNumber, setNagadNumber] = useState(() => localStorage.getItem('sera_nagad_number') || '01900000000');
  const [rocketNumber, setRocketNumber] = useState(() => localStorage.getItem('sera_rocket_number') || '01500000000');
  const [deliveryCharge, setDeliveryCharge] = useState(() => localStorage.getItem('sera_delivery_charge') || '120');
  const [whatsappHotline, setWhatsappHotline] = useState(() => localStorage.getItem('sera_whatsapp_hotline') || 'https://wa.me/8801700000000');
  const [maintenanceMode, setMaintenanceMode] = useState(() => localStorage.getItem('sera_maintenance_mode') === 'true');
  const [merchantNotes, setMerchantNotes] = useState(() => localStorage.getItem('sera_merchant_notes') || 'Please pay the exact amount. Send Money to our official wallet number and keep the Transaction ID (TxID) safe.');

  // System states
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => {
    const cached = localStorage.getItem('sera_audit_logs');
    if (cached) {
      try { return JSON.parse(cached); } catch(e) {}
    }
    return [
      { id: 'log-1', time: '17:01:05Z', action: 'Merchant portal synchronized successfully with Cloud Dhaka nodes.', type: 'info' },
      { id: 'log-2', time: '17:02:40Z', action: 'Cached product catalogue indexes constructed (12 SKUs active).', type: 'success' },
    ];
  });

  const [simulatedLoad, setSimulatedLoad] = useState(false);
  const [showNotification, setShowNotification] = useState<string | null>(null);

  // Sync audit logs
  useEffect(() => {
    localStorage.setItem('sera_audit_logs', JSON.stringify(auditLogs));
  }, [auditLogs]);

  const addAuditLog = (action: string, type: 'info' | 'success' | 'warning' | 'danger' = 'info') => {
    const timeStr = new Date().toISOString().slice(11, 19) + 'Z';
    const newLog: AuditLog = {
      id: 'log-' + Math.floor(Math.random() * 100000),
      time: timeStr,
      action,
      type
    };
    setAuditLogs(prev => [newLog, ...prev.slice(0, 48)]);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'hriidoo' && password === 'Hriidoo1!') {
      setAdminLoggedIn(true);
      setLoginError('');
      localStorage.setItem('sera_admin_auth', 'true');
      addAuditLog('Administrator admin ID "hriidoo" authenticated from Dhaka gateway.', 'success');
    } else {
      setLoginError('Invalid Username or Password (case-sensitive). Please double check!');
      addAuditLog(`Failed admin login attempt with username: "${username}"`, 'danger');
    }
  };

  const handleLogout = () => {
    setAdminLoggedIn(false);
    localStorage.removeItem('sera_admin_auth');
    addAuditLog('Administrator user logged out securely.', 'info');
  };

  // Toast notifier
  const triggerNotification = (msg: string) => {
    setShowNotification(msg);
    setTimeout(() => {
      setShowNotification(null);
    }, 3000);
  };

  // Bulk status updates
  const handleBulkStatusChange = (status: 'Approved' | 'Rejected') => {
    if (selectedOrderIds.length === 0) return;
    selectedOrderIds.forEach(id => {
      onUpdateOrderStatus(id, status);
    });
    addAuditLog(`Bulk updated ${selectedOrderIds.length} orders to state [${status}].`, 'success');
    triggerNotification(`Successfully marked ${selectedOrderIds.length} orders as ${status}!`);
    setSelectedOrderIds([]);
  };

  // Bulk order deletions
  const handleBulkDelete = () => {
    if (selectedOrderIds.length === 0) return;
    if (onDeleteOrder) {
      selectedOrderIds.forEach(id => {
        onDeleteOrder(id);
      });
      addAuditLog(`Bulk deleted ${selectedOrderIds.length} orders from permanent logs.`, 'warning');
      triggerNotification(`Purged ${selectedOrderIds.length} orders from ledger database.`);
    } else {
      triggerNotification('Deletion interface not configured.');
    }
    setSelectedOrderIds([]);
  };

  // Select all visible / match filtered orders
  const toggleSelectAll = (visibleOrders: Order[]) => {
    const visibleIds = visibleOrders.map(o => o.id);
    const allSelected = visibleIds.every(id => selectedOrderIds.includes(id));
    if (allSelected) {
      setSelectedOrderIds(prev => prev.filter(id => !visibleIds.includes(id)));
    } else {
      setSelectedOrderIds(prev => {
        const union = new Set([...prev, ...visibleIds]);
        return Array.from(union);
      });
    }
  };

  // Save general merchant configurations state
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('sera_bkash_number', bkashNumber);
    localStorage.setItem('sera_nagad_number', nagadNumber);
    localStorage.setItem('sera_rocket_number', rocketNumber);
    localStorage.setItem('sera_delivery_charge', deliveryCharge);
    localStorage.setItem('sera_whatsapp_hotline', whatsappHotline);
    localStorage.setItem('sera_maintenance_mode', String(maintenanceMode));
    localStorage.setItem('sera_merchant_notes', merchantNotes);
    
    addAuditLog('Merchant payment variables and system configuration saved live.', 'success');
    triggerNotification('Settings configuration committed successfully!');
  };

  // Single Product operations (Submit/Add/Edit)
  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: { [key: string]: string } = {};
    if (!prodName.trim()) errors.name = "Title name required";
    if (!prodPrice || isNaN(Number(prodPrice))) errors.price = "Price numeric BDT amount required";
    if (prodDiscountPrice && isNaN(Number(prodDiscountPrice))) errors.discount = "Discount price must be numeric";
    if (!prodImage.trim()) errors.image = "Valid Image URL path required";
    if (!prodDescription.trim()) errors.desc = "Product specifications description required";

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      addAuditLog('Validation error failed on catalog SKU registration form.', 'warning');
      return;
    }

    const priceNum = Number(prodPrice);
    const discNum = prodDiscountPrice ? Number(prodDiscountPrice) : undefined;
    const stockNum = isNaN(Number(prodStock)) ? 10 : Number(prodStock);

    if (isEditingProduct && currentProduct) {
      const updatedProduct: Product = {
        ...currentProduct,
        name: prodName,
        price: priceNum,
        discountPrice: discNum,
        category: prodCategory,
        image: prodImage,
        description: prodDescription,
        stock: stockNum,
        isFlashSale: prodIsFlashSale
      };
      onEditProduct(updatedProduct);
      addAuditLog(`Product listing "${prodName}" specifications modified.`, 'info');
      triggerNotification(`Product "${prodName}" updated successfully!`);
      resetProductForm();
    } else {
      const newProduct: Product = {
        id: 'SKU-' + Math.floor(1000 + Math.random() * 9000),
        name: prodName,
        price: priceNum,
        discountPrice: discNum,
        category: prodCategory,
        image: prodImage,
        description: prodDescription,
        rating: 4.8,
        salesCount: 0,
        stock: stockNum,
        isFlashSale: prodIsFlashSale
      };
      onAddProduct(newProduct);
      addAuditLog(`Created new inventory item: SKU "${prodName}" BDT ${priceNum}`, 'success');
      triggerNotification(`Product SKU "${prodName}" added to the storefront!`);
      resetProductForm();
    }
  };

  const startEditProduct = (prod: Product) => {
    setCurrentProduct(prod);
    setProdName(prod.name);
    setProdPrice(prod.price.toString());
    setProdDiscountPrice(prod.discountPrice?.toString() ?? '');
    setProdCategory(prod.category as Category);
    setProdImage(prod.image);
    setProdDescription(prod.description);
    setProdStock(prod.stock.toString());
    setProdIsFlashSale(prod.isFlashSale);
    setIsEditingProduct(true);
    setFormErrors({});
    
    // Jump straight to form view
    triggerNotification(`Loaded specs for [${prod.name}]`);
  };

  const resetProductForm = () => {
    setIsEditingProduct(false);
    setCurrentProduct(null);
    setProdName('');
    setProdPrice('');
    setProdDiscountPrice('');
    setProdCategory('Electronics');
    setProdImage('');
    setProdDescription('');
    setProdStock('20');
    setProdIsFlashSale(false);
    setFormErrors({});
  };

  // Instant stock modifier click triggers
  const handleQuickStockAdjust = (p: Product, delta: number) => {
    const nextStock = Math.max(0, p.stock + delta);
    const updated: Product = {
      ...p,
      stock: nextStock
    };
    onEditProduct(updated);
    addAuditLog(`Stock volume for "${p.name}" adjusted to [${nextStock}] units.`, 'info');
  };

  // Dynamic status order updates
  const handleSingleStatusUpdate = (orderId: string, nextStatus: 'Pending' | 'Approved' | 'Rejected') => {
    onUpdateOrderStatus(orderId, nextStatus);
    addAuditLog(`Order ID #${orderId} verified status changed manually to [${nextStatus}].`, 'info');
    triggerNotification(`Order status designated as ${nextStatus}!`);
  };

  // Delete single Order from admin view
  const handleSingleOrderDelete = (orderId: string) => {
    if (confirm(`Are you absolutely sure you want to permanently delete Order #${orderId} from merchant logs?`)) {
      if (onDeleteOrder) {
        onDeleteOrder(orderId);
        addAuditLog(`Order ID #${orderId} has been deleted permanently from administration logs.`, 'warning');
        triggerNotification(`Order #${orderId} erased from database logs.`);
        if (inspectingOrder?.id === orderId) {
          setInspectingOrder(null);
        }
      } else {
        triggerNotification('Required deletion callback failed.');
      }
    }
  };

  // Order Details Modal Inspector states
  const openOrderInspector = (ord: Order) => {
    setInspectingOrder(ord);
    setEditOrderName(ord.customerName);
    setEditOrderPhone(ord.phone);
    setEditOrderAddress(ord.address);
    setEditOrderSender(ord.senderNumber);
    setEditOrderTxId(ord.transactionId);
    setEditOrderAmount(ord.totalAmount.toString());
    setEditOrderMethod(ord.paymentMethod);
    setEditOrderItems([...ord.items]);
  };

  const handleSaveInspectOrderChanges = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inspectingOrder) return;

    const updatedOrder: Order = {
      ...inspectingOrder,
      customerName: editOrderName,
      phone: editOrderPhone,
      address: editOrderAddress,
      senderNumber: editOrderSender,
      transactionId: editOrderTxId,
      totalAmount: Number(editOrderAmount) || inspectingOrder.totalAmount,
      paymentMethod: editOrderMethod,
      items: editOrderItems
    };

    if (onEditOrder) {
      onEditOrder(updatedOrder);
      addAuditLog(`Order specifications for #${inspectingOrder.id} successfully updated.`, 'success');
      triggerNotification(`Order #${inspectingOrder.id} saved!`);
      setInspectingOrder(null);
    } else {
      // In worst-case fallback, we update status just to force some reload triggers
      onUpdateOrderStatus(inspectingOrder.id, inspectingOrder.status);
      triggerNotification('Order editing fallback active. Settings cached.');
      setInspectingOrder(null);
    }
  };

  // Modify individual item quantity right in the active order
  const handleUpdateInspectItemQty = (index: number, quantityStr: string) => {
    const qty = parseInt(quantityStr) || 1;
    if (qty <= 0) return;
    const copied = [...editOrderItems];
    copied[index] = { ...copied[index], quantity: qty };
    setEditOrderItems(copied);

    // Re-tally total value dynamically
    const nextAmountTotal = copied.reduce((sum, item) => sum + (item.price * item.quantity), 120); // base standard delivery fixed BDT 120
    setEditOrderAmount(nextAmountTotal.toString());
  };

  // Purge an item from a customer invoice order
  const handleRemoveInspectItem = (index: number) => {
    if (editOrderItems.length <= 1) {
      alert('Orders must retain at least 1 product line item. Delete the whole order instead!');
      return;
    }
    const copied = editOrderItems.filter((_, idx) => idx !== index);
    setEditOrderItems(copied);

    // Re-tally total value dynamically
    const nextAmountTotal = copied.reduce((sum, item) => sum + (item.price * item.quantity), 120);
    setEditOrderAmount(nextAmountTotal.toString());
  };

  // Simulated CSV/Excel database downloading function
  const handleSimulatedExport = () => {
    setSimulatedLoad(true);
    addAuditLog('Initiated download of complete customer database and Ledger spreadsheet logs.', 'info');
    setTimeout(() => {
      setSimulatedLoad(false);
      // Generate nice CSV file raw output
      const csvHeaders = 'Order ID,Customer Name,Phone Number,Payment Method,Sender Mobile,TxID,Total Paid Amount (BDT),Order Status,Date Registered\n';
      const csvRows = orders.map(o => 
        `"${o.id}","${o.customerName}","${o.phone}","${o.paymentMethod}","${o.senderNumber}","${o.transactionId}",${o.totalAmount},"${o.status}","${o.orderDate}"`
      ).join('\n');
      
      const blob = new Blob([csvHeaders + csvRows], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', `SERADEAL_Ledger_Report_${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      addAuditLog(`Ledger Excel report file generated and dispatched for download (${orders.length} orders total).`, 'success');
      triggerNotification('Spreadsheet CSV download triggered!');
    }, 1200);
  };

  // Math Calculations for Dashboard metrics cards
  const revenueTotal = orders
    .filter(o => o.status === 'Approved')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const pendingRevenueEscrow = orders
    .filter(o => o.status === 'Pending')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const pendingCount = orders.filter(o => o.status === 'Pending').length;
  const approvedCount = orders.filter(o => o.status === 'Approved').length;
  const rejectedCount = orders.filter(o => o.status === 'Rejected').length;

  // Filter & sort orders
  const filteredOrders = orders.filter(ord => {
    const searchLow = orderSearch.toLowerCase();
    const matchesSearch = 
      ord.id.toLowerCase().includes(searchLow) ||
      ord.customerName.toLowerCase().includes(searchLow) ||
      ord.phone.includes(searchLow) ||
      ord.senderNumber.includes(searchLow) ||
      ord.transactionId.toLowerCase().includes(searchLow) ||
      ord.items.some(it => it.productName.toLowerCase().includes(searchLow));

    const matchesStatus = orderStatusFilter === 'All' || ord.status === orderStatusFilter;
    const matchesPayment = orderPaymentFilter === 'All' || ord.paymentMethod === orderPaymentFilter;

    return matchesSearch && matchesStatus && matchesPayment;
  }).sort((a, b) => {
    if (orderSortField === 'amount') {
      return b.totalAmount - a.totalAmount;
    }
    // Default system date sort - newest entries top
    return new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime();
  });

  // Filter Catalog Products
  const filteredProducts = products.filter(p => {
    const searchLow = productSearch.toLowerCase();
    const matchesSearch = p.name.toLowerCase().includes(searchLow) || p.description.toLowerCase().includes(searchLow) || p.id.toLowerCase().includes(searchLow);
    const matchesCategory = productCategoryFilter === 'All' || p.category === productCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Render Secured admin gate lock layout
  if (!adminLoggedIn) {
    return (
      <div className="max-w-md mx-auto my-12 p-8 bg-white border border-gray-150 rounded-3xl shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 bg-red-50 text-[#F57224] rounded-full flex items-center justify-center mx-auto mb-2 animate-bounce">
            <Lock className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-black tracking-tight text-gray-800 uppercase font-sans">SERA DEAL Control</h2>
          <p className="text-xs text-gray-400 max-w-xs mx-auto">
            Authorized admin gateway for <strong>Multinational Online Shop Ltd</strong>. Enter official credentials to audit transactions.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-[10px] font-bold text-gray-500 mb-1.5 uppercase font-mono tracking-wider">Username</label>
            <input
              type="text"
              placeholder="Enter hriidoo"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full text-xs p-3 border border-gray-200 focus:border-[#F57224] focus:ring-1 focus:ring-orange-100 rounded-xl outline-none transition-all placeholder-gray-400 font-mono"
              required
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-gray-500 mb-1.5 uppercase font-mono tracking-wider">Password</label>
            <input
              type="password"
              placeholder="Enter Hriidoo1!"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full text-xs p-3 border border-gray-200 focus:border-[#F57224] focus:ring-1 focus:ring-orange-100 rounded-xl outline-none transition-all placeholder-gray-400 font-mono"
              required
            />
          </div>

          {loginError && (
            <div className="p-3 bg-red-50 text-red-600 text-[11px] rounded-xl leading-relaxed flex items-center gap-2 border border-red-100">
              <AlertTriangle className="w-4 h-4 shrink-0 text-red-500" />
              <span>{loginError}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-[#F57224] hover:bg-[#e05e14] text-white py-3.5 rounded-xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all hover:shadow-lg active:scale-[0.98] cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            Authenticate Merchant ID
          </button>
        </form>

        <div className="bg-gray-50 p-4 rounded-2xl text-center border border-gray-100 font-mono text-[10px] text-gray-400 leading-normal space-y-1">
          <p>UTC Real-Time Core Synchronizer Secured</p>
          <p className="text-gray-300">ADMIN: hriidoo | PW: Hriidoo1!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto px-4 my-8 font-sans">
      
      {/* Toast Alert Banner */}
      {showNotification && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1e1e1e] text-orange-200 px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 border border-zinc-800 animate-slide-up">
          <Bell className="w-4 h-4 text-orange-500 animate-swing" />
          <span className="text-xs font-mono font-semibold">{showNotification}</span>
        </div>
      )}

      {/* Top Banner & Control Node Diagnostics */}
      <div className="bg-white border border-gray-150 p-4 md:p-6 rounded-3xl shadow-sm flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping"></span>
            <span className="text-[10px] font-mono font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded uppercase">
              Operational Dhaka Terminal
            </span>
            <span className="text-[10px] font-mono text-gray-400">• v2.4 (Multinational Core)</span>
          </div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight flex items-center gap-2 uppercase">
            <KeyRound className="w-6 h-6 text-[#F57224]" />
            Sera Deal Backoffice Management
          </h1>
          <p className="text-xs text-gray-400 max-w-2xl leading-relaxed">
            Ultimate partner admin interface for <strong>Multinational Online Shop Ltd</strong>. Process payment transfers, manage database states, adjust item stock, configure instruction files, and track user checkout histories.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 bg-gray-50 p-3 rounded-2xl border border-gray-100 font-mono text-xs">
          <div className="text-gray-500 text-right hidden sm:block">
            <p className="text-[10px]">CURRENT MERCHANT ID</p>
            <p className="font-extrabold text-gray-800">hriidoo (Sera Partner)</p>
          </div>
          <button 
            onClick={handleLogout}
            className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-100 px-4 py-2 rounded-xl text-xs font-bold transition-all hover:shadow-xs cursor-pointer inline-flex items-center gap-1.5"
          >
            <X className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </div>

      {/* Navigation Tabs and High-Level Counts */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-200 pb-3">
        <div className="flex flex-wrap gap-2 bg-gray-100/80 p-1.5 rounded-2xl w-full md:w-auto">
          <button
            onClick={() => setActiveTab('metrics')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 outline-none transition-all cursor-pointer flex-1 md:flex-none ${
              activeTab === 'metrics' 
                ? 'bg-white text-[#F57224] shadow-sm font-black' 
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            Live Dashboard
          </button>
          
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 outline-none transition-all cursor-pointer flex-1 md:flex-none ${
              activeTab === 'orders' 
                ? 'bg-white text-[#F57224] shadow-sm font-black' 
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            Orders Ledger
            <span className="bg-[#f5722415] text-[#F57224] text-[10px] px-2 py-0.5 rounded-full font-mono font-black border border-[#f5722425]">
              {orders.length}
            </span>
          </button>
          
          <button
            onClick={() => setActiveTab('products')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 outline-none transition-all cursor-pointer flex-1 md:flex-none ${
              activeTab === 'products' 
                ? 'bg-white text-[#F57224] shadow-sm font-black' 
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            <Package className="w-4 h-4" />
            Products & Assets
            <span className="bg-gray-200 text-gray-700 text-[10px] px-2 py-0.5 rounded-full font-mono font-black">
              {products.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 outline-none transition-all cursor-pointer flex-1 md:flex-none ${
              activeTab === 'settings' 
                ? 'bg-white text-[#F57224] shadow-sm font-black' 
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            <Settings className="w-4 h-4" />
            Rules Config
          </button>
        </div>

        <div className="text-xs font-mono text-gray-400 self-end md:self-auto uppercase flex items-center gap-1.5 bg-white p-2 rounded-xl border border-gray-150">
          <Clock className="w-3.5 h-3.5 text-gray-300" />
          <span>Synchronizer Log: {orders.length} Trxs Total</span>
        </div>
      </div>

      {/* RENDER ACTIVE TAB */}
      
      {/* 1. TAB: METRICS DASHBOARD */}
      {activeTab === 'metrics' && (
        <div className="space-y-6">
          {/* Quick Bento Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* 1. Approved Revenue */}
            <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-xs relative overflow-hidden group hover:shadow-md transition-all">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-full -mr-8 -mt-8 text-emerald-500/20 flex items-center justify-center font-extrabold group-hover:scale-110 transition-transform">
                <Coins className="w-12 h-12 rotate-12" />
              </div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">Approved Revenue</p>
              <h3 className="text-2xl font-black text-gray-900 font-mono mt-2 flex items-baseline gap-1">
                ৳{revenueTotal.toLocaleString()}
                <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-1.5 rounded uppercase">Verified</span>
              </h3>
              <p className="text-[11px] text-gray-400 mt-2 font-mono">From {approvedCount} audited credit clearances</p>
            </div>

            {/* 2. Escrow Audits queue value */}
            <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-xs relative overflow-hidden group hover:shadow-md transition-all">
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-50 rounded-full -mr-8 -mt-8 text-amber-500/20 flex items-center justify-center font-extrabold group-hover:scale-110 transition-transform">
                <Clock className="w-12 h-12" />
              </div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">Escrow Pending</p>
              <h3 className="text-2xl font-black text-amber-600 font-mono mt-2 flex items-baseline gap-1">
                ৳{pendingRevenueEscrow.toLocaleString()}
                <span className="text-[10px] rotate-6 text-amber-600 font-bold bg-amber-50 px-1.5 rounded uppercase pulse">Pending</span>
              </h3>
              <p className="text-[11px] text-gray-400 mt-2 font-mono">{pendingCount} orders waiting for TxID manual match</p>
            </div>

            {/* 3. Success Ratio */}
            <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-xs relative overflow-hidden group hover:shadow-md transition-all">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-full -mr-8 -mt-8 text-blue-500/20 flex items-center justify-center font-extrabold group-hover:scale-110 transition-transform">
                <TrendingUp className="w-12 h-12" />
              </div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">Transaction Success</p>
              <h3 className="text-2xl font-black text-gray-800 font-mono mt-2">
                {orders.length > 0 ? Math.round((approvedCount / orders.length) * 100) : 100}%
              </h3>
              <div className="flex gap-1.5 text-[10px] font-mono text-gray-400 mt-2">
                <span className="text-emerald-600 font-bold">{approvedCount} Appr</span> •
                <span className="text-amber-600 font-bold">{pendingCount} Pend</span> •
                <span className="text-red-500 font-bold">{rejectedCount} Rej</span>
              </div>
            </div>

            {/* 4. Active Catalog products */}
            <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-xs relative overflow-hidden group hover:shadow-md transition-all">
              <div className="absolute top-0 right-0 w-24 h-24 bg-orange-50 rounded-full -mr-8 -mt-8 text-[#F57224]/20 flex items-center justify-center font-extrabold group-hover:scale-110 transition-transform">
                <Package className="w-12 h-12" />
              </div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">Inventory SKUs Listed</p>
              <h3 className="text-2xl font-black text-gray-900 font-mono mt-2">{products.length} Items</h3>
              <p className="text-[10px] text-gray-400 mt-2 flex items-center gap-1 font-mono">
                <span className="w-2 h-2 rounded bg-orange-500"></span>
                {products.filter(p => p.stock <= 5).length} items are running low on stock!
              </p>
            </div>
          </div>

          {/* Graphical Reports and Diagnostics Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Custom Visual SVG Activity Graph Block */}
            <div className="lg:col-span-8 bg-white border border-gray-150 rounded-2xl p-6 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wide flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-[#F57224]" />
                    Escrow Transaction Volume Trends
                  </h3>
                  <p className="text-[11px] text-gray-400">Graphical visualization of recent customer transaction values and approvals ratio</p>
                </div>
                <div className="flex gap-2 text-[10px] font-mono bg-gray-50 border border-gray-100 p-1.5 rounded-lg">
                  <span className="flex items-center gap-1 text-gray-500 font-bold"><span className="w-2 h-2 rounded-full bg-[#F57224]"></span> Transaction</span>
                  <span className="flex items-center gap-1 text-gray-500 font-bold"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> Approved</span>
                </div>
              </div>

              {/* Standard SVG Line chart */}
              <div className="w-full h-56 bg-gradient-to-b from-gray-50 to-white border border-gray-100 rounded-xl p-4 relative flex flex-col justify-between">
                {orders.length === 0 ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 text-xs">
                    <ServerCrash className="w-8 h-8 mb-2" />
                    <span>Provide live customer orders to populate trends.</span>
                  </div>
                ) : (
                  <>
                    <div className="absolute top-6 left-12 right-6 bottom-12 flex flex-col justify-between pointer-events-none">
                      <div className="border-t border-gray-200/50 w-full h-0"></div>
                      <div className="border-t border-gray-200/50 w-full h-0"></div>
                      <div className="border-t border-gray-200/50 w-full h-0"></div>
                      <div className="border-t border-gray-200/50 w-full h-0"></div>
                    </div>

                    {/* SVG Vector Path representation */}
                    <div className="w-full h-full relative z-10 pl-8 pb-8">
                      <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
                        {/* Transaction Line */}
                        <path
                          d={orders.reduce((acc, o, i) => {
                            const x = (i / Math.max(1, orders.length - 1)) * 100;
                            const maxVal = Math.max(...orders.map(o => o.totalAmount), 10000);
                            const y = 90 - (o.totalAmount / maxVal) * 80;
                            return acc + `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                          }, '')}
                          fill="none"
                          stroke="#F57224"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        {/* Area glow */}
                        <path
                          d={orders.reduce((acc, o, i) => {
                            const x = (i / Math.max(1, orders.length - 1)) * 100;
                            const maxVal = Math.max(...orders.map(o => o.totalAmount), 10000);
                            const y = 90 - (o.totalAmount / maxVal) * 80;
                            return acc + `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                          }, '') + ` L 100 90 L 0 90 Z`}
                          fill="url(#orange-glow)"
                          opacity="0.08"
                        />
                        <defs>
                          <linearGradient id="orange-glow" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#F57224" />
                            <stop offset="100%" stopColor="#ffffff" />
                          </linearGradient>
                        </defs>
                        {/* Dots */}
                        {orders.map((o, i) => {
                          const x = (i / Math.max(1, orders.length - 1)) * 100;
                          const maxVal = Math.max(...orders.map(o => o.totalAmount), 10000);
                          const y = 90 - (o.totalAmount / maxVal) * 80;
                          return (
                            <circle
                              key={o.id}
                              cx={x}
                              cy={y}
                              r="3.5"
                              fill={o.status === 'Approved' ? '#10B981' : o.status === 'Rejected' ? '#EF4444' : '#F57224'}
                              className="cursor-pointer hover:r-5 transition-all"
                            />
                          );
                        })}
                      </svg>
                    </div>

                    <div className="flex justify-between pl-8 text-[9px] font-mono text-gray-400">
                      <span>Older logs</span>
                      <span>Chronological Timeline</span>
                      <span>Latest Real-Time Logs</span>
                    </div>
                  </>
                )}
              </div>

              {/* Grid with breakdown statistics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="bg-gray-50 border border-gray-100 p-3.5 rounded-xl text-center space-y-1">
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Average Invoice Value</span>
                  <p className="text-md font-extrabold text-gray-800 font-mono">
                    ৳{orders.length > 0 ? Math.round(orders.reduce((sum,o)=>sum+o.totalAmount,0)/orders.length).toLocaleString() : '0'} BDT
                  </p>
                </div>
                <div className="bg-gray-50 border border-gray-100 p-3.5 rounded-xl text-center space-y-1">
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">bKash Dominance</span>
                  <p className="text-md font-extrabold text-[#F57224] font-mono">
                    {orders.length > 0 ? Math.round((orders.filter(o=>o.paymentMethod==='bKash').length / orders.length)*100) : '0'}%
                  </p>
                </div>
                <div className="bg-gray-50 border border-gray-100 p-3.5 rounded-xl text-center space-y-1">
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">System Health Ratio</span>
                  <p className="text-md font-extrabold text-emerald-600 font-mono">99.98% SLA</p>
                </div>
              </div>
            </div>

            {/* Live Operational Audit logs and fast actions */}
            <div className="lg:col-span-4 bg-white border border-gray-150 rounded-2xl p-6 shadow-xs flex flex-col justify-between space-y-4">
              <div className="space-y-1.5">
                <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wide flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#F57224]" />
                  Internal Activity Audits
                </h3>
                <p className="text-[11px] text-gray-400">Immediate log records generated from administrative sessions</p>
              </div>

              <div className="flex-1 overflow-y-auto max-h-[220px] divide-y divide-gray-100 pr-1 space-y-2 mt-2">
                {auditLogs.map((log) => (
                  <div key={log.id} className="pt-2 text-[11px] space-y-0.5 leading-normal">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-mono text-gray-400 font-bold">{log.time}</span>
                      <span className={`text-[8px] font-mono px-1 rounded uppercase font-bold ${
                        log.type === 'success' ? 'bg-emerald-50 text-emerald-600' :
                        log.type === 'warning' ? 'bg-amber-50 text-amber-600' :
                        log.type === 'danger' ? 'bg-red-50 text-red-650' : 'bg-gray-100 text-gray-500'
                      }`}>{log.type}</span>
                    </div>
                    <p className="text-gray-600 font-sans">{log.action}</p>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-gray-100">
                <button
                  onClick={handleSimulatedExport}
                  disabled={simulatedLoad}
                  className="w-full bg-gray-900 hover:bg-gray-800 disabled:bg-gray-200 text-white font-black text-[10px] uppercase tracking-wider py-3 rounded-xl flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] cursor-pointer shadow-xs"
                >
                  {simulatedLoad ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      Downloading Ledger Sheet...
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      Download Excel Ledger Report
                    </>
                  )}
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 2. TAB: ADVANCED ORDERS LEDGER */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          {/* Filters, Controls and Search console container */}
          <div className="bg-white border border-gray-150 p-5 rounded-2xl shadow-xs space-y-4">
            <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by ID, name, mobile, TxID or specific items listed..."
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-3 border border-gray-200 focus:border-[#F57224] focus:ring-1 focus:ring-orange-100 rounded-xl outline-none text-xs"
                />
              </div>

              {/* Status filtering line */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-mono tracking-wider font-extrabold text-gray-400 uppercase">State:</span>
                {(['All', 'Pending', 'Approved', 'Rejected'] as const).map(state => (
                  <button
                    key={state}
                    onClick={() => setOrderStatusFilter(state)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      orderStatusFilter === state
                        ? 'bg-gray-900 text-white'
                        : 'bg-gray-50 border border-gray-150 text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {state}
                  </button>
                ))}
              </div>

              {/* Payment channel filtering */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-mono tracking-wider font-extrabold text-gray-400 uppercase">Method:</span>
                {(['All', 'bKash', 'Nagad', 'Rocket'] as const).map(pm => (
                  <button
                    key={pm}
                    onClick={() => setOrderPaymentFilter(pm)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      orderPaymentFilter === pm
                        ? 'bg-orange-50 border border-orange-200 text-[#F57224] font-black'
                        : 'bg-gray-50 border border-gray-150 text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {pm}
                  </button>
                ))}
              </div>
            </div>

            {/* Extra Bulk Panel Controls if items selected */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-3 border-t border-gray-100">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-mono text-gray-550">
                  Total Matching: <strong className="text-gray-900">{filteredOrders.length}</strong> orders (Selected: <strong className="text-[#F57224]">{selectedOrderIds.length}</strong>)
                </span>
                {selectedOrderIds.length > 0 && (
                  <button 
                    onClick={() => setSelectedOrderIds([])} 
                    className="text-red-500 hover:underline font-bold text-[10px] uppercase font-mono ml-2 border border-red-100 bg-red-50/50 px-2 py-0.5 rounded-md"
                  >
                    Clear Selection
                  </button>
                )}
              </div>

              {selectedOrderIds.length > 0 && (
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <span className="text-[10px] font-mono uppercase text-gray-400 font-bold hidden xl:inline">Bulk Updates:</span>
                  <button
                    onClick={() => handleBulkStatusChange('Approved')}
                    className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-[10px] uppercase px-3 py-2 rounded-lg flex-1 sm:flex-none inline-flex items-center justify-center gap-1 cursor-pointer transition-all"
                  >
                    <Check className="w-3.5 h-3.5" /> Approve Selected
                  </button>
                  <button
                    onClick={() => handleBulkStatusChange('Rejected')}
                    className="bg-red-505 bg-red-500 hover:bg-red-600 text-white font-bold text-[10px] uppercase px-3 py-2 rounded-lg flex-1 sm:flex-none inline-flex items-center justify-center gap-1 cursor-pointer transition-all"
                  >
                    <X className="w-3.5 h-3.5" /> Reject Selected
                  </button>
                  <button
                    onClick={handleBulkDelete}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-200 font-bold text-[10px] uppercase px-3 py-2 rounded-lg flex-1 sm:flex-none inline-flex items-center justify-center gap-1 cursor-pointer transition-all"
                    title="Delete permanently"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-gray-500" /> Purge Logs
                  </button>
                </div>
              )}

              <div className="flex gap-2">
                <select 
                  value={orderSortField} 
                  onChange={(e) => setOrderSortField(e.target.value as any)}
                  className="text-xs p-1.5 focus:border-[#F57224] focus:ring-1 focus:ring-orange-100 bg-white border border-gray-200 rounded-lg cursor-pointer font-mono outline-none"
                >
                  <option value="date">Sort: Newest First</option>
                  <option value="amount">Sort: Value High to Low</option>
                </select>
                <button
                  onClick={handleSimulatedExport}
                  className="bg-orange-50 hover:bg-orange-100 text-[#F57224] border border-[#fddbd3] px-3 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-1"
                >
                  <FileSpreadsheet className="w-4 h-4" /> Export CSV
                </button>
              </div>
            </div>
          </div>

          {/* Orders queue display table */}
          {filteredOrders.length === 0 ? (
            <div className="border border-dashed border-gray-200 rounded-3xl p-16 text-center text-gray-400 space-y-4 bg-white">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-300">
                <ServerCrash className="w-8 h-8" />
              </div>
              <p className="font-semibold text-gray-650">No clients match the active filter definitions.</p>
              <p className="text-xs text-gray-400 max-w-sm mx-auto">
                Modify your text search parameters, adjust the status selectors, or write mock order logs from the customer storefront side.
              </p>
            </div>
          ) : (
            <div className="bg-white border border-gray-150 rounded-2xl overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-150 text-gray-500 text-[10px] uppercase font-mono tracking-wider">
                      <th className="py-4 px-5 w-10">
                        <input
                          type="checkbox"
                          checked={filteredOrders.length > 0 && filteredOrders.every(o => selectedOrderIds.includes(o.id))}
                          onChange={() => toggleSelectAll(filteredOrders)}
                          className="w-4 h-4 accent-[#F57224] border-gray-300 rounded cursor-pointer"
                        />
                      </th>
                      <th className="py-4 px-4 font-bold">Order Details & Date</th>
                      <th className="py-4 px-4 font-bold">Billing customer</th>
                      <th className="py-4 px-4 font-bold">Invoiced Cart Products</th>
                      <th className="py-4 px-4 font-bold">Payment Method & TxID</th>
                      <th className="py-4 px-4 font-bold">Invoice Value</th>
                      <th className="py-4 px-4 font-bold">Verify Status</th>
                      <th className="py-4 px-5 text-right font-bold">System Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-xs text-secondary">
                    {filteredOrders.map((ord) => {
                      const isSelected = selectedOrderIds.includes(ord.id);
                      return (
                        <tr 
                          key={ord.id} 
                          className={`hover:bg-orange-50/10 transition-colors ${isSelected ? 'bg-orange-50/20' : ''}`}
                        >
                          {/* Selection Checkbox */}
                          <td className="py-4 px-5">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => {
                                setSelectedOrderIds(prev => 
                                  prev.includes(ord.id) 
                                    ? prev.filter(id => id !== ord.id) 
                                    : [...prev, ord.id]
                                );
                              }}
                              className="w-4 h-4 accent-[#F57224] border-gray-300 rounded cursor-pointer"
                            />
                          </td>

                          {/* ID & Date */}
                          <td className="py-4 px-4 space-y-1">
                            <div className="flex items-center gap-1">
                              <p className="font-mono font-extrabold text-[#F57224] text-xs uppercase">{ord.id}</p>
                              <span className="text-[9px] font-mono bg-gray-100 text-gray-500 px-1 rounded">2026-UTC</span>
                            </div>
                            <p className="text-[10px] text-gray-400 font-mono tracking-tight flex items-center gap-1">
                              <Clock className="w-3 h-3 text-gray-300" />
                              {ord.orderDate}
                            </p>
                          </td>

                          {/* Billing Customer */}
                          <td className="py-4 px-4 space-y-1 max-w-[200px]">
                            <p className="font-black text-gray-800 text-xs line-clamp-1">{ord.customerName}</p>
                            <a 
                              href={`tel:${ord.phone}`} 
                              className="text-xs font-mono font-bold text-gray-500 hover:text-[#F57224] block transition-colors bg-gray-50 px-1.5 py-0.5 rounded border border-gray-150 w-max"
                            >
                              {ord.phone}
                            </a>
                            <p className="text-[10px] text-gray-400 font-sans line-clamp-1 leading-snug" title={ord.address}>
                              {ord.address}
                            </p>
                          </td>

                          {/* Items Thumbnail details */}
                          <td className="py-4 px-4 space-y-1.5 max-w-[220px]">
                            <div className="flex flex-col gap-1 max-h-[120px] overflow-y-auto">
                              {ord.items.map((it, idx) => (
                                <div key={idx} className="flex items-center gap-1.5 bg-gray-50 border border-gray-100 p-1 rounded-lg">
                                  <img 
                                    src={it.productImage} 
                                    alt={it.productName} 
                                    className="w-6 h-6 object-cover rounded border border-gray-250 shrink-0"
                                  />
                                  <span className="text-[10px] text-gray-605 font-bold line-clamp-1 flex-1 leading-tight">
                                    {it.productName}
                                  </span>
                                  <span className="font-mono text-[9px] font-black text-[#F57224] bg-orange-50 px-1 rounded border border-orange-100">
                                    x{it.quantity}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </td>

                          {/* Payment information channels */}
                          <td className="py-4 px-4 space-y-1.5">
                            <span className={`inline-flex items-center gap-1 font-mono text-[10px] font-black px-2 py-0.5 rounded-lg border ${
                              ord.paymentMethod === 'bKash' 
                                ? 'bg-pink-50 border-pink-100 text-pink-600' 
                                : ord.paymentMethod === 'Nagad' 
                                ? 'bg-orange-50 border-orange-100 text-orange-600'
                                : 'bg-violet-50 border-violet-100 text-violet-600'
                            }`}>
                              <Smartphone className="w-3 h-3" />
                              {ord.paymentMethod}
                            </span>
                            <p className="text-[9px] text-gray-400 font-mono">From Account: {ord.senderNumber}</p>
                            <div className="text-[10px] font-mono text-gray-800 bg-gray-100 px-1.5 py-0.5 rounded border border-gray-200 inline-block uppercase font-bold tracking-wide">
                              TxID: <strong className="text-blue-700">{ord.transactionId || 'N/A'}</strong>
                            </div>
                          </td>

                          {/* Order Value BDT */}
                          <td className="py-4 px-4 font-mono">
                            <p className="font-extrabold text-gray-900 text-xs">৳{ord.totalAmount.toLocaleString()}</p>
                            <span className="text-[9px] text-gray-400 block tracking-tighter">Delivery Inc. (৳120)</span>
                          </td>

                          {/* Verify Status badges */}
                          <td className="py-4 px-4">
                            <span className={`inline-block font-mono font-black text-[9px] px-2.5 py-1 rounded-full uppercase border ${
                              ord.status === 'Approved' 
                                ? 'bg-emerald-50 text-emerald-600 border-emerald-100' 
                                : ord.status === 'Rejected' 
                                ? 'bg-red-50 text-red-650 border-red-100' 
                                : 'bg-amber-50 text-amber-600 border-amber-100 animate-pulse'
                            }`}>
                              {ord.status}
                            </span>
                          </td>

                          {/* Action Items */}
                          <td className="py-4 px-5 text-right">
                            <div className="flex justify-end gap-1.5">
                              {/* Open detailed inspector */}
                              <button
                                onClick={() => openOrderInspector(ord)}
                                className="p-1.5 hover:bg-gray-100 border border-gray-250 text-gray-600 rounded-lg transition-colors outline-none cursor-pointer"
                                title="Inspect/Edit Transaction Specifications"
                              >
                                <Eye className="w-3.5 h-3.5 text-gray-700" />
                              </button>

                              {ord.status === 'Pending' ? (
                                <>
                                  <button
                                    onClick={() => handleSingleStatusUpdate(ord.id, 'Approved')}
                                    className="bg-emerald-500 hover:bg-emerald-600 text-white p-1.5 rounded-lg flex items-center justify-center gap-1 transition-all font-bold text-[10px] uppercase px-2 shadow-xs cursor-pointer"
                                  >
                                    <Check className="w-3.5 h-3.5SB" />
                                    Approve
                                  </button>
                                  <button
                                    onClick={() => handleSingleStatusUpdate(ord.id, 'Rejected')}
                                    className="bg-red-500 hover:bg-red-600 text-white p-1.5 rounded-lg flex items-center justify-center gap-1 transition-all font-bold text-[10px] uppercase px-2 shadow-xs cursor-pointer"
                                  >
                                    <X className="w-3.5 h-3.5" />
                                    Reject
                                  </button>
                                </>
                              ) : (
                                <button
                                  onClick={() => handleSingleStatusUpdate(ord.id, 'Pending')}
                                  className="text-[9px] font-mono font-bold text-[#F57224] hover:underline bg-orange-50 px-2 py-1 rounded border border-orange-100"
                                >
                                  Re-verify Trx
                                </button>
                              )}

                              <button
                                onClick={() => handleSingleOrderDelete(ord.id)}
                                className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer border border-transparent"
                                title="Delete Order"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>

                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3. TAB: ADVANCED PRODUCT CATALOGUE (CRUD) */}
      {activeTab === 'products' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left specification form: Create/Edit item listing */}
          <div className="lg:col-span-5 bg-white border border-gray-150 p-6 rounded-2xl shadow-xs space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-gray-100">
              <h3 className="text-sm font-extrabold text-gray-950 uppercase tracking-wide flex items-center gap-2">
                <Plus className="w-4 h-4 text-[#F57224]" />
                {isEditingProduct ? 'Specs Editor' : 'Upload New Product Line'}
              </h3>
              {isEditingProduct && (
                <button 
                  onClick={resetProductForm}
                  className="text-xs text-[#F57224] font-bold hover:underline inline-flex items-center gap-0.5"
                >
                  <RefreshCw className="w-3 h-3" /> Add Mode
                </button>
              )}
            </div>

            <form onSubmit={handleProductSubmit} className="space-y-4 text-xs text-gray-750">
              <div>
                <label className="block text-[10px] font-mono font-bold text-gray-500 mb-1 uppercase tracking-widest">Global Product Title *</label>
                <input
                  type="text"
                  placeholder="e.g. Huawei MatePad Pro 12.6 LTE"
                  value={prodName}
                  onChange={(e) => setProdName(e.target.value)}
                  className={`w-full text-xs p-3 border rounded-xl outline-none transition-all ${
                    formErrors.name ? 'border-red-550 bg-red-50/10' : 'border-gray-200 focus:border-[#F57224]'
                  }`}
                />
                {formErrors.name && <p className="text-red-500 text-[10px] mt-1 font-mono">{formErrors.name}</p>}
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                {/* Regular Price */}
                <div>
                  <label className="block text-[10px] font-mono font-bold text-gray-500 mb-1 uppercase tracking-widest">Regular Price (৳) *</label>
                  <input
                    type="number"
                    placeholder="e.g. 59990"
                    value={prodPrice}
                    onChange={(e) => setProdPrice(e.target.value)}
                    className={`w-full text-xs p-3 border rounded-xl outline-none transition-all ${
                      formErrors.price ? 'border-red-550 bg-red-50/10' : 'border-gray-200 focus:border-[#F57224]'
                    }`}
                  />
                  {formErrors.price && <p className="text-red-500 text-[10px] mt-1 font-mono">{formErrors.price}</p>}
                </div>

                {/* Campaign Sale/Discount Price */}
                <div>
                  <label className="block text-[10px] font-mono font-bold text-gray-500 mb-1 uppercase tracking-widest">Promo price (৳)</label>
                  <input
                    type="number"
                    placeholder="e.g. 52990"
                    value={prodDiscountPrice}
                    onChange={(e) => setProdDiscountPrice(e.target.value)}
                    className="w-full text-xs p-3 border border-gray-200 focus:border-[#F57224] rounded-xl outline-none transition-all"
                  />
                  <p className="text-[9px] text-gray-400 mt-0.5">Applies discount badge on storefront instantly</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                {/* Category selectors */}
                <div>
                  <label className="block text-[10px] font-mono font-bold text-gray-500 mb-1 uppercase tracking-widest">Vessel Category</label>
                  <select
                    value={prodCategory}
                    onChange={(e) => setProdCategory(e.target.value as Category)}
                    className="w-full text-xs p-3 border border-gray-200 focus:border-[#F57224] rounded-xl outline-none bg-white transition-all cursor-pointer"
                  >
                    {CATEGORIES.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                {/* Original Inventory limits */}
                <div>
                  <label className="block text-[10px] font-mono font-bold text-gray-500 mb-1 uppercase tracking-widest">Initial Inventory Stock</label>
                  <input
                    type="number"
                    placeholder="25"
                    value={prodStock}
                    onChange={(e) => setProdStock(e.target.value)}
                    className="w-full text-xs p-3 border border-gray-200 focus:border-[#F57224] rounded-xl outline-none transition-all"
                  />
                </div>
              </div>

              {/* Image path assets link */}
              <div>
                <label className="block text-[10px] font-mono font-bold text-gray-500 mb-1 uppercase tracking-widest">Image URL link *</label>
                <input
                  type="text"
                  placeholder="https://images.unsplash.com/photo-..."
                  value={prodImage}
                  onChange={(e) => setProdImage(e.target.value)}
                  className={`w-full text-xs p-3 border rounded-xl outline-none transition-all ${
                    formErrors.image ? 'border-red-550 bg-red-50/10' : 'border-gray-200 focus:border-[#F57224]'
                  }`}
                />
                {formErrors.image && <p className="text-red-550 text-red-500 text-[10px] mt-1 font-mono">{formErrors.image}</p>}
                
                {prodImage && (
                  <div className="mt-3 w-full h-28 rounded-xl overflow-hidden border border-gray-150 bg-gray-50 flex items-center justify-center relative">
                    <img 
                      src={prodImage} 
                      alt="Product Spec Preview" 
                      className="h-full object-contain"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1594732806456-680000000000?q=80&w=300&auto=format&fit=crop';
                      }}
                    />
                    <span className="absolute bottom-2 right-2 bg-gray-900/80 text-white font-mono text-[9px] px-2 py-0.5 rounded uppercase">Vessel Preview</span>
                  </div>
                )}
              </div>

              {/* Detailed specification overview text */}
              <div>
                <label className="block text-[10px] font-mono font-bold text-gray-500 mb-1 uppercase tracking-widest">Description specs *</label>
                <textarea
                  rows={4}
                  placeholder="Write clear, detailed product features and delivery timeline details..."
                  value={prodDescription}
                  onChange={(e) => setProdDescription(e.target.value)}
                  className={`w-full text-xs p-3 border rounded-xl outline-none transition-all resize-none ${
                    formErrors.desc ? 'border-red-550 bg-red-50/10' : 'border-gray-200 focus:border-[#F57224]'
                  }`}
                />
                {formErrors.desc && <p className="text-red-500 text-[10px] mt-1 font-mono">{formErrors.desc}</p>}
              </div>

              {/* Standard active Promotion toggles */}
              <div className="bg-orange-50/50 border border-orange-100 p-3 rounded-xl flex items-center gap-2">
                <input
                  type="checkbox"
                  id="prodIsFlashSaleToggle"
                  checked={prodIsFlashSale}
                  onChange={(e) => setProdIsFlashSale(e.target.checked)}
                  className="w-4 h-4 text-[#F57224] focus:ring-[#F57224] border-gray-300 rounded cursor-pointer"
                />
                <div>
                  <label htmlFor="prodIsFlashSaleToggle" className="font-bold text-gray-900 cursor-pointer block leading-none">
                    Flash Sale campaign promo
                  </label>
                  <span className="text-[9px] text-gray-400 block mt-0.5">Positions this item in the primary homepage deals carousel</span>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex gap-2 pt-2">
                {isEditingProduct && (
                  <button
                    type="button"
                    onClick={resetProductForm}
                    className="flex-1 border border-gray-200 hover:bg-gray-100 text-gray-600 py-3 rounded-xl font-bold uppercase tracking-wider text-[10px] cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
                <button
                  type="submit"
                  className="flex-1 bg-[#F57224] hover:bg-[#e05e14] text-white py-3 rounded-xl font-extrabold uppercase tracking-widest text-[10px] transition-transform active:scale-95 cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Save className="w-3.5 h-3.5" />
                  {isEditingProduct ? 'Commit specs edits' : 'Publish SKU catalog'}
                </button>
              </div>
            </form>
          </div>

          {/* Right spreadsheet panel: Live registered list */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-white border border-gray-150 p-5 rounded-2xl shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search SKUs by name, code or details..."
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 border border-gray-200 focus:border-[#F57224] text-xs rounded-xl outline-none"
                  />
                </div>
                <select 
                  value={productCategoryFilter}
                  onChange={(e) => setProductCategoryFilter(e.target.value as any)}
                  className="text-xs p-2 bg-white border border-gray-200 rounded-xl outline-none cursor-pointer"
                >
                  <option value="All">All Categories</option>
                  {CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="bg-white border border-gray-150 rounded-2xl overflow-hidden shadow-xs">
              <div className="overflow-y-auto max-h-[580px]">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-150 text-gray-500 text-[10px] uppercase font-mono tracking-wider sticky top-0 z-20">
                      <th className="py-3 px-4">Catalog SKU item details</th>
                      <th className="py-3 px-3">Price values (BDT)</th>
                      <th className="py-3 px-3 text-center">Interactive Stock Control</th>
                      <th className="py-3 px-4 text-center">System Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-xs text-gray-700">
                    {filteredProducts.map((p) => {
                      const isLowStock = p.stock <= 5;
                      return (
                        <tr key={p.id} className="hover:bg-gray-50/50 transition-colors">
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-3">
                              <img 
                                src={p.image} 
                                alt={p.name} 
                                className="w-10 h-10 object-cover rounded-xl border border-gray-150 shrink-0"
                              />
                              <div>
                                <h4 className="font-extrabold text-gray-950 tracking-tight line-clamp-1 text-xs" title={p.name}>
                                  {p.name}
                                </h4>
                                <div className="flex items-center gap-2 mt-0.5">
                                  <span className="text-[9px] font-mono text-gray-400 uppercase tracking-tight">{p.id}</span>
                                  <span className="text-gray-300">•</span>
                                  <span className="text-[9px] font-sans text-gray-450 capitalize font-medium">{p.category}</span>
                                </div>
                                {p.isFlashSale && (
                                  <span className="inline-block bg-orange-100 text-[#F57224] text-[8px] font-black tracking-wider font-mono px-1.5 rounded uppercase mt-1">
                                    Strategic Campaign
                                  </span>
                                )}
                              </div>
                            </div>
                          </td>

                          <td className="py-3.5 px-3 font-mono">
                            <p className="font-extrabold text-gray-900">৳{(p.discountPrice ?? p.price).toLocaleString()}</p>
                            {p.discountPrice && (
                              <p className="text-gray-400 line-through text-[9px]">৳{p.price.toLocaleString()}</p>
                            )}
                          </td>

                          <td className="py-3.5 px-3">
                            <div className="flex flex-col items-center gap-1">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold leading-normal ${
                                isLowStock 
                                  ? 'bg-red-50 border border-red-100 text-red-550' 
                                  : 'bg-gray-100 text-gray-650'
                              }`}>
                                {p.stock} units
                              </span>
                              
                              {/* Quick stock +/- controllers */}
                              <div className="flex gap-1">
                                <button
                                  type="button"
                                  onClick={() => handleQuickStockAdjust(p, -5)}
                                  className="w-5 h-5 bg-gray-50 hover:bg-gray-200 border border-gray-200 rounded text-[9px] font-mono font-black flex items-center justify-center cursor-pointer active:scale-90"
                                  title="Reduce 5 units"
                                >
                                  -5
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleQuickStockAdjust(p, -1)}
                                  className="w-5 h-5 bg-gray-50 hover:bg-gray-200 border border-gray-200 rounded text-[9px] font-mono font-black flex items-center justify-center cursor-pointer active:scale-90"
                                  title="Reduce 1 unit"
                                >
                                  -1
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleQuickStockAdjust(p, 1)}
                                  className="w-5 h-5 bg-gray-50 hover:bg-gray-200 border border-gray-200 rounded text-[9px] font-mono font-black flex items-center justify-center cursor-pointer active:scale-90"
                                  title="Add 1 unit"
                                >
                                  +1
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleQuickStockAdjust(p, 5)}
                                  className="w-5 h-5 bg-gray-50 hover:bg-gray-200 border border-gray-200 rounded text-[9px] font-mono font-black flex items-center justify-center cursor-pointer active:scale-90"
                                  title="Add 5 units"
                                >
                                  +5
                                </button>
                              </div>
                            </div>
                          </td>

                          <td className="py-3.5 px-4 text-center">
                            <div className="flex justify-center items-center gap-1.5">
                              <button
                                onClick={() => startEditProduct(p)}
                                className="p-1.5 border border-gray-200 text-gray-600 hover:text-[#F57224] hover:bg-orange-50/50 rounded-lg transition-colors cursor-pointer"
                                title="Edit Spec values"
                              >
                                <Edit className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => {
                                  if (confirm(`Are you sure you want to delete "${p.name}" listing?`)) {
                                    onDeleteProduct(p.id);
                                    addAuditLog(`Purged inventory SKU "${p.name}" permanently.`, 'warning');
                                    triggerNotification(`Listing "${p.name}" deleted.`);
                                  }
                                }}
                                className="p-1.5 border border-gray-200 text-gray-405 hover:text-red-500 hover:bg-red-50/50 rounded-lg transition-colors cursor-pointer"
                                title="Exterminate permanently"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* 4. TAB: RULES CONFIGURATION & GENERAL ESCROW SETTINGS */}
      {activeTab === 'settings' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          <div className="md:col-span-8 bg-white border border-gray-150 p-6 md:p-8 rounded-3xl shadow-xs space-y-6">
            <div>
              <h3 className="text-md font-extrabold text-gray-900 uppercase tracking-wide flex items-center gap-1.5">
                <Settings2 className="w-4 h-4 text-[#F57224]" />
                Merchant General Rules & Escrow Wallets
              </h3>
              <p className="text-xs text-gray-400">Configure parameters, checkout instructions, payment number endpoints, and standard delivery billing rules.</p>
            </div>

            <form onSubmit={handleSaveSettings} className="space-y-4 text-xs text-gray-700">
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* bKash configuration */}
                <div className="p-4 bg-pink-50/30 border border-pink-100 rounded-2xl space-y-2">
                  <span className="bg-pink-100 text-pink-600 font-mono font-bold text-[9px] px-2 py-0.5 rounded uppercase tracking-wide">
                    bKash Personal Number
                  </span>
                  <input
                    type="text"
                    value={bkashNumber}
                    onChange={(e) => setBkashNumber(e.target.value)}
                    placeholder="017xxxxxxxx"
                    className="w-full text-xs font-mono font-bold p-2.5 bg-white border border-pink-200 text-pink-700 rounded-xl outline-none"
                  />
                  <p className="text-[9px] text-gray-400">Users see this live at bKash checkout</p>
                </div>

                {/* Nagad configuration */}
                <div className="p-4 bg-orange-50/30 border border-orange-100 rounded-2xl space-y-2">
                  <span className="bg-orange-100 text-orange-650 font-mono font-bold text-[9px] px-2 py-0.5 rounded uppercase tracking-wide">
                    Nagad Personal Number
                  </span>
                  <input
                    type="text"
                    value={nagadNumber}
                    onChange={(e) => setNagadNumber(e.target.value)}
                    placeholder="019xxxxxxxx"
                    className="w-full text-xs font-mono font-bold p-2.5 bg-white border border-orange-200 text-orange-700 rounded-xl outline-none"
                  />
                  <p className="text-[9px] text-gray-400">Users see this live at Nagad checkout</p>
                </div>

                {/* Rocket configuration */}
                <div className="p-4 bg-violet-50/30 border border-violet-100 rounded-2xl space-y-2">
                  <span className="bg-violet-100 text-violet-600 font-mono font-bold text-[9px] px-2 py-0.5 rounded uppercase tracking-wide">
                    Rocket Personal Number
                  </span>
                  <input
                    type="text"
                    value={rocketNumber}
                    onChange={(e) => setRocketNumber(e.target.value)}
                    placeholder="015xxxxxxxx"
                    className="w-full text-xs font-mono font-bold p-2.5 bg-white border border-violet-200 text-violet-700 rounded-xl outline-none"
                  />
                  <p className="text-[9px] text-gray-400">Users see this live at Rocket checkout</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Delivery cost */}
                <div>
                  <label className="block text-[10px] font-mono font-bold text-gray-500 mb-1 uppercase tracking-widest">Standard Shipping Charge (BDT ৳)</label>
                  <input
                    type="number"
                    value={deliveryCharge}
                    onChange={(e) => setDeliveryCharge(e.target.value)}
                    className="w-full text-xs p-3 border border-gray-200 rounded-xl outline-none font-mono font-bold"
                  />
                  <p className="text-[10px] text-gray-400 mt-1">Flat shipping charge globally mapped on customer invoices.</p>
                </div>

                {/* Support Link */}
                <div>
                  <label className="block text-[10px] font-mono font-bold text-gray-500 mb-1 uppercase tracking-widest">WhatsApp Support hotline link</label>
                  <input
                    type="text"
                    value={whatsappHotline}
                    onChange={(e) => setWhatsappHotline(e.target.value)}
                    className="w-full text-xs p-3 border border-gray-200 rounded-xl outline-none font-mono"
                  />
                  <p className="text-[10px] text-gray-400 mt-1">Live link for support dispatch buttons.</p>
                </div>
              </div>

              {/* Checkout note information */}
              <div>
                <label className="block text-[10px] font-mono font-bold text-gray-500 mb-1 uppercase tracking-widest">Official Checkout instructions note to customers</label>
                <textarea
                  rows={3}
                  value={merchantNotes}
                  onChange={(e) => setMerchantNotes(e.target.value)}
                  className="w-full text-xs p-3 border border-gray-200 rounded-xl outline-none resize-none font-sans"
                />
              </div>

              {/* System State Toggles */}
              <div className="p-4 bg-orange-50/30 border border-orange-100 rounded-2xl flex items-center justify-between">
                <div>
                  <p className="font-bold text-gray-900 flex items-center gap-1">
                    <AlertTriangle className="w-4 h-4 text-orange-500" />
                    Storefront Emergency Maintenance Mode
                  </p>
                  <span className="text-[10px] text-gray-400">Halt customer checkout actions and show maintenance alert</span>
                </div>
                <input
                  type="checkbox"
                  checked={maintenanceMode}
                  onChange={(e) => setMaintenanceMode(e.target.checked)}
                  className="w-4 h-4 text-[#F57224] focus:ring-[#F57224] border-gray-300 rounded cursor-pointer"
                />
              </div>

              {/* Configure rules trigger */}
              <div className="pt-3 border-t border-gray-100 flex justify-end">
                <button
                  type="submit"
                  className="bg-gray-900 hover:bg-[#F57224] hover:shadow-lg text-white font-extrabold text-[10px] uppercase tracking-widest py-3 px-6 rounded-xl flex items-center gap-1.5 transition-all outline-none cursor-pointer"
                >
                  <Save className="w-4 h-4" /> Save Configuration Specifications
                </button>
              </div>

            </form>
          </div>

          <div className="md:col-span-4 bg-white border border-gray-150 p-6 rounded-3xl shadow-xs space-y-4">
            <h4 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest">Cloud System Coordinates</h4>
            <div className="space-y-3 font-mono text-[10px] text-gray-500 leading-normal">
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 space-y-1">
                <p className="font-bold text-gray-800">DATABASE STATUS</p>
                <p>Nodes: 5 (Dhaka-Primary, SG-Replicas)</p>
                <p>Status: <span className="text-emerald-600 font-bold">Synchronized (0ms latency SLA)</span></p>
                <p>Sync Engine: LocalStorage Fallback Enabled</p>
              </div>

              <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 space-y-1">
                <p className="font-bold text-gray-800">UTC CLOUD DIAGNOSTICS</p>
                <p>Authorized Session: active (hriidoo)</p>
                <p>Tokenized Match SSL: Verified</p>
                <p>Diagnostic Hash: SHA-256 (381f9a)</p>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* 5. MODAL: DETAILED ORDER INSPECTOR & SPECIFICATION EDITOR */}
      {inspectingOrder && (
        <div className="fixed inset-0 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in overflow-y-auto">
          <div className="bg-white border border-gray-150 rounded-3xl max-w-2xl w-full p-6 md:p-8 space-y-5 shadow-2xl relative max-h-[90vh] overflow-y-auto my-8">
            <button
              onClick={() => setInspectingOrder(null)}
              className="absolute top-4 right-4 p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors cursor-pointer outline-none"
            >
              <X className="w-4 h-4 text-gray-500" />
            </button>

            <div className="border-b border-gray-100 pb-3">
              <span className="text-[10px] font-mono font-black text-[#F57224] bg-orange-50 border border-orange-100 px-2 py-0.5 rounded uppercase">
                Official Inspect console
              </span>
              <h3 className="text-lg font-black text-gray-900 uppercase mt-1 flex items-center gap-1">
                Transaction Inspector: #{inspectingOrder.id}
              </h3>
              <p className="text-[11px] text-gray-400 font-mono">Date placed: {inspectingOrder.orderDate}</p>
            </div>

            <form onSubmit={handleSaveInspectOrderChanges} className="space-y-4 text-xs text-secondary leading-relaxed">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono font-bold text-gray-500 mb-1 uppercase tracking-widest">Billing Customer Name</label>
                  <input
                    type="text"
                    value={editOrderName}
                    onChange={(e) => setEditOrderName(e.target.value)}
                    className="w-full p-3 border border-gray-200 focus:border-[#F57224] rounded-xl outline-none font-sans"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-[10px] font-mono font-bold text-gray-500 mb-1 uppercase tracking-widest">Customer Contact Mobile</label>
                  <input
                    type="text"
                    value={editOrderPhone}
                    onChange={(e) => setEditOrderPhone(e.target.value)}
                    className="w-full p-3 border border-[#eeecec] focus:border-[#F57224] rounded-xl outline-none font-mono"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono font-bold text-gray-500 mb-1 uppercase tracking-widest">Delivery Address Details</label>
                <textarea
                  rows={2}
                  value={editOrderAddress}
                  onChange={(e) => setEditOrderAddress(e.target.value)}
                  className="w-full p-3 border border-gray-200 focus:border-[#F57224] rounded-xl outline-none font-sans"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-gray-50 border border-gray-150 rounded-2xl">
                <div>
                  <label className="block text-[10px] font-mono font-bold text-gray-500 mb-1 uppercase tracking-widest">Channel</label>
                  <select
                    value={editOrderMethod}
                    onChange={(e) => setEditOrderMethod(e.target.value as any)}
                    className="w-full p-2 bg-white border border-gray-200 focus:border-[#F57224] rounded-xl outline-none cursor-pointer"
                  >
                    <option value="bKash">bKash</option>
                    <option value="Nagad">Nagad</option>
                    <option value="Rocket">Rocket</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-mono font-bold text-gray-500 mb-1 uppercase tracking-widest">Sender Account #</label>
                  <input
                    type="text"
                    value={editOrderSender}
                    onChange={(e) => setEditOrderSender(e.target.value)}
                    className="w-full p-2 bg-white border border-gray-200 focus:border-[#F57224] rounded-xl outline-none font-mono"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono font-bold text-gray-500 mb-1 uppercase tracking-widest">Transaction ID (TxID)</label>
                  <input
                    type="text"
                    value={editOrderTxId}
                    onChange={(e) => setEditOrderTxId(e.target.value)}
                    className="w-full p-2 bg-white border border-gray-200 focus:border-[#F57224] rounded-xl outline-none font-mono uppercase text-blue-700 font-extrabold"
                    required
                  />
                </div>
              </div>

              {/* Items modification lists inside currently inspected orders */}
              <div className="space-y-2">
                <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-widest">Invoice Line Items Modifier</label>
                <div className="border border-gray-150 rounded-2xl max-h-[160px] overflow-y-auto divide-y divide-gray-100 whitespace-nowrap">
                  {editOrderItems.map((it, index) => (
                    <div key={index} className="p-3 bg-white hover:bg-gray-50 flex items-center justify-between gap-4 text-xs">
                      <div className="flex items-center gap-2.5">
                        <img 
                          src={it.productImage} 
                          alt={it.productName} 
                          className="w-8 h-8 object-cover rounded border border-gray-150 shrink-0"
                        />
                        <div>
                          <p className="font-extrabold text-gray-900 line-clamp-1 max-w-[220px]">{it.productName}</p>
                          <p className="text-[10px] font-mono text-gray-400">Unit rate BDT ৳{it.price}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1.5 font-mono">
                          <span className="text-[10px] text-gray-400">Qty:</span>
                          <input
                            type="number"
                            min="1"
                            value={it.quantity}
                            onChange={(e) => handleUpdateInspectItemQty(index, e.target.value)}
                            className="w-12 text-center text-xs p-1 bg-gray-50 border border-gray-200 focus:border-[#F57224] rounded-lg outline-none font-black text-[#F57224]"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveInspectItem(index)}
                          className="text-red-500 hover:text-red-650 hover:bg-red-50 p-1.5 rounded"
                          title="Erase item from invoice"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Calculated Invoice Total overridden pricing */}
              <div className="bg-gray-50 border border-gray-150 p-4 rounded-2xl flex justify-between items-center">
                <div>
                  <p className="font-bold text-gray-900 text-xs">Dynamic Total Paid Override</p>
                  <span className="text-[10px] text-gray-405 block">Configures manually forced BDT billing values (With standard ৳120 S/H included)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-black text-gray-500">৳</span>
                  <input
                    type="number"
                    value={editOrderAmount}
                    onChange={(e) => setEditOrderAmount(e.target.value)}
                    className="w-24 text-right text-xs p-2 bg-white border border-gray-250 focus:border-[#F57224] rounded-xl outline-none font-mono font-extrabold text-red-600"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-gray-150 flex justify-between items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleSingleOrderDelete(inspectingOrder.id)}
                  className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-150 py-3 px-5 rounded-xl font-bold uppercase tracking-wider text-[10px]"
                >
                  Purge Order
                </button>
                <div className="flex gap-2.5">
                  <button
                    type="button"
                    onClick={() => setInspectingOrder(null)}
                    className="border border-gray-200 hover:bg-gray-100 text-gray-650 py-3 px-5 rounded-xl font-bold uppercase tracking-wider text-[10px]"
                  >
                    Close Inspector
                  </button>
                  <button
                    type="submit"
                    className="bg-[#F57224] hover:bg-[#e05e14] text-white py-3 px-6 rounded-xl font-black uppercase tracking-widest text-[10px]"
                  >
                    Commit Invoice Modifications
                  </button>
                </div>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
