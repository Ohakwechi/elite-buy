'use client'
import React from 'react';
import BulkProductCard from './components/BulkProductCard'; // The component from the previous message

const LandingPage = () => {
  // Mock data for the categories
  const packages = [
    {
      id: 1,
      name: "Organic Pantry Bulk",
      category: "Foodstuff",
      description: "Monthly supply of premium grains, oils, and fresh produce sourced directly.",
      price: 150000,
      image: "https://www.guardian.in/cdn/shop/articles/Best-Bulking-Foods-For-You.jpg?crop=center&height=1200&v=1713420707&width=1200", // Replace with your assets
      video: "/food-preview.mp4"
    },
    {
      id: 2,
      name: "Executive Suite Setup",
      category: "Equipment",
      description: "High-end office ergonomics and tech hardware for new branch setups.",
      price: 850000,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0yw_H8qkc-0HKDBJTuh3hzIeWhPl4yDjMEw&s",
      video: "/office-preview.mp4"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation */}
      <nav className="flex justify-between items-center px-8 py-6 bg-white border-b border-slate-100">
        <h1 className="text-2xl font-black tracking-tighter text-slate-900 italic">ELITEBUY.</h1>
        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
          <a href="#" className="hover:text-slate-900 transition">Categories</a>
          <a href="#" className="hover:text-slate-900 transition">How it Works</a>
          <a href="#" className="hover:text-slate-900 transition">Concierge</a>
        </div>
        <button className="bg-slate-900 text-white px-6 py-2 rounded-full text-sm font-bold">
          Get Started
        </button>
      </nav>

      {/* Hero Section */}
      <header className="max-w-7xl mx-auto px-8 py-20 text-center" style={{
        backgroundImage: 'url("https://img.freepik.com/premium-photo/shopping-background-hd-8k-wallpaper-stock-photographic-image_890746-30460.jpg")' 
        , backgroundPosition: "center", backgroundRepeat: "no-repeat", backgroundSize: "cover"
      }}>
        <span className="text-emerald-600 font-bold tracking-widest text-xs uppercase bg-emerald-50 px-4 py-2 rounded-full">
          Trusted by Top Executives & Planners
        </span>
        <h2 className="mt-6 text-5xl md:text-7xl font-bold text-yellow-200 tracking-tight leading-tight">
          Bulk Procurement <br />
          <span className="text-slate-400">On Autopilot.</span>
        </h2>
        <p className="mt-6 text-xl text-white max-w-2xl mx-auto">
          Automate your recurring bulk purchases. From high-grade foodstuff to luxury furniture, 
          delivered to your doorstep within 24 hours.
        </p>
      </header>

      {/* Subscription Grid */}
      <main className="max-w-7xl mx-auto px-8 pb-24">
        <div className="flex items-center justify-between mb-12">
          <h3 className="text-2xl font-bold text-slate-900">Featured Packages</h3>
          <div className="flex gap-2">
            {['Foodstuff', 'Furniture', 'Equipment'].map((cat) => (
              <button key={cat} className="px-4 py-2 rounded-lg bg-white border border-slate-200 text-sm hover:bg-slate-50 transition">
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <BulkProductCard key={pkg.id} item={pkg} />
          ))}
          
          {/* Empty State/Request Custom */}
          <div className="border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center p-8 text-center bg-white/50">
            <div className="bg-slate-100 p-4 rounded-full mb-4">
              <span className="text-2xl">✨</span>
            </div>
            <h4 className="font-semibold text-slate-900">Need something specific?</h4>
            <p className="text-sm text-slate-500 mt-2 mb-6">Our concierge can source any bulk item globally.</p>
            <button className="text-sm font-bold text-slate-900 underline">Chat with Concierge</button>
          </div>
        </div>
      </main>
      
      {/* 24-Hour Promise Footer */}
      <section className="bg-slate-900 py-12">
         <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-white">
               <h4 className="text-xl font-bold">The 24-Hour Lockdown</h4>
               <p className="text-slate-400 text-sm">Once you pay, logistics are triggered instantly.</p>
            </div>
            <div className="flex gap-12">
               <div className="text-center">
                  <div className="text-emerald-400 text-2xl font-bold">100%</div>
                  <div className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">Trust Rating</div>
               </div>
               <div className="text-center">
                  <div className="text-emerald-400 text-2xl font-bold">&lt;24h</div>
                  <div className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">Delivery Time</div>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default LandingPage;