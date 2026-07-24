import React, { useState, useEffect } from 'react';
import { Tag, Copy, Check, Calendar, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Offers() {
  const [offers, setOffers] = useState([]);
  const [copiedCode, setCopiedCode] = useState('');

  useEffect(() => {
    fetch('/api/offers')
      .then(res => res.json())
      .then(data => Array.isArray(data) && setOffers(data))
      .catch(console.error);
  }, []);

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(''), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-gold-700 text-xs font-bold uppercase tracking-widest bg-gold-100 px-3 py-1 rounded-full">
          Exclusive Discounts
        </span>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-luxury-dark">
          Special Salon & Academy Offers
        </h1>
        <p className="text-gray-600 text-base">
          Copy your preferred coupon code below and mention it during online booking or salon checkout!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {offers.map((offer) => (
          <div
            key={offer._id}
            className="bg-white rounded-3xl overflow-hidden shadow-luxury border border-beige-200 flex flex-col justify-between"
          >
            <div>
              <div className="relative h-44 overflow-hidden">
                <img
                  src={offer.bannerImage || 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80'}
                  alt={offer.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                  {offer.discountPercent}% OFF
                </span>
              </div>

              <div className="p-6 space-y-3">
                <h3 className="font-heading font-bold text-xl text-luxury-dark leading-snug">
                  {offer.title}
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {offer.description}
                </p>
                <div className="flex items-center space-x-1.5 text-xs text-gray-500 pt-1">
                  <Calendar className="w-3.5 h-3.5 text-gold-600" />
                  <span>Valid until {new Date(offer.validUntil).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            <div className="p-6 pt-0 border-t border-beige-100 flex items-center justify-between mt-4">
              <div className="bg-beige-100 border border-dashed border-gold-500 px-3 py-1.5 rounded-xl flex items-center space-x-2">
                <Tag className="w-3.5 h-3.5 text-gold-700" />
                <span className="font-mono font-bold text-sm text-luxury-dark">{offer.code}</span>
              </div>

              <button
                onClick={() => handleCopy(offer.code)}
                className="gold-gradient-bg text-white text-xs font-semibold px-4 py-2 rounded-full hover:opacity-90 transition-opacity flex items-center space-x-1"
              >
                {copiedCode === offer.code ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Code</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
