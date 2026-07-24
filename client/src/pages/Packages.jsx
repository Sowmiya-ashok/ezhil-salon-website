import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Sparkles, Star, Calendar, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Packages() {
  const [packages, setPackages] = useState([]);
  const { startBookingPackage } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    fetch('/api/packages')
      .then(res => res.json())
      .then(data => Array.isArray(data) && setPackages(data))
      .catch(console.error);
  }, []);

  const handleBook = (pkg) => {
    startBookingPackage(pkg);
    navigate('/booking');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-gold-700 text-xs font-bold uppercase tracking-widest bg-gold-100 px-3 py-1 rounded-full">
          Curated Luxury Bundles
        </span>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-luxury-dark">
          Bridal & Beauty Packages
        </h1>
        <p className="text-gray-600 text-base leading-relaxed">
          Comprehensive multi-treatment packages tailored for weddings, receptions, and pre-event glowing makeovers with exclusive bundled savings.
        </p>
      </div>

      {/* Package Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {packages.map((pkg) => {
          const savings = pkg.originalPrice - pkg.packagePrice;
          return (
            <div
              key={pkg._id}
              className={`rounded-3xl p-8 flex flex-col justify-between relative transition-all duration-300 ${
                pkg.popular
                  ? 'bg-luxury-brown text-white shadow-2xl scale-105 border-2 border-gold-400'
                  : 'bg-white text-luxury-dark shadow-luxury border border-beige-200'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 gold-gradient-bg text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider shadow-md">
                  ★ Recommended Bridal Tier
                </div>
              )}

              <div>
                <div className="flex justify-between items-start mb-2">
                  <span className={`text-xs uppercase tracking-widest font-bold block ${pkg.popular ? 'text-gold-300' : 'text-gold-700'}`}>
                    {pkg.category} Package
                  </span>
                  {savings > 0 && (
                    <span className="bg-emerald-500/20 text-emerald-300 text-[11px] font-bold px-2 py-0.5 rounded-full border border-emerald-400/30">
                      Save ₹{savings.toLocaleString()}
                    </span>
                  )}
                </div>

                <h3 className="font-heading text-2xl font-bold mb-3">{pkg.name}</h3>
                <p className={`text-xs leading-relaxed mb-6 ${pkg.popular ? 'text-beige-200' : 'text-gray-600'}`}>
                  {pkg.description}
                </p>

                <div className="space-y-3 mb-8">
                  <span className={`text-xs font-semibold block uppercase tracking-wider ${pkg.popular ? 'text-gold-200' : 'text-luxury-dark'}`}>
                    Included Services:
                  </span>
                  {pkg.includedServices.map((inc, idx) => (
                    <div key={idx} className="flex items-start space-x-2.5 text-xs">
                      <CheckCircle className={`w-4 h-4 shrink-0 mt-0.5 ${pkg.popular ? 'text-gold-400' : 'text-gold-600'}`} />
                      <span className="leading-tight">{inc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-gold-500/20">
                <div className="flex items-baseline space-x-3 mb-4">
                  <span className="font-heading text-3xl font-bold text-gold-400">
                    ₹{pkg.packagePrice.toLocaleString()}
                  </span>
                  <span className={`text-sm line-through ${pkg.popular ? 'text-beige-300' : 'text-gray-400'}`}>
                    ₹{pkg.originalPrice.toLocaleString()}
                  </span>
                </div>

                <button
                  onClick={() => handleBook(pkg)}
                  className={`w-full py-3.5 rounded-full text-sm font-semibold transition-all shadow-md ${
                    pkg.popular
                      ? 'gold-gradient-bg text-white hover:opacity-95 shadow-luxury'
                      : 'bg-luxury-dark text-white hover:bg-gold-600'
                  }`}
                >
                  Book Package Online
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
