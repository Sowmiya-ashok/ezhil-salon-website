import React from 'react';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function BeforeAfter() {
  const transformations = [
    {
      title: "Hair Botox Silk Restorative Therapy",
      description: "Severe frizz and heat damage repaired to silky, reflective smooth finish.",
      beforeImage: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80",
      afterImage: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "7-in-1 HydraFacial Pore Detox",
      description: "Deep blackhead extraction & microdermabrasion leaving glass-skin glow.",
      beforeImage: "https://images.unsplash.com/photo-1512290900673-7002fe5cd6a6?auto=format&fit=crop&w=800&q=80",
      afterImage: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Airbrush Bridal Waterproof Makeover",
      description: "Complete 24-hour Muhurtham bridal transformation with zero cakeiness.",
      beforeImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
      afterImage: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-gold-700 text-xs font-bold uppercase tracking-widest bg-gold-100 px-3 py-1 rounded-full">
          Interactive Comparison
        </span>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-luxury-dark">
          Before & After Transformations
        </h1>
        <p className="text-gray-600 text-base leading-relaxed">
          Drag the center handle on any card to compare real client results before and after treatment.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {transformations.map((t, index) => (
          <BeforeAfterSlider
            key={index}
            title={t.title}
            description={t.description}
            beforeImage={t.beforeImage}
            afterImage={t.afterImage}
          />
        ))}
      </div>

      <div className="bg-beige-100 rounded-3xl p-8 text-center space-y-4 max-w-3xl mx-auto border border-beige-200">
        <h3 className="font-heading text-2xl font-bold text-luxury-dark">Want Similar Results for Your Hair & Skin?</h3>
        <p className="text-xs sm:text-sm text-gray-600">Consult with Sowmiya Rajan & our senior specialists in Mahabalipuram.</p>
        <div>
          <Link
            to="/booking"
            className="gold-gradient-bg text-white font-semibold text-xs px-6 py-3 rounded-full shadow-luxury inline-block hover:opacity-90"
          >
            Book Your Transformation Consultation
          </Link>
        </div>
      </div>

    </div>
  );
}
