import React, { useState, useEffect } from 'react';
import { Star, MessageSquare, Plus, CheckCircle, Sparkles, X } from 'lucide-react';
import RatingStars from '../components/RatingStars';
import { useAuth } from '../context/AuthContext';

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [stats, setStats] = useState({ totalCount: 0, averageRating: 5.0 });
  const [modalOpen, setModalOpen] = useState(false);
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    name: user ? user.name : '',
    serviceName: 'Bridal Makeover / Hair Spa',
    rating: 5,
    comment: ''
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = () => {
    fetch('/api/reviews')
      .then(res => res.json())
      .then(data => {
        if (data.reviews) setReviews(data.reviews);
        if (data.stats) setStats(data.stats);
      })
      .catch(console.error);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, userId: user ? user.id || user._id : null })
      });
      if (res.ok) {
        setSubmitted(true);
        fetchReviews();
        setTimeout(() => {
          setSubmitted(false);
          setModalOpen(false);
        }, 2000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-gold-700 text-xs font-bold uppercase tracking-widest bg-gold-100 px-3 py-1 rounded-full">
          Verified Testimonials
        </span>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-luxury-dark">
          Client Reviews & Experiences
        </h1>
        <p className="text-gray-600 text-base">
          Read what our valued customers say about their transformations at Ezhil Women's Salon & Academy.
        </p>
      </div>

      {/* Stats & Add Review CTA Bar */}
      <div className="bg-white p-8 rounded-3xl shadow-luxury border border-beige-200 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center space-x-6">
          <div className="text-center">
            <span className="font-heading text-5xl font-bold text-luxury-dark block">
              {stats.averageRating}
            </span>
            <RatingStars rating={stats.averageRating} size="w-5 h-5" />
            <span className="text-xs text-gray-500 mt-1 block">Average Client Rating</span>
          </div>

          <div className="h-12 w-px bg-beige-200 hidden sm:block"></div>

          <div>
            <span className="font-heading text-2xl font-bold text-gold-700 block">
              {stats.totalCount}+ Verified Reviews
            </span>
            <p className="text-xs text-gray-500">100% authentic feedback from brides, students, and regular clients.</p>
          </div>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="gold-gradient-bg text-white font-semibold text-xs px-6 py-3.5 rounded-full shadow-luxury hover:opacity-95 transition-opacity flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Write a Review</span>
        </button>
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map(rev => (
          <div
            key={rev._id}
            className="bg-white p-6 rounded-2xl shadow-luxury border border-beige-200 space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <RatingStars rating={rev.rating} />
              <p className="text-xs sm:text-sm text-gray-700 italic leading-relaxed">
                "{rev.comment}"
              </p>
            </div>

            <div className="flex items-center space-x-3 pt-4 border-t border-beige-200">
              <img
                src={rev.photo || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80'}
                alt={rev.name}
                className="w-10 h-10 rounded-full object-cover border border-gold-400"
              />
              <div>
                <span className="font-heading font-bold text-sm text-luxury-dark block">{rev.name}</span>
                <span className="text-[11px] text-gold-700 font-medium block">{rev.serviceName}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Review Submission Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gold-500/20 relative">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-luxury-dark p-2"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-heading text-2xl font-bold text-luxury-dark mb-4">Leave a Review</h3>

            {submitted ? (
              <div className="text-center py-8 space-y-3">
                <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto" />
                <h4 className="font-bold text-luxury-dark text-lg">Thank You!</h4>
                <p className="text-xs text-gray-600">Your review has been submitted successfully.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Priya S."
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-beige-50 border border-beige-200 rounded-xl p-2.5 text-sm focus:outline-none focus:border-gold-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Service Received</label>
                  <input
                    type="text"
                    required
                    placeholder="Bridal Makeup / HydraFacial / Hair Spa"
                    value={formData.serviceName}
                    onChange={(e) => setFormData({ ...formData, serviceName: e.target.value })}
                    className="w-full bg-beige-50 border border-beige-200 rounded-xl p-2.5 text-sm focus:outline-none focus:border-gold-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Rating (1 to 5 Stars)</label>
                  <select
                    value={formData.rating}
                    onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
                    className="w-full bg-beige-50 border border-beige-200 rounded-xl p-2.5 text-sm font-semibold text-gold-700 focus:outline-none focus:border-gold-500"
                  >
                    <option value={5}>5 Stars — Excellent ✨</option>
                    <option value={4}>4 Stars — Very Good</option>
                    <option value={3}>3 Stars — Average</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Your Feedback</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Share your experience at Ezhil..."
                    value={formData.comment}
                    onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                    className="w-full bg-beige-50 border border-beige-200 rounded-xl p-2.5 text-sm focus:outline-none focus:border-gold-500"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full gold-gradient-bg text-white font-semibold text-xs py-3 rounded-full shadow-luxury"
                >
                  Submit Review
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
