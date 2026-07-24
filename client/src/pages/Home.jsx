import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, Calendar, Award, Star, ArrowRight, ShieldCheck, Heart, ChevronRight, Scissors, Clock, MapPin, CheckCircle, MessageSquare } from 'lucide-react';
import { useApp } from '../context/AppContext';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import RatingStars from '../components/RatingStars';

export default function Home() {
  const [featuredServices, setFeaturedServices] = useState([]);
  const [packages, setPackages] = useState([]);
  const [offers, setOffers] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [staff, setStaff] = useState([]);

  const { startBookingService, startBookingPackage } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch live home page data
    fetch('/api/services?popular=true')
      .then(res => res.json())
      .then(data => Array.isArray(data) && setFeaturedServices(data.slice(0, 4)))
      .catch(console.error);

    fetch('/api/packages')
      .then(res => res.json())
      .then(data => Array.isArray(data) && setPackages(data.slice(0, 3)))
      .catch(console.error);

    fetch('/api/offers')
      .then(res => res.json())
      .then(data => Array.isArray(data) && setOffers(data))
      .catch(console.error);

    fetch('/api/reviews')
      .then(res => res.json())
      .then(data => data.reviews && setReviews(data.reviews.slice(0, 3)))
      .catch(console.error);

    fetch('/api/staff')
      .then(res => res.json())
      .then(data => Array.isArray(data) && setStaff(data.slice(0, 4)))
      .catch(console.error);
  }, []);

  const handleBookService = (service) => {
    startBookingService(service);
    navigate('/booking');
  };

  const handleBookPackage = (pkg) => {
    startBookingPackage(pkg);
    navigate('/booking');
  };

  return (
    <div className="space-y-24 pb-16">
      
      {/* 1. Full-Screen Luxury Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-luxury-dark text-white pt-10">
        {/* Background Image with Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1920&q=80"
            alt="Ezhil Salon Ambience"
            className="w-full h-full object-cover opacity-40 filter brightness-75 scale-105 transform animate-pulse duration-[10000ms]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-dark via-luxury-dark/60 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-1000">
          <div className="inline-flex items-center space-x-2 bg-gold-500/20 border border-gold-500/40 px-4 py-1.5 rounded-full text-gold-300 text-xs font-semibold tracking-wider uppercase backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span>Mahabalipuram's Premier Luxury Beauty Sanctuary</span>
          </div>

          <h1 className="font-heading text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-tight">
            Where Beauty Meets <span className="gold-gradient-text">Confidence</span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-beige-100 font-light leading-relaxed">
            Experience bespoke HD bridal makeovers, medical-grade HydraFacials, organic hair spa therapies, and government-certified beautician diploma training.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              to="/booking"
              className="w-full sm:w-auto gold-gradient-bg text-white font-medium px-8 py-4 rounded-full shadow-luxury hover:scale-105 transition-all flex items-center justify-center space-x-2 text-base"
            >
              <Calendar className="w-5 h-5" />
              <span>Book Appointment Online</span>
            </Link>

            <Link
              to="/packages"
              className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border border-gold-500/40 px-8 py-4 rounded-full backdrop-blur-md transition-all flex items-center justify-center space-x-2 text-base"
            >
              <span>Explore Bridal Packages</span>
              <ChevronRight className="w-4 h-4 text-gold-300" />
            </Link>
          </div>

          {/* Quick Metrics Bar */}
          <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto border-t border-white/10 text-center">
            <div>
              <span className="font-heading text-3xl font-bold text-gold-400 block">12+</span>
              <span className="text-xs text-beige-200 uppercase tracking-widest">Years Experience</span>
            </div>
            <div>
              <span className="font-heading text-3xl font-bold text-gold-400 block">5,000+</span>
              <span className="text-xs text-beige-200 uppercase tracking-widest">Happy Brides</span>
            </div>
            <div>
              <span className="font-heading text-3xl font-bold text-gold-400 block">4.9 ★</span>
              <span className="text-xs text-beige-200 uppercase tracking-widest">Google Rating</span>
            </div>
            <div>
              <span className="font-heading text-3xl font-bold text-gold-400 block">ISO 9001</span>
              <span className="text-xs text-beige-200 uppercase tracking-widest">Certified Academy</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Welcome & Founder Story Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1000&q=80"
                alt="Sowmiya Rajan - Founder"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 glass-card p-6 rounded-2xl shadow-luxury max-w-xs hidden sm:block">
              <div className="flex items-center space-x-3">
                <Award className="w-8 h-8 text-gold-600 shrink-0" />
                <div>
                  <span className="font-heading font-bold text-luxury-dark text-sm block">Sowmiya Rajan</span>
                  <span className="text-xs text-gray-600 block">Founder & Master Stylist</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 text-gold-700 text-xs font-bold tracking-widest uppercase bg-gold-100 px-3 py-1 rounded-full">
              <span>Our Story & Excellence</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-luxury-dark leading-tight">
              Crafting Timeless Elegance & Empowering Beauty Professionals
            </h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Located in the historic coastal city of Mahabalipuram, <strong>Ezhil Women's Salon & Academy</strong> is dedicated to delivering world-class luxury beauty treatments. From modern HD airbrush bridal transformations to revitalizing hair therapies and medical-grade facials, our team of certified specialists ensures you leave with radiance and confidence.
            </p>
            
            <div className="grid grid-cols-2 gap-4 text-sm font-medium text-luxury-dark pt-2">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-gold-600" />
                <span>100% Organic Products</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-gold-600" />
                <span>Waterproof Airbrush Makeup</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-gold-600" />
                <span>HydraFacial Technology</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-gold-600" />
                <span>Government Recognized Diploma</span>
              </div>
            </div>

            <div>
              <Link
                to="/about"
                className="inline-flex items-center space-x-2 font-semibold text-gold-700 hover:text-gold-800 text-sm group"
              >
                <span>Read Full Founder's Message</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Services Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-beige-100/50 py-16 rounded-3xl">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-gold-700 text-xs font-bold uppercase tracking-widest">Handcrafted Beauty Care</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-luxury-dark">Featured Salon Services</h2>
          <p className="text-gray-600 text-sm">Explore our top-rated hair, skin, makeup, and nail treatments.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredServices.map((service) => (
            <div
              key={service._id}
              className="bg-white rounded-2xl overflow-hidden shadow-luxury border border-beige-200 luxury-card-hover flex flex-col"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image || 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=600&q=80'}
                  alt={service.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 right-3 bg-luxury-dark/80 text-gold-300 text-[11px] font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm">
                  {service.duration} Mins
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-gold-700 font-bold block mb-1">
                    {service.category}
                  </span>
                  <h3 className="font-heading font-bold text-lg text-luxury-dark leading-snug">
                    {service.name}
                  </h3>
                  <p className="text-xs text-gray-500 mt-2 line-clamp-2 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-beige-200 flex items-center justify-between">
                  <span className="font-heading font-bold text-xl text-gold-700">
                    ₹{service.price.toLocaleString()}
                  </span>
                  <button
                    onClick={() => handleBookService(service)}
                    className="gold-gradient-bg text-white text-xs font-semibold px-4 py-2 rounded-full hover:opacity-90 transition-opacity"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center pt-10">
          <Link
            to="/services"
            className="inline-flex items-center space-x-2 text-sm font-semibold text-luxury-dark border-b-2 border-gold-500 hover:text-gold-700 transition-colors pb-1"
          >
            <span>View All Services & Pricing</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 4. Luxury Packages Tiers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-gold-700 text-xs font-bold uppercase tracking-widest">Curated Packages</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-luxury-dark">Bridal & Beauty Bundles</h2>
          <p className="text-gray-600 text-sm">Save up to 30% with our signature multi-service packages.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg) => (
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
                  Most Popular Bridal Choice
                </div>
              )}

              <div>
                <span className={`text-xs uppercase tracking-widest font-bold block mb-2 ${pkg.popular ? 'text-gold-300' : 'text-gold-700'}`}>
                  {pkg.category} Package
                </span>
                <h3 className="font-heading text-2xl font-bold mb-3">{pkg.name}</h3>
                <p className={`text-xs leading-relaxed mb-6 ${pkg.popular ? 'text-beige-200' : 'text-gray-600'}`}>
                  {pkg.description}
                </p>

                <div className="space-y-2.5 mb-8">
                  {pkg.includedServices.map((inc, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-xs">
                      <CheckCircle className={`w-4 h-4 shrink-0 mt-0.5 ${pkg.popular ? 'text-gold-400' : 'text-gold-600'}`} />
                      <span>{inc}</span>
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
                  onClick={() => handleBookPackage(pkg)}
                  className={`w-full py-3.5 rounded-full text-sm font-semibold transition-all ${
                    pkg.popular
                      ? 'gold-gradient-bg text-white hover:opacity-95 shadow-luxury'
                      : 'bg-luxury-dark text-white hover:bg-gold-600'
                  }`}
                >
                  Book Package
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Before & After Transformation Slider Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-gold-700 text-xs font-bold uppercase tracking-widest">Real Results</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-luxury-dark leading-tight">
              See the Transformation Before Your Eyes
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              Drag the interactive slider to experience the dramatic results of our Hair Botox, HydraFacials, and HD Bridal Makeovers.
            </p>
            <div className="pt-2">
              <Link
                to="/before-after"
                className="gold-gradient-bg text-white text-sm font-medium px-6 py-3 rounded-full shadow-luxury hover:opacity-95 transition-opacity inline-flex items-center space-x-2"
              >
                <span>View Full Transformation Gallery</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div>
            <BeforeAfterSlider
              beforeImage="https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80"
              afterImage="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80"
              title="Hair Botox & Silk Gloss"
              description="Eliminates frizz and restores brilliant mirror shine for 6 months."
            />
          </div>
        </div>
      </section>

      {/* 6. AI Concierge & Hairstyle Recommender Promo */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="gold-gradient-bg rounded-3xl p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-4 relative z-10">
            <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider inline-flex items-center space-x-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Powered by Gemini AI</span>
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold leading-tight">
              Instant AI Hairstyle & Color Recommendation
            </h2>
            <p className="text-gold-100 text-sm leading-relaxed">
              Not sure which cut or shade suits your face shape best? Upload a portrait photo and our AI beauty recommender analyzes your features in seconds.
            </p>
            <div className="pt-2">
              <Link
                to="/ai-hairstyle"
                className="bg-white text-luxury-dark font-bold text-sm px-6 py-3.5 rounded-full hover:bg-beige-100 transition-colors shadow-lg inline-flex items-center space-x-2"
              >
                <span>Try AI Hairstyle Tool Now</span>
                <ChevronRight className="w-4 h-4 text-gold-700" />
              </Link>
            </div>
          </div>

          <div className="relative z-10 flex justify-center">
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 text-center max-w-sm">
              <div className="w-16 h-16 rounded-full bg-white/20 mx-auto flex items-center justify-center text-white mb-3">
                <Sparkles className="w-8 h-8 animate-bounce" />
              </div>
              <h3 className="font-heading font-bold text-lg text-white mb-1">Ezhil Virtual Concierge</h3>
              <p className="text-xs text-gold-100 mb-4">Chat anytime with our AI assistant for price quotes, hours, and custom bridal advice.</p>
              <button
                onClick={() => {
                  const trigger = document.querySelector('.gold-gradient-bg.p-4');
                  if (trigger) trigger.click();
                }}
                className="w-full bg-white/20 hover:bg-white/30 text-white text-xs font-semibold py-2.5 rounded-xl border border-white/30 transition-colors"
              >
                Open Virtual Chat Assistant
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Testimonials & Reviews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-gold-700 text-xs font-bold uppercase tracking-widest">Real Customer Words</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-luxury-dark">Loved by Brides & Clients</h2>
          <p className="text-gray-600 text-sm">Read authentic feedback from women who trust Ezhil.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div
              key={review._id}
              className="bg-white p-6 rounded-2xl shadow-luxury border border-beige-200 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <RatingStars rating={review.rating} />
                <p className="text-xs sm:text-sm text-gray-700 italic leading-relaxed">
                  "{review.comment}"
                </p>
              </div>

              <div className="flex items-center space-x-3 pt-4 border-t border-beige-200">
                <img
                  src={review.photo || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80'}
                  alt={review.name}
                  className="w-10 h-10 rounded-full object-cover border border-gold-400"
                />
                <div>
                  <span className="font-heading font-bold text-sm text-luxury-dark block">{review.name}</span>
                  <span className="text-[11px] text-gold-700 font-medium block">{review.serviceName}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Academy Promo Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-luxury-brown text-white rounded-3xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center border border-gold-500/30">
          <div className="space-y-4">
            <span className="text-gold-400 text-xs font-bold uppercase tracking-widest">Government & ISO Certified</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold">Ezhil Beauty Training Academy</h2>
            <p className="text-beige-200 text-sm leading-relaxed">
              Build a successful career as a certified makeup artist or cosmetologist! Our hands-on masterclasses feature live client practice, airbrush equipment training, and startup assistance.
            </p>
            <div className="pt-2">
              <Link
                to="/services?category=Academy"
                className="gold-gradient-bg text-white text-sm font-semibold px-6 py-3 rounded-full shadow-luxury hover:opacity-95 transition-opacity inline-flex items-center space-x-2"
              >
                <span>View Diploma Courses & Syllabus</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-xl aspect-video border-2 border-gold-500/20">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
              alt="Academy Classroom"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

    </div>
  );
}
