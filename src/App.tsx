import React, { useState, useEffect } from 'react';
import { 
  Coffee, ShoppingBag, Heart, Star, Sparkles, MapPin, 
  Clock, Phone, ChevronRight, X, Plus, Minus, Check, ArrowUpRight, Flame
} from 'lucide-react';
import { MENU_ITEMS, CoffeeItem } from './data/menu';

interface CartItem extends CoffeeItem {
  quantity: number;
  sugar: string;
  milk: string;
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedItemForModal, setSelectedItemForModal] = useState<CoffeeItem | null>(null);
  const [sugarLevel, setSugarLevel] = useState('Normal');
  const [milkOption, setMilkOption] = useState('Whole Milk');
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Reservation state
  const [reservation, setReservation] = useState({
    name: '',
    guests: '2 Guests',
    date: 'Today',
    time: '18:00',
    notes: ''
  });
  const [reservationSubmitted, setReservationSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredItems = activeCategory === 'all' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  const addToCart = (item: CoffeeItem, sugar = 'Normal', milk = 'Whole Milk') => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id && i.sugar === sugar && i.milk === milk);
      if (existing) {
        return prev.map(i => i === existing ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1, sugar, milk }];
    });
    setSelectedItemForModal(null);
  };

  const updateQuantity = (index: number, delta: number) => {
    setCart(prev => {
      const updated = [...prev];
      updated[index].quantity += delta;
      if (updated[index].quantity <= 0) {
        return updated.filter((_, i) => i !== index);
      }
      return updated;
    });
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setOrderSuccess(true);
    setTimeout(() => {
      setCart([]);
      setOrderSuccess(false);
      setIsCartOpen(false);
    }, 2800);
  };

  return (
    <div className="min-h-screen bg-[#0b0908] text-[#f4efe8] selection:bg-amber-600 selection:text-white font-sans antialiased">
      {/* 1. TOP ANNOUNCEMENT BAR */}
      <div className="bg-[#181310] border-b border-[#2b211a] py-2 px-4 text-xs tracking-wider text-amber-200/90 text-center flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
        <span>Experience the Art of Extraction — Roasted Fresh Daily on High-Altitude Geisha Beans</span>
        <span className="hidden md:inline bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full text-[10px] font-semibold border border-amber-500/30">TASTE THE MAGIC</span>
      </div>

      {/* 2. NAVIGATION BAR */}
      <nav className={`sticky top-0 z-40 transition-all duration-300 border-b ${scrolled ? 'bg-[#0d0b09]/95 backdrop-blur-md border-[#261f1a] py-3.5 shadow-2xl' : 'bg-transparent border-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-amber-800 flex items-center justify-center text-white shadow-lg shadow-amber-900/40">
              <Coffee className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif text-2xl font-bold tracking-wider text-white">CEYLON BREW HOUSE</span>
              <p className="text-[10px] uppercase tracking-widest text-amber-400/80 -mt-1 font-semibold">Artisan Coffee Roasters</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-300">
            <a href="#hero" className="hover:text-amber-400 transition-colors">Home</a>
            <a href="#menu" className="hover:text-amber-400 transition-colors">Our Menu</a>
            <a href="#story" className="hover:text-amber-400 transition-colors">Craftsmanship</a>
            <a href="#roast" className="hover:text-amber-400 transition-colors">Roasting Profiles</a>
            <a href="#reserve" className="hover:text-amber-400 transition-colors">Reserve Table</a>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-full bg-[#1b1612] hover:bg-[#251e18] border border-[#382b22] text-amber-300 transition-all hover:scale-105 active:scale-95"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 text-xs font-black w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-bounce">
                  {cart.reduce((s, i) => s + i.quantity, 0)}
                </span>
              )}
            </button>
            <a 
              href="#reserve"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white text-xs font-semibold uppercase tracking-wider transition-all shadow-lg shadow-amber-950/60 hover:shadow-amber-700/30 active:scale-95"
            >
              Book Lounge
            </a>
          </div>
        </div>
      </nav>

      {/* 3. HERO SECTION - MATCHING USER DESIGN IMAGE PERFECTLY */}
      <section id="hero" className="relative min-h-[85vh] flex items-center overflow-hidden border-b border-[#221a15]">
        {/* Background Image Container */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero-coffee.jpg" 
            alt="Espresso surrounded by scattered coffee beans on dark surface" 
            className="w-full h-full object-cover object-right md:object-center brightness-[0.78] contrast-[1.08] scale-105 transition-transform duration-1000 ease-out"
          />
          {/* Radial & Gradient vignettes to merge naturally into dark aesthetic */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b0908] via-[#0b0908]/85 to-transparent md:w-3/5" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0908] via-transparent to-[#0b0908]/40" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 w-full">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-900/30 border border-amber-500/30 text-amber-300 text-xs tracking-widest uppercase font-semibold backdrop-blur-md">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span>Small Batch Hand-Roasted Daily</span>
            </div>

            <h1 className="font-serif text-5xl md:text-7xl font-bold leading-[1.1] text-white">
              Every Sip is a <br />
              <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 bg-clip-text text-transparent italic">
                Masterpiece.
              </span>
            </h1>

            <p className="text-stone-300 text-base md:text-lg font-light leading-relaxed max-w-xl">
              Immerse your senses in single-origin specialty coffees, delicately handcrafted latte art, and rich espresso crema extracted on volcanic dark stone.
            </p>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-2 border-t border-[#30231b] max-w-md">
              <div>
                <span className="block font-serif text-2xl font-bold text-amber-400">92°C</span>
                <span className="text-xs text-stone-400 uppercase tracking-wider">Exact Brew Temp</span>
              </div>
              <div>
                <span className="block font-serif text-2xl font-bold text-amber-400">100%</span>
                <span className="text-xs text-stone-400 uppercase tracking-wider">Arabica Geisha</span>
              </div>
              <div>
                <span className="block font-serif text-2xl font-bold text-amber-400">4.9 ★</span>
                <span className="text-xs text-stone-400 uppercase tracking-wider">2,400+ Reviews</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a 
                href="#menu"
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-700 hover:from-amber-400 hover:to-amber-600 text-stone-950 font-bold text-sm uppercase tracking-wider transition-all shadow-xl shadow-amber-900/30 hover:scale-105 active:scale-95 flex items-center gap-2"
              >
                <span>Explore The Menu</span>
                <ChevronRight className="w-4 h-4" />
              </a>
              <button 
                onClick={() => {
                  const heroItem = MENU_ITEMS[0];
                  setSelectedItemForModal(heroItem);
                }}
                className="px-7 py-3.5 rounded-full bg-[#181310]/80 hover:bg-[#251d18] border border-[#443226] text-white text-sm font-medium tracking-wide transition-all backdrop-blur-md flex items-center gap-2 hover:border-amber-500/60"
              >
                <Heart className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span>Order Featured Latte ($4.80)</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. THE COFFEE EXPERIENCE / CRAFTSMANSHIP */}
      <section id="story" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-semibold tracking-widest uppercase text-amber-500">Uncompromising Standard</span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-white">Why Our Roast Tastes Sublime</h2>
          <p className="text-stone-400 text-sm md:text-base leading-relaxed">
            From misty volcanic hillsides to your hand-painted ceramic cup, our baristas calibrate humidity, grind size, and water mineral composition twice every single day.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-[#14100d] border border-[#261f1a] rounded-2xl p-8 relative hover:border-amber-600/50 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-6 group-hover:scale-110 transition-transform">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-white mb-2">Micro-Lot Selection</h3>
            <p className="text-sm text-stone-400 leading-relaxed">
              Direct-trade beans sourced ethically from certified women-led cooperatives in Yirgacheffe, Huila, and Antigua.
            </p>
          </div>

          <div className="bg-[#14100d] border border-[#261f1a] rounded-2xl p-8 relative hover:border-amber-600/50 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-6 group-hover:scale-110 transition-transform">
              <Flame className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-white mb-2">Cast Iron Drum Roast</h3>
            <p className="text-sm text-stone-400 leading-relaxed">
              Roasting profiles mapped down to 0.1°C thermal curves to tease out fragrant floral jasmine, stone fruit, and dark truffle notes.
            </p>
          </div>

          <div className="bg-[#14100d] border border-[#261f1a] rounded-2xl p-8 relative hover:border-amber-600/50 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-6 group-hover:scale-110 transition-transform">
              <Coffee className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-white mb-2">Latte Artistry & Foam</h3>
            <p className="text-sm text-stone-400 leading-relaxed">
              Microfoam steamed precisely to 65°C with 100% organic pasture-raised and bespoke oat milks that never separate.
            </p>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE COFFEE MENU */}
      <section id="menu" className="py-20 bg-[#0e0b09] border-y border-[#201813]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-xs font-semibold tracking-widest uppercase text-amber-500">Curated Offerings</span>
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mt-1">Signature Menu</h2>
              <p className="text-stone-400 text-sm mt-2">Select an item to customize roast, milk, and sweetness.</p>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-2 p-1.5 rounded-full bg-[#17120e] border border-[#2a1f18] self-start md:self-auto">
              {[
                { id: 'all', label: 'All Items' },
                { id: 'artisan', label: 'Artisan Creations' },
                { id: 'espresso', label: 'Pure Espresso' },
                { id: 'cold', label: 'Cold Drip & Nitro' },
                { id: 'pastry', label: 'Bakery' },
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                    activeCategory === cat.id
                      ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-md'
                      : 'text-stone-400 hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Menu Cards Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredItems.map(item => (
              <div 
                key={item.id}
                className="bg-[#14100d] border border-[#261f1a] rounded-2xl overflow-hidden hover:border-amber-600/40 transition-all duration-300 flex flex-col group hover:-translate-y-1 shadow-lg"
              >
                <div className="relative h-48 overflow-hidden bg-stone-900">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-90"
                  />
                  {item.isPopular && (
                    <span className="absolute top-3 left-3 bg-amber-500 text-stone-950 font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full shadow-md">
                      Chef's Choice
                    </span>
                  )}
                  <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-full text-[11px] font-semibold text-amber-300 flex items-center gap-1">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    <span>{item.rating}</span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-serif text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                        {item.name}
                      </h3>
                      <span className="font-serif text-base font-bold text-amber-400 shrink-0">
                        ${item.price.toFixed(2)}
                      </span>
                    </div>

                    <p className="text-xs text-stone-400 line-clamp-2 leading-relaxed mb-3">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {item.notes.map((note, idx) => (
                        <span key={idx} className="text-[10px] bg-[#1e1713] text-stone-300 px-2 py-0.5 rounded border border-[#33241b]">
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button 
                    onClick={() => setSelectedItemForModal(item)}
                    className="w-full py-2.5 rounded-xl bg-[#1d1612] hover:bg-amber-600 border border-[#38281e] hover:border-amber-500 text-stone-200 hover:text-white text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Customize & Add</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TABLE RESERVATION & COFFEE TASTING LOUNGE */}
      <section id="reserve" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="bg-gradient-to-br from-[#181310] to-[#100d0a] border border-[#2d221b] rounded-3xl p-8 md:p-14 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-600/10 blur-[100px] pointer-events-none rounded-full" />

          <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
            <div>
              <span className="text-xs font-semibold tracking-widest uppercase text-amber-500">Private Reserve</span>
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mt-2 leading-tight">
                Reserve Your Espresso Tasting Lounge
              </h2>
              <p className="text-stone-300 text-sm md:text-base mt-4 leading-relaxed">
                Join our head barista for a 45-minute sensory exploration. Sample 3 single-origin espresso pulls paired with artisanal chocolate truffles.
              </p>

              <div className="space-y-4 mt-8 text-sm text-stone-300">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-amber-500 shrink-0" />
                  <span>42 Velvet Street, Espresso Quarter, Suite 8B</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-amber-500 shrink-0" />
                  <span>Monday – Sunday: 07:00 AM – 10:00 PM</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-amber-500 shrink-0" />
                  <span>+1 (800) 246-BEAN / bookings@auraandbean.com</span>
                </div>
              </div>
            </div>

            {/* Booking Form */}
            <div className="bg-[#120e0c] border border-[#2a1f18] p-6 md:p-8 rounded-2xl shadow-xl">
              {reservationSubmitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-amber-500/20 border border-amber-500 text-amber-400 mx-auto flex items-center justify-center">
                    <Check className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-white">Table Reserved!</h3>
                  <p className="text-stone-300 text-sm max-w-sm mx-auto">
                    Thank you, {reservation.name || 'Coffee Lover'}! A confirmation with calendar invite was dispatched.
                  </p>
                  <button 
                    onClick={() => setReservationSubmitted(false)}
                    className="text-xs text-amber-400 hover:underline pt-2"
                  >
                    Book another session
                  </button>
                </div>
              ) : (
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    setReservationSubmitted(true);
                  }}
                  className="space-y-4"
                >
                  <h3 className="font-serif text-xl font-bold text-white mb-2">Book Tasting Session</h3>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-400 mb-1">Your Full Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Liam Sterling"
                      value={reservation.name}
                      onChange={(e) => setReservation({ ...reservation, name: e.target.value })}
                      className="w-full bg-[#1b1511] border border-[#33251c] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-stone-400 mb-1">Guests</label>
                      <select 
                        value={reservation.guests}
                        onChange={(e) => setReservation({ ...reservation, guests: e.target.value })}
                        className="w-full bg-[#1b1511] border border-[#33251c] rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                      >
                        <option>1 Person</option>
                        <option>2 Guests</option>
                        <option>3 - 4 Guests</option>
                        <option>VIP Tasting (5+)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-stone-400 mb-1">Time</label>
                      <select 
                        value={reservation.time}
                        onChange={(e) => setReservation({ ...reservation, time: e.target.value })}
                        className="w-full bg-[#1b1511] border border-[#33251c] rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                      >
                        <option>09:00 AM (Morning Brew)</option>
                        <option>13:00 PM (Afternoon Flight)</option>
                        <option>16:30 PM (Golden Hour)</option>
                        <option>18:30 PM (Evening Lounge)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-400 mb-1">Special Preferences / Roast Request</label>
                    <textarea 
                      rows={2}
                      placeholder="e.g. Prefer Ethiopian fruity notes, oat milk pairing..."
                      value={reservation.notes}
                      onChange={(e) => setReservation({ ...reservation, notes: e.target.value })}
                      className="w-full bg-[#1b1511] border border-[#33251c] rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-stone-950 font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-amber-950/40"
                  >
                    Confirm Lounge Reservation
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer className="border-t border-[#201813] bg-[#090706] py-14 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 text-sm">
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-amber-600 flex items-center justify-center text-white">
                <Coffee className="w-4 h-4" />
              </div>
              <span className="font-serif text-xl font-bold text-white">CEYLON BREW HOUSE</span>
            </div>
            <p className="text-stone-400 text-xs leading-relaxed">
              Crafting transcendent coffee rituals since 2018. Honoring the bean, the farmer, and the pour.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3 text-xs tracking-wider uppercase text-amber-400">Discover</h4>
            <ul className="space-y-2 text-stone-400 text-xs">
              <li><a href="#menu" className="hover:text-white">Our Signature Blends</a></li>
              <li><a href="#story" className="hover:text-white">The Extraction Process</a></li>
              <li><a href="#reserve" className="hover:text-white">Barista Masterclasses</a></li>
              <li><a href="#" className="hover:text-white">Wholesale Beans</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3 text-xs tracking-wider uppercase text-amber-400">Hours</h4>
            <div className="text-stone-400 text-xs space-y-1">
              <p className="flex justify-between"><span>Mon - Fri:</span> <span className="text-stone-200">6:30am - 9:00pm</span></p>
              <p className="flex justify-between"><span>Saturday:</span> <span className="text-stone-200">7:00am - 10:00pm</span></p>
              <p className="flex justify-between"><span>Sunday:</span> <span className="text-stone-200">8:00am - 8:00pm</span></p>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3 text-xs tracking-wider uppercase text-amber-400">Newsletter</h4>
            <p className="text-stone-400 text-xs mb-3">Subscribe for invitations to private cupping sessions and limited bean drops.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="your@email.com" 
                className="bg-[#16110e] border border-[#33241b] rounded-lg px-3 py-1.5 text-xs text-white flex-1 focus:outline-none focus:border-amber-500"
              />
              <button className="bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold px-3 py-1.5 rounded-lg text-xs">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-[#1d1611] mt-10 pt-6 flex flex-col md:flex-row items-center justify-between text-[11px] text-stone-500 gap-4">
          <p>© 2026 CEYLON BREW HOUSE Artisanal Roasters. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-stone-300">Privacy Policy</a>
            <a href="#" className="hover:text-stone-300">Terms of Service</a>
            <a href="#" className="hover:text-stone-300">Sitemap</a>
          </div>
        </div>
      </footer>

      {/* 8. ITEM CUSTOMIZATION MODAL */}
      {selectedItemForModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#15110e] border border-[#38291f] rounded-2xl max-w-md w-full overflow-hidden shadow-2xl relative">
            <button 
              onClick={() => setSelectedItemForModal(null)}
              className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/60 text-stone-300 hover:text-white flex items-center justify-center hover:bg-black"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="h-48 relative overflow-hidden">
              <img 
                src={selectedItemForModal.image} 
                alt={selectedItemForModal.name} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#15110e] via-transparent to-transparent" />
            </div>

            <div className="p-6 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-serif text-xl font-bold text-white">{selectedItemForModal.name}</h3>
                  <p className="text-xs text-stone-400 mt-1">{selectedItemForModal.description}</p>
                </div>
                <span className="font-serif text-xl font-bold text-amber-400">
                  ${selectedItemForModal.price.toFixed(2)}
                </span>
              </div>

              {/* Milk Option */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-amber-400 font-semibold mb-2">Choice of Milk</label>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  {['Whole Milk', 'Oat Milk (+0.50)', 'Almond Milk'].map(opt => (
                    <button
                      key={opt}
                      onClick={() => setMilkOption(opt)}
                      className={`py-2 px-2 rounded-lg border text-center transition-all ${
                        milkOption === opt 
                          ? 'border-amber-500 bg-amber-600/20 text-white font-semibold' 
                          : 'border-[#2d2119] text-stone-400 hover:border-stone-600'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sweetness / Sugar Level */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-amber-400 font-semibold mb-2">Sweetness Level</label>
                <div className="grid grid-cols-4 gap-2 text-xs">
                  {['Unsweetened', 'Less Sugar', 'Normal', 'Extra Sweet'].map(s => (
                    <button
                      key={s}
                      onClick={() => setSugarLevel(s)}
                      className={`py-2 px-1 rounded-lg border text-center transition-all ${
                        sugarLevel === s 
                          ? 'border-amber-500 bg-amber-600/20 text-white font-semibold' 
                          : 'border-[#2d2119] text-stone-400 hover:border-stone-600'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                onClick={() => addToCart(selectedItemForModal, sugarLevel, milkOption)}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-amber-950/50 mt-2 flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Order • ${(selectedItemForModal.price + (milkOption.includes('0.50') ? 0.5 : 0)).toFixed(2)}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 9. CART DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-[#130f0c] border-l border-[#2e231b] p-6 flex flex-col justify-between shadow-2xl">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#261d17]">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-amber-400" />
                    <h2 className="font-serif text-lg font-bold text-white">Your Coffee Basket</h2>
                  </div>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="p-1 rounded-full text-stone-400 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="py-4 space-y-4 max-h-[60vh] overflow-y-auto pr-1">
                  {cart.length === 0 ? (
                    <div className="text-center py-16 space-y-3">
                      <Coffee className="w-10 h-10 text-stone-600 mx-auto" />
                      <p className="text-stone-400 text-sm">Your coffee basket is currently empty.</p>
                      <button 
                        onClick={() => setIsCartOpen(false)}
                        className="text-amber-400 text-xs font-semibold hover:underline"
                      >
                        Explore the artisanal menu
                      </button>
                    </div>
                  ) : (
                    cart.map((item, idx) => (
                      <div key={idx} className="flex gap-3 bg-[#1a1410] border border-[#2b1f18] p-3 rounded-xl">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <h4 className="font-serif text-sm font-bold text-white">{item.name}</h4>
                          <p className="text-[11px] text-amber-400/80">{item.milk} • {item.sugar}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-xs font-bold text-stone-200">
                              ${(item.price * item.quantity).toFixed(2)}
                            </span>
                            <div className="flex items-center gap-2 bg-[#251b14] border border-[#3b2b20] rounded-lg px-2 py-0.5">
                              <button 
                                onClick={() => updateQuantity(idx, -1)}
                                className="text-stone-400 hover:text-white"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-xs font-bold px-1">{item.quantity}</span>
                              <button 
                                onClick={() => updateQuantity(idx, 1)}
                                className="text-stone-400 hover:text-white"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {cart.length > 0 && (
                <div className="pt-4 border-t border-[#261d17] space-y-3">
                  <div className="space-y-1.5 text-xs text-stone-400">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="text-stone-200 font-medium">${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Artisan Roaster Tax (8%)</span>
                      <span className="text-stone-200 font-medium">${(cartTotal * 0.08).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-[#261d17]">
                      <span>Estimated Total</span>
                      <span className="text-amber-400">${(cartTotal * 1.08).toFixed(2)}</span>
                    </div>
                  </div>

                  {orderSuccess ? (
                    <div className="p-3 bg-amber-500/20 border border-amber-500 rounded-xl text-center text-amber-300 text-xs font-bold animate-pulse">
                      ☕ Order placed! Preparing your pour right now...
                    </div>
                  ) : (
                    <button 
                      onClick={handleCheckout}
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-amber-950/60"
                    >
                      Instant Barista Checkout (${(cartTotal * 1.08).toFixed(2)})
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
