import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Calendar, Bell, User, Clock, CheckCircle, XCircle, RefreshCw, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { user, token, logout } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [activeTab, setActiveTab] = useState('appointments');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      fetch('/api/appointments/user', {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(res => res.json())
        .then(data => Array.isArray(data) && setAppointments(data))
        .catch(console.error)
        .finally(() => setLoading(false));

      fetch(`/api/notifications?userId=${user ? user.id || user._id : ''}`)
        .then(res => res.json())
        .then(data => Array.isArray(data) && setNotifications(data))
        .catch(console.error);
    }
  }, [token, user]);

  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this appointment?')) return;
    try {
      const res = await fetch(`/api/appointments/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setAppointments(prev => prev.map(a => a._id === id ? { ...a, status: 'Cancelled' } : a));
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (!user) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="font-heading text-2xl font-bold text-luxury-dark">Customer Account Sign In Required</h2>
        <p className="text-xs text-gray-500">Please sign in to view your appointment history and notifications.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      
      {/* User Greeting Card */}
      <div className="gold-gradient-bg text-white p-8 rounded-3xl shadow-luxury flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-full bg-white/20 text-white font-heading font-bold text-2xl flex items-center justify-center border-2 border-white/40">
            {user.name ? user.name[0].toUpperCase() : 'U'}
          </div>
          <div>
            <h1 className="font-heading text-2xl sm:text-3xl font-bold">{user.name}</h1>
            <span className="text-xs text-gold-100">{user.email} • {user.phone}</span>
          </div>
        </div>

        <button
          onClick={logout}
          className="bg-white/20 hover:bg-white/30 text-white text-xs font-semibold px-5 py-2.5 rounded-full border border-white/30 transition-colors flex items-center space-x-1"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-beige-200 space-x-8 text-sm font-semibold">
        <button
          onClick={() => setActiveTab('appointments')}
          className={`pb-3 flex items-center space-x-2 transition-colors ${
            activeTab === 'appointments' ? 'text-gold-700 border-b-2 border-gold-500' : 'text-gray-500 hover:text-gray-800'
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>My Appointments ({appointments.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('notifications')}
          className={`pb-3 flex items-center space-x-2 transition-colors ${
            activeTab === 'notifications' ? 'text-gold-700 border-b-2 border-gold-500' : 'text-gray-500 hover:text-gray-800'
          }`}
        >
          <Bell className="w-4 h-4" />
          <span>Notifications ({notifications.length})</span>
        </button>
      </div>

      {/* Tab Content: Appointments */}
      {activeTab === 'appointments' && (
        <div className="space-y-4">
          {loading ? (
            <p className="text-xs text-gray-500 py-8 text-center">Loading appointments...</p>
          ) : appointments.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl text-center space-y-4 border border-beige-200">
              <Calendar className="w-12 h-12 text-gold-400 mx-auto" />
              <h3 className="font-heading text-xl font-bold text-luxury-dark">No Appointments Found</h3>
              <p className="text-xs text-gray-500">Book your first salon treatment or bridal package today!</p>
              <div>
                <Link to="/booking" className="gold-gradient-bg text-white text-xs font-semibold px-6 py-2.5 rounded-full shadow-md inline-block">
                  Book Now
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {appointments.map((app) => (
                <div key={app._id} className="bg-white p-6 rounded-3xl shadow-luxury border border-beige-200 space-y-4 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-gold-700">
                        {app.serviceName || app.packageName || 'Salon Appointment'}
                      </span>
                      <span className={`text-[11px] font-bold px-3 py-0.5 rounded-full border ${
                        app.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                        app.status === 'Completed' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                        app.status === 'Cancelled' ? 'bg-red-50 text-red-700 border-red-200' :
                        'bg-amber-50 text-amber-700 border-amber-200'
                      }`}>
                        {app.status}
                      </span>
                    </div>

                    <div className="text-xs space-y-1 text-gray-600 pt-1">
                      <p><strong>Date & Time:</strong> {app.date} at {app.timeSlot}</p>
                      <p><strong>Specialist:</strong> {app.staffName}</p>
                      <p><strong>Total Amount:</strong> ₹{app.totalAmount.toLocaleString()}</p>
                    </div>
                  </div>

                  {app.status !== 'Cancelled' && app.status !== 'Completed' && (
                    <div className="pt-3 border-t border-beige-100 flex justify-end space-x-2">
                      <button
                        onClick={() => handleCancel(app._id)}
                        className="text-xs font-semibold text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-lg border border-red-200"
                      >
                        Cancel Booking
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab Content: Notifications */}
      {activeTab === 'notifications' && (
        <div className="space-y-4">
          {notifications.map((notif) => (
            <div key={notif._id} className="bg-white p-5 rounded-2xl shadow-sm border border-beige-200 flex items-start space-x-3">
              <Bell className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-heading font-bold text-sm text-luxury-dark">{notif.title}</h4>
                <p className="text-xs text-gray-600 mt-1">{notif.message}</p>
                <span className="text-[10px] text-gray-400 mt-2 block">{new Date(notif.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
