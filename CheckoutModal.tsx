import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle2, Ticket, Smartphone, Landmark, FileText, ArrowRight, Loader2 } from 'lucide-react';
import { CartItem, Order } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onOrderPlaced: (newOrder: Order) => void;
  onClearCart: () => void;
}

type PaymentMethodType = 'bKash' | 'Nagad' | 'Rocket';

const PAYMENT_INFO = {
  bKash: {
    number: "01799-881122",
    title: "bKash personal number",
    color: "bg-[#e2136e]",
    textColor: "text-[#e2136e]"
  },
  Nagad: {
    number: "01966-554433",
    title: "Nagad personal number",
    color: "bg-[#f37021]",
    textColor: "text-[#f37021]"
  },
  Rocket: {
    number: "01855-223344",
    title: "Rocket personal number",
    color: "bg-[#8c238c]",
    textColor: "text-[#8c238c]"
  }
};

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cart,
  onOrderPlaced,
  onClearCart,
}) => {
  // Input fields state
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>('bKash');
  const [senderNumber, setSenderNumber] = useState('');
  const [transactionId, setTransactionId] = useState('');

  // Form handling & states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => {
    const activePrice = item.product.discountPrice ?? item.product.price;
    return sum + activePrice * item.quantity;
  }, 0);
  const deliveryFee = 120;
  const grandTotal = subtotal + deliveryFee;

  const validate = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!customerName.trim()) tempErrors.customerName = "Name is required";
    if (!phone.trim()) {
      tempErrors.phone = "Phone number is required";
    } else if (!/^[0-9+-\s]{11,15}$/.test(phone.trim())) {
      tempErrors.phone = "Please enter a valid BD phone number (minimum 11 digits)";
    }
    if (!address.trim()) tempErrors.address = "Detailed delivery address is required";
    if (!senderNumber.trim()) {
      tempErrors.senderNumber = "Sender mobile number is mandatory";
    } else if (!/^[0-9+-\s]{11,15}$/.test(senderNumber.trim())) {
      tempErrors.senderNumber = "Please enter a valid 11-digit sender number";
    }
    if (!transactionId.trim()) {
      tempErrors.transactionId = "Transaction ID (TxID) is required for manual matching";
    } else if (transactionId.trim().length < 6) {
      tempErrors.transactionId = "Invalid Transaction ID format";
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate 1.5s beautiful loading process
    setTimeout(() => {
      const uniqueId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
      const newOrder: Order = {
        id: uniqueId,
        customerName,
        phone,
        address,
        paymentMethod,
        senderNumber,
        transactionId: transactionId.trim().toUpperCase(),
        items: cart.map(item => ({
          productId: item.product.id,
          productName: item.product.name,
          productImage: item.product.image,
          price: item.product.discountPrice ?? item.product.price,
          quantity: item.quantity
        })),
        totalAmount: grandTotal,
        status: 'Pending',
        orderDate: new Date().toLocaleString()
      };

      // Order triggers
      onOrderPlaced(newOrder);
      setPlacedOrder(newOrder);
      onClearCart();
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop overlay */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity" 
        onClick={placedOrder ? undefined : onClose}
      />

      <div className="relative bg-white w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl flex flex-col z-10 max-h-[90vh]">
        
        {/* Header (hidden if success) */}
        {!placedOrder && (
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#F57224]" />
              Secure Checkout form (SERA DEAL Direct Shipment)
            </h3>
            <button
              onClick={onClose}
              className="p-1 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 outline-none"
              aria-label="Close checkout portal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Form or Success State Rendering */}
        <div className="overflow-y-auto p-6">
          {placedOrder ? (
            /* Celebration Success Screen */
            <div className="text-center py-8 space-y-6">
              <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto animate-bounce-short">
                <CheckCircle2 className="w-12 h-12" />
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-extrabold text-[#F57224]">ORDER PLACED SUCCESSFULLY!</h2>
                <p className="text-gray-600 text-sm max-w-md mx-auto">
                  Thank you for shopping at <strong>SERA DEAL</strong>! Your manual payment has been safely queued for admin validation and verification.
                </p>
              </div>

              {/* Order Card overview info */}
              <div className="bg-orange-50/50 border border-orange-100 rounded-xl max-w-md mx-auto p-5 text-left space-y-3">
                <div className="flex justify-between border-b border-orange-100/50 pb-2 text-xs">
                  <span className="text-gray-500 uppercase tracking-wider font-mono">Order ID</span>
                  <span className="font-extrabold text-gray-800 font-mono text-sm">{placedOrder.id}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">Billing Name</span>
                  <span className="font-bold text-gray-800">{placedOrder.customerName}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">Contact Phone</span>
                  <span className="font-mono text-gray-800">{placedOrder.phone}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">Shipping Destination</span>
                  <span className="font-bold text-gray-800 text-right line-clamp-1 max-w-[200px]" title={placedOrder.address}>
                    {placedOrder.address}
                  </span>
                </div>
                <div className="flex justify-between text-xs border-t border-dashed border-orange-200 pt-2.5">
                  <span className="text-gray-600 font-semibold">Payment Status</span>
                  <span className="font-bold text-[#F57224] bg-orange-100 px-2.5 py-0.5 rounded text-[10px] uppercase font-mono">
                    {placedOrder.status} (bKash/Nagad Verified)
                  </span>
                </div>
                <div className="flex justify-between text-xs pt-1">
                  <span className="text-gray-500">Transaction Ref Code</span>
                  <span className="font-mono font-bold text-gray-900 bg-white border border-gray-200 px-1.5 py-0.5 rounded">
                    {placedOrder.transactionId}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold border-t border-orange-200 pt-3">
                  <span className="text-gray-800">Paid amount</span>
                  <span className="text-[#F57224] text-md">৳{placedOrder.totalAmount.toLocaleString()}</span>
                </div>
              </div>

              {/* Next guidelines instructions */}
              <p className="text-[11px] text-gray-400 max-w-sm mx-auto leading-relaxed">
                Our support operators are currently evaluating your Sender Number and Transaction ID payload against bank logs. You can track this verification real-time inside your browsers order panel cache.
              </p>

              <div>
                <button
                  onClick={onClose}
                  className="bg-[#F57224] hover:bg-[#e05e14] text-white px-8 py-3 rounded-xl block font-bold text-sm mx-auto shadow transition-transform py-2 active:scale-95"
                >
                  Continue Browsing Shop
                </button>
              </div>
            </div>
          ) : (
            /* Secure Checkout Inputs */
            <form onSubmit={handleOrderSubmit} className="space-y-6">
              
              {/* Grand Total Bar indicator */}
              <div className="bg-[#fcf8f5] border border-orange-100 p-4 rounded-xl flex justify-between items-center">
                <div className="text-xs">
                  <p className="text-gray-600">Secure matching order checkout</p>
                  <p className="font-bold text-gray-800 mt-0.5">Total due includes delivery packaging markup</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-gray-400 uppercase tracking-widest block font-mono">Grand Total</span>
                  <span className="text-[#F57224] text-lg font-black font-mono">৳{grandTotal.toLocaleString()}</span>
                </div>
              </div>

              {/* Billing Customer Grid */}
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-gray-800 uppercase tracking-wider flex items-center gap-1">
                  <FileText className="w-4 h-4 text-orange-500" />
                  1. Shipping & Customer Credentials
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div>
                    <label className="block text-xs font-bold text-gray-6500 mb-1.5">Recipient Full Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Abdullah Khan"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className={`w-full text-xs p-3 border rounded-lg outline-none transition-all ${
                        errors.customerName ? 'border-red-500 focus:border-red-500 bg-red-50/10' : 'border-gray-200 focus:border-[#F57224]'
                      }`}
                    />
                    {errors.customerName && <p className="text-red-500 text-[10px] mt-1">{errors.customerName}</p>}
                  </div>

                  {/* Phone field */}
                  <div>
                    <label className="block text-xs font-bold text-gray-6500 mb-1.5">Contact mobile number *</label>
                    <input
                      type="tel"
                      placeholder="e.g. 01712345678"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={`w-full text-xs p-3 border rounded-lg outline-none transition-all ${
                        errors.phone ? 'border-red-500 focus:border-red-500 bg-red-50/10' : 'border-gray-200 focus:border-[#F57224]'
                      }`}
                    />
                    {errors.phone && <p className="text-red-500 text-[10px] mt-1">{errors.phone}</p>}
                  </div>
                </div>

                {/* Mailing Address description field */}
                <div>
                  <label className="block text-xs font-bold text-gray-6500 mb-1.5">Detailed Address (House, Road, Area, District) *</label>
                  <textarea
                    rows={3}
                    placeholder="Provide full mailing address so delivery partners do not cancel"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className={`w-full text-xs p-3 border rounded-lg outline-none transition-all resize-none ${
                      errors.address ? 'border-red-500 focus:border-red-500 bg-red-50/10' : 'border-gray-200 focus:border-[#F57224]'
                    }`}
                  />
                  {errors.address && <p className="text-red-500 text-[10px] mt-1">{errors.address}</p>}
                </div>
              </div>

              {/* Manual payment section details */}
              <div className="space-y-4 pt-1">
                <h4 className="text-sm font-bold text-gray-800 uppercase tracking-wider flex items-center gap-1">
                  <Landmark className="w-4 h-4 text-orange-500" />
                  2. Escrow & Manual Mobile Payment
                </h4>

                {/* Payment Option Toggles */}
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-2">Select mobile wallet provider *</label>
                  <div className="grid grid-cols-3 gap-3">
                    {(['bKash', 'Nagad', 'Rocket'] as PaymentMethodType[]).map((method) => {
                      const isActive = paymentMethod === method;
                      const info = PAYMENT_INFO[method];
                      return (
                        <button
                          key={method}
                          type="button"
                          onClick={() => setPaymentMethod(method)}
                          className={`flex flex-col items-center justify-center p-3.5 border-2 rounded-xl transition-all relative outline-none cursor-pointer ${
                            isActive 
                              ? `border-[#F57224] bg-orange-50/20` 
                              : 'border-gray-200 bg-white hover:border-gray-300'
                          }`}
                        >
                          <div className={`w-3.5 h-3.5 rounded-full absolute top-2 right-2 border flex items-center justify-center ${
                            isActive ? 'border-[#F57224]' : 'border-gray-300'
                          }`}>
                            {isActive && <div className="w-1.5 h-1.5 rounded-full bg-[#F57224]" />}
                          </div>
                          <span className={`text-[#333] font-black text-sm block`}>{method}</span>
                          <span className="text-[9px] text-gray-400 mt-1 uppercase tracking-widest font-mono">Mobile Escrow</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live Instruction Banner regarding Payment */}
                <div className={`p-4 rounded-xl text-white ${PAYMENT_INFO[paymentMethod].color} space-y-1.5 transition-all duration-300 shadow`}>
                  <p className="text-xs font-semibold tracking-wide flex items-center gap-1">
                    <Smartphone className="w-4 h-4" />
                    How to Pay via mobile Wallet:
                  </p>
                  <ul className="text-xs leading-relaxed opacity-95 list-decimal pl-4 font-light">
                    <li>Open your mobile banking app or dial corresponding USSD code.</li>
                    <li>Choose <strong>"Send Money"</strong> (unregistered/personal transfer options).</li>
                    <li>Enter SERA DEAL number: <strong className="font-extrabold text-sm underline select-all">{PAYMENT_INFO[paymentMethod].number}</strong></li>
                    <li>Input exact Grand Total: <strong>৳{grandTotal.toLocaleString()}</strong> as the transfer amount.</li>
                    <li>Keep the Transaction ID (TxID) and sender number handy. Submit them below.</li>
                  </ul>
                </div>

                {/* Mobile Number & TxID Mandatory text fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Sender Mobile Number */}
                  <div>
                    <label className="block text-xs font-bold text-gray-6500 mb-1.5">
                      Sender Mobile Number ({paymentMethod}) *
                    </label>
                    <input
                      type="text"
                      placeholder="Address of the wallet you sent money from"
                      value={senderNumber}
                      onChange={(e) => setSenderNumber(e.target.value)}
                      className={`w-full text-xs p-3 border rounded-lg outline-none transition-all ${
                        errors.senderNumber ? 'border-red-500 focus:border-red-500 bg-red-50/10' : 'border-gray-200 focus:border-[#F57224]'
                      }`}
                    />
                    {errors.senderNumber && <p className="text-red-500 text-[10px] mt-1">{errors.senderNumber}</p>}
                  </div>

                  {/* Transaction ID */}
                  <div>
                    <label className="block text-xs font-bold text-gray-6500 mb-1.5">
                      Transaction ID (TxID) *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 8N79X8K9"
                      value={transactionId}
                      onChange={(e) => setTransactionId(e.target.value)}
                      className={`w-full text-xs p-3 border rounded-lg outline-none transition-all font-mono uppercase tracking-wider ${
                        errors.transactionId ? 'border-red-500 focus:border-red-500 bg-red-50/10' : 'border-gray-200 focus:border-[#F57224]'
                      }`}
                    />
                    {errors.transactionId && <p className="text-red-500 text-[10px] mt-1">{errors.transactionId}</p>}
                  </div>
                </div>

              </div>

              {/* Secure verification warning & submission button */}
              <div className="pt-3 border-t border-gray-150 flex flex-col md:flex-row gap-4 items-center justify-between">
                <p className="text-[11px] text-gray-400 max-w-sm text-center md:text-left">
                  By clicking Place Order, the merchant reserves the products inventory list while inspecting the Transaction Reference logs manually.
                </p>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full md:w-auto bg-[#F57224] hover:bg-[#e05e14] disabled:bg-[#f5722470] text-white px-8 py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow min-w-[200px]"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Securing Order...
                    </>
                  ) : (
                    <>
                      Place Order
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};
