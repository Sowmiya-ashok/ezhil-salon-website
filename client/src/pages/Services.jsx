import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, Clock, Sparkles, CheckCircle, GraduationCap, ChevronRight, Scissors } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Services() {
  const [services, setServices] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'All';
  const [searchQuery, setSearchQuery] = useState('');
  const [academyCourses, setAcademyCourses] = useState([]);

  const { startBookingService } = useApp();
  const navigate = useNavigate();

  const categories = ['All', 'Hair', 'Skin Care', 'Makeup', 'Nail Care', 'Academy'];

  useEffect(() => {
    fetch('/api/services')
      .then(res => res.json())
      .then(data => Array.isArray(data) && setServices(data))
      .catch(console.error);

    fetch('/api/academy')
      .then(res => res.json())
      .then(data => Array.isArray(data) && setAcademyCourses(data))
      .catch(console.error);
  }, []);

  const handleCategoryChange = (cat) => {
    if (cat === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: cat });
    }
  };

  const filteredServices = services.filter((s) => {
    const matchesCategory = activeCategory === 'All' || activeCategory === 'Academy' || s.category === activeCategory;
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          s.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleBook = (service) => {
    startBookingService(service);
    navigate('/booking');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-gold-700 text-xs font-bold uppercase tracking-widest bg-gold-100 px-3 py-1 rounded-full">
          Signature Treatments & Courses
        </span>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-luxury-dark">
          Our Services & Academy Offerings
        </h1>
        <p className="text-gray-600 text-base leading-relaxed">
          From HD bridal makeovers and hair botox to government certified beauty diplomas. Select a category below to explore.
        </p>
      </div>

      {/* Category Tabs & Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-beige-200 pb-6">
        
        <div className="flex flex-wrap gap-2 overflow-x-auto w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all flex items-center space-x-1.5 ${
                activeCategory === cat
                  ? 'gold-gradient-bg text-white shadow-luxury'
                  : 'bg-white text-gray-700 hover:bg-beige-100 border border-beige-200'
              }`}
            >
              {cat === 'Academy' && <GraduationCap className="w-3.5 h-3.5" />}
              <span>{cat}</span>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search services..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-beige-200 rounded-full pl-10 pr-4 py-2 text-xs focus:outline-none focus:border-gold-500 shadow-sm"
          />
        </div>
      </div>

      {/* Academy Special View when 'Academy' selected */}
      {activeCategory === 'Academy' ? (
        <div className="space-y-8">
          <div className="bg-luxury-brown text-white p-8 rounded-3xl space-y-3">
            <span className="text-gold-400 text-xs font-bold uppercase tracking-widest flex items-center space-x-1">
              <GraduationCap className="w-4 h-4" />
              <span>Government Recognized & ISO Certified Academy</span>
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold">Empowering Women in Beauty & Cosmetology</h2>
            <p className="text-beige-200 text-sm max-w-2xl leading-relaxed">
              Our structured diploma programs provide 100% practical hands-on training with professional tool kits and client practice.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {academyCourses.map((course) => (
              <div key={course._id} className="bg-white rounded-3xl overflow-hidden shadow-luxury border border-beige-200 flex flex-col justify-between p-6 space-y-4">
                <div className="space-y-3">
                  <div className="h-44 rounded-2xl overflow-hidden mb-3">
                    <img src={course.image || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80'} alt={course.title} className="w-full h-full object-cover" />
                  </div>
                  <span className="text-[11px] font-bold text-gold-700 uppercase tracking-widest bg-gold-50 px-2.5 py-1 rounded-full border border-gold-200 inline-block">
                    {course.duration} • {course.level}
                  </span>
                  <h3 className="font-heading font-bold text-xl text-luxury-dark">{course.title}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">{course.description}</p>
                  
                  <div className="space-y-1.5 pt-2">
                    <span className="text-xs font-semibold text-luxury-dark block">Key Modules Covered:</span>
                    {course.modules && course.modules.map((mod, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-xs text-gray-600">
                        <CheckCircle className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                        <span>{mod}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-beige-200 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-gray-400 uppercase block">Course Fee</span>
                    <span className="font-heading font-bold text-2xl text-gold-700">₹{course.fee.toLocaleString()}</span>
                  </div>
                  <a
                    href="https://wa.me/919345861852"
                    target="_blank"
                    rel="noreferrer"
                    className="gold-gradient-bg text-white text-xs font-semibold px-4 py-2.5 rounded-full hover:opacity-90 transition-opacity"
                  >
                    Enquire Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Regular Services Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div
              key={service._id}
              className="bg-white rounded-3xl overflow-hidden shadow-luxury border border-beige-200 luxury-card-hover flex flex-col justify-between"
            >
              <div>
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.image || 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=600&q=80'}
                    alt={service.name}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 right-3 bg-luxury-dark/80 text-gold-300 text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>{service.duration} mins</span>
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs text-gold-700 font-bold uppercase tracking-wider">
                    <span>{service.category}</span>
                    <span>{service.subCategory}</span>
                  </div>
                  <h3 className="font-heading font-bold text-xl text-luxury-dark leading-snug">
                    {service.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-beige-100 flex items-center justify-between mt-4">
                <div>
                  <span className="text-[10px] text-gray-400 block uppercase font-semibold">Standard Rate</span>
                  <span className="font-heading font-bold text-2xl text-gold-700">
                    ₹{service.price.toLocaleString()}
                  </span>
                </div>

                <button
                  onClick={() => handleBook(service)}
                  className="gold-gradient-bg text-white text-xs font-semibold px-5 py-2.5 rounded-full hover:opacity-90 transition-opacity shadow-md"
                >
                  Book Treatment
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
