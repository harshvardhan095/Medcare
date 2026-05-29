import React, { useState } from "react";
import { Medicine, MEDICINES } from "../data/clinicalData";
import { Search, ShoppingBag, Plus, Minus, Check, CreditCard, ShieldCheck, X, FileBadge } from "lucide-react";

interface PharmacyTabProps {
  onAddMedReminder: (name: string, dosage: string) => void;
}

export default function PharmacyTab({ onAddMedReminder }: PharmacyTabProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  
  // Shopping Cart items state
  const [cart, setCart] = useState<{ med: Medicine; qty: number }[]>([]);
  const [checkoutActive, setCheckoutActive] = useState(false);
  const [rxValidated, setRxValidated] = useState(false);
  const [isOrdering, setIsOrdering] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const categories = ["All", "Pain Relief & Fever", "Anti-Inflammatory", "Allergy & Antihistamine", "Digestive & Acid Reflux", "Emergency & First Aid"];

  const filteredMeds = MEDICINES.filter((m) => {
    const matchesQuery = m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         m.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || m.category === selectedCategory;
    return matchesQuery && matchesCategory;
  });

  const handleAddToCart = (med: Medicine) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.med.id === med.id);
      if (exists) {
        return prev.map((item) => item.med.id === med.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { med, qty: 1 }];
    });
  };

  const updateCartQty = (medId: string, amount: number) => {
    setCart((prev) => {
      return prev.map((item) => {
        if (item.med.id === medId) {
          const nextQty = item.qty + amount;
          return nextQty <= 0 ? null : { ...item, qty: nextQty };
        }
        return item;
      }).filter(Boolean) as { med: Medicine; qty: number }[];
    });
  };

  const getSubtotal = () => {
    return cart.reduce((acc, item) => acc + item.med.price * item.qty, 0);
  };

  const handleTriggerCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOrdering(true);

    setTimeout(() => {
      setIsOrdering(false);
      setCheckoutActive(false);
      setSuccessMsg("Medicines purchased and dispatched successfully!");
      
      // Auto register Reminders for the purchased products!
      cart.forEach((item) => {
        onAddMedReminder(item.med.name, item.med.dosage);
      });

      setCart([]);
      setRxValidated(false);

      setTimeout(() => setSuccessMsg(null), 5000);
    }, 1500);
  };

  return (
    <div className="space-y-6" id="pharmacy-grid-root">
      
      {/* Intro header */}
      <div className="bg-gradient-to-r from-amber-600 to-amber-700 text-white p-6 rounded-2xl relative overflow-hidden shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold text-amber-200 uppercase tracking-widest bg-white/10 px-2 py-0.5 rounded border border-white/5 inline-block">
            Prescription & OTC Deliveries
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight mt-1">Prescription Medicine Dispensary</h2>
          <p className="text-xs text-amber-50/90 max-w-xl leading-relaxed mt-1">
            Browse non-prescription medicines. Fast dispatching and automated daily dose scheduling added directly to patient reminders.
          </p>
        </div>
        
        {cart.length > 0 && (
          <button 
            onClick={() => setCheckoutActive(true)}
            className="px-4.5 py-2.5 bg-white text-amber-800 text-xs font-bold rounded-xl flex items-center gap-2 shadow-sm transition hover:bg-amber-50 select-none cursor-pointer shrink-0 border border-amber-100"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Cart ({cart.reduce((s, i) => s + i.qty, 0)})</span>
          </button>
        )}
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl flex items-center gap-2.5 animate-bounce shadow-sm">
          <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />
          <div>
            <p className="font-bold">{successMsg}</p>
            <p className="text-[10px] text-emerald-600 font-medium">Auto-dosage timers have been registered in your Reminders list.</p>
          </div>
        </div>
      )}

      {/* Main split: catalog grid on left, live shopping summary on right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Catalog (cols 8) */}
        <div className="lg:col-span-8 space-y-5">
          {/* Filters card */}
          <div className="bg-white border border-slate-100 p-4 rounded-2xl shadow-sm space-y-3">
            <div className="relative">
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search prescription catalogs or drug names..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-100 focus:outline-[#008080] focus:outline-none text-slate-700"
              />
            </div>

            <div className="flex gap-1.5 overflow-x-auto py-1 scrollbar-none scroll-smooth">
              {categories.map((catName) => (
                <button
                  key={catName}
                  onClick={() => setSelectedCategory(catName)}
                  className={`text-[10px] sm:text-[10.5px] px-3 py-1.5 rounded-lg border font-bold transition shrink-0 ${
                    selectedCategory === catName
                      ? "bg-amber-50 border-amber-200 text-amber-700 font-extrabold"
                      : "bg-white border-slate-200 text-slate-650 hover:bg-slate-50"
                  }`}
                >
                  {catName}
                </button>
              ))}
            </div>
          </div>

          {/* Medicines Cards list */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredMeds.map((med) => (
              <div 
                key={med.id}
                className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm hover:border-amber-200 hover:shadow-md/50 transition flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="h-32 rounded-xl overflow-hidden bg-slate-100 relative mb-3 border border-slate-50">
                    <img 
                      src={med.image} 
                      alt={med.name} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
                    />
                    <span className="absolute top-2.5 right-2.5 bg-slate-900 border border-slate-800 text-white font-mono font-bold text-[10.5px] px-2 py-0.5 rounded-md shadow">
                      ${med.price.toFixed(2)}
                    </span>
                  </div>

                  <span className="text-[8.5px] uppercase font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-100">
                    {med.category}
                  </span>
                  
                  <h3 className="text-xs sm:text-xs font-extrabold text-slate-800 mt-2 leading-tight">
                    {med.name}
                  </h3>
                  
                  <p className="text-[10px] text-slate-400 mt-0.5 leading-snug font-medium line-clamp-2">
                    {med.description}
                  </p>
                </div>

                <div className="border-t border-slate-50 pt-3 flex items-center justify-between gap-3 text-[10px]">
                  <span className="text-slate-400 font-mono truncate max-w-[120px]" title={med.dosage}>
                    {med.dosage}
                  </span>
                  
                  <button
                    onClick={() => handleAddToCart(med)}
                    className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-[10px] font-extrabold transition shadow-sm flex items-center gap-1 shrink-0 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Floating shopping Cart Details (cols 4) */}
        <div className="lg:col-span-4 bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <ShoppingBag className="w-4.5 h-4.5 text-amber-600" />
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wide">Basket Overview</h3>
          </div>

          {cart.length === 0 ? (
            <div className="py-12 text-center text-slate-400 space-y-2 select-none">
              <ShoppingBag className="w-9 h-9 mx-auto opacity-20" />
              <p className="text-xs font-bold text-slate-600">Your basket is empty</p>
              <p className="text-[10px] text-slate-400">Add OTC therapeutics or diagnostic gear to order now.</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.med.id} className="flex items-center justify-between gap-3 p-2 bg-slate-50 rounded-lg border border-slate-100">
                    <div className="truncate min-w-0">
                      <p className="text-[11px] font-bold text-slate-800 truncate" title={item.med.name}>{item.med.name}</p>
                      <p className="text-[9.5px] text-slate-400 mt-0.5 font-mono">${(item.med.price * item.qty).toFixed(2)}</p>
                    </div>
                    
                    <div className="flex items-center gap-2 shrink-0">
                      <button 
                        onClick={() => updateCartQty(item.med.id, -1)}
                        className="p-1 rounded bg-white border border-slate-200 text-slate-550 hover:bg-slate-50 text-xs transition"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-[11px] font-bold font-mono text-slate-800 w-4 text-center">{item.qty}</span>
                      <button 
                        onClick={() => updateCartQty(item.med.id, 1)}
                        className="p-1 rounded bg-white border border-slate-200 text-slate-550 hover:bg-slate-50 text-xs transition"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* pricing summary */}
              <div className="border-t border-slate-100 pt-3 space-y-1.5 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-mono font-bold text-slate-800">${getSubtotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Standard Shipping</span>
                  <span className="text-emerald-600 font-semibold font-mono">FREE</span>
                </div>
                <div className="flex justify-between border-t border-dashed border-slate-150 pt-2 text-slate-900">
                  <span className="font-bold">Total Bill</span>
                  <span className="font-mono font-extrabold text-amber-700">${getSubtotal().toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={() => setCheckoutActive(true)}
                className="w-full py-2.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-2 shadow-sm"
              >
                <CreditCard className="w-4 h-4" />
                Proceed to Checkout
              </button>
            </div>
          )}

        </div>

      </div>

      {/* Checkout Screen popup */}
      {checkoutActive && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-xl max-w-sm w-full p-6 space-y-5 animate-scale-up">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div>
                <h3 className="text-xs font-bold text-slate-800">Checkout Dispatch</h3>
                <p className="text-[10px] text-slate-400 font-medium">Verified OTC Pharmacy Courier</p>
              </div>
              <button 
                onClick={() => setCheckoutActive(false)}
                className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-400 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleTriggerCheckout} className="space-y-4">
              <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-100 text-[10.5px] text-slate-600 space-y-1">
                <div className="flex justify-between">
                  <span>Total Items</span>
                  <span className="font-mono font-bold">{cart.reduce((s, i) => s + i.qty, 0)}</span>
                </div>
                <div className="flex justify-between border-t border-slate-150 pt-1.5 text-slate-900">
                  <span className="font-semibold">Payable Total</span>
                  <span className="font-mono font-bold text-amber-700">${getSubtotal().toFixed(2)}</span>
                </div>
              </div>

              {/* Simulated prescription verification checkbox */}
              <div className="p-3 bg-teal-50/50 border border-teal-100 rounded-xl flex items-start gap-2.5">
                <input
                  type="checkbox"
                  id="rx-cert"
                  checked={rxValidated}
                  onChange={(e) => setRxValidated(e.target.checked)}
                  className="accent-[#008080] w-4 h-4 rounded-md shrink-0 mt-0.5 cursor-pointer"
                />
                <label htmlFor="rx-cert" className="text-[10.5px] text-teal-800 cursor-pointer select-none leading-normal font-medium flex-1">
                  I certify that I hold a valid doctor prescription for these items, or they are general OTC-compliant.
                </label>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">Delivery Address</label>
                <input
                  type="text"
                  required
                  placeholder="Street Address, Apt, Postal Code..."
                  className="w-full p-2 text-xs border border-slate-200 rounded-lg text-slate-750"
                />
              </div>

              <button
                type="submit"
                disabled={isOrdering || !rxValidated}
                className={`w-full py-2.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-xl transition shadow-sm ${
                  isOrdering || !rxValidated ? "opacity-40 cursor-not-allowed" : ""
                }`}
              >
                {isOrdering ? "Processing order..." : `Place Order • $${getSubtotal().toFixed(2)}`}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
