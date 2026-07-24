import React, { useState, useEffect } from 'react';
import { Sparkles, Maximize2, X } from 'lucide-react';

export default function Gallery() {
  const [items, setItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState(null);

  const categories = ['All', 'Bridal', 'Hair', 'Makeup', 'Skin', 'Nails', 'Academy', 'BeforeAfter'];

  useEffect(() => {
    fetch('/api/gallery')
      .then(res => res.json())
      .then(data => Array.isArray(data) && setItems(data))
      .catch(console.error);
  }, []);

  const filteredItems = items.filter(
    item => activeCategory === 'All' || item.category === activeCategory
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-gold-700 text-xs font-bold uppercase tracking-widest bg-gold-100 px-3 py-1 rounded-full">
          Portfolio & Transformations
        </span>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-luxury-dark">
          Our Beauty Gallery
        </h1>
        <p className="text-gray-600 text-base">
          Browse real work created by Sowmiya Rajan & the master stylists at Ezhil Salon & Academy.
        </p>
      </div>

      {/* Categories Bar */}
      <div className="flex flex-wrap items-center justify-center gap-2 border-b border-beige-200 pb-4">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              activeCategory === cat
                ? 'gold-gradient-bg text-white shadow-luxury'
                : 'bg-white text-gray-700 hover:bg-beige-100 border border-beige-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Masonry Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {filteredItems.map(item => (
          <div
            key={item._id}
            onClick={() => setSelectedImage(item)}
            className="break-inside-avoid bg-white rounded-2xl overflow-hidden shadow-luxury border border-beige-200 group cursor-pointer relative"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-5 text-white">
              <span className="text-[10px] uppercase font-bold text-gold-300 tracking-wider">
                {item.category}
              </span>
              <h3 className="font-heading font-bold text-base">{item.title}</h3>
              {item.description && <p className="text-xs text-gray-200 mt-1">{item.description}</p>}
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 animate-in fade-in"
        >
          <button className="absolute top-6 right-6 text-white hover:text-gold-400 p-2">
            <X className="w-8 h-8" />
          </button>
          <div className="max-w-4xl max-h-[85vh] overflow-hidden rounded-2xl" onClick={e => e.stopPropagation()}>
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="w-full h-full object-contain"
            />
            <div className="bg-luxury-dark text-white p-4 text-center">
              <h3 className="font-heading text-lg font-bold">{selectedImage.title}</h3>
              <p className="text-xs text-gold-300">{selectedImage.category}</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
