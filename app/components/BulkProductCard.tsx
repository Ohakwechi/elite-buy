import React, { useState } from 'react';
import { Play, ShoppingBag, Calendar } from 'lucide-react';


interface BulkItem {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
  video: string;
}

const BulkProductCard = ({ item }: { item: BulkItem }) => {
  const [showVideo, setShowVideo] = useState(false);

  return (
<div>
    <div className="group relative bg-white border border-slate-200 rounded-2xl overflow-hidden transition-all hover:shadow-2xl">
      {/* Media Section */}
      <div className="relative h-64 w-full bg-slate-100">
        {!showVideo ? (
          <>
            <img 
              src={item.image} 
              alt={item.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <button 
              onClick={() => setShowVideo(true)}
              className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <div className="bg-white/90 p-3 rounded-full shadow-xl">
                <Play className="fill-slate-900 w-6 h-6" />
              </div>
            </button>
          </>
        ) : (
          <video 
            src={item.video} 
            autoPlay 
            controls 
            className="h-full w-full object-cover"
            onMouseLeave={() => setShowVideo(false)}
          />
        )}
        <div className="absolute top-4 left-4">
          <span className="bg-slate-900 text-white text-[10px] uppercase tracking-widest px-3 py-1 rounded-full font-bold">
            {item.category}
            </span>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6">
        <h3 className="text-xl font-semibold text-slate-900 mb-1">{item.name}</h3>
        <p className="text-slate-500 text-sm mb-4 line-clamp-2">{item.description}</p>
        
        <div className="flex items-center justify-between mb-6">
          <div>
            <span className="text-xs text-slate-400 block">Monthly Subscription</span>
            <span className="text-2xl font-bold text-slate-900">₦{item.price.toLocaleString()}</span>
          </div>
          <div className="text-right">
            <span className="text-xs text-slate-400 block">Delivery Window</span>
            <span className="text-sm font-medium text-emerald-600">Under 24 Hours</span>
          </div>
        </div>

        <button className="w-full bg-slate-900 text-white py-4 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors">
          <Calendar className="w-5 h-5" />
          Subscribe Now
        </button>
      </div>
    </div>
  );
};

export default BulkProductCard;