import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Shield, Calendar, Scissors, Award, Star, Tag, Image, Users, Bell, Plus, Trash2, Edit, CheckCircle, XCircle, LogOut } from 'lucide-react';

export default function AdminDashboard() {
  const { user, token, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  const [appointments, setAppointments] = useState([]);
  const [services, setServices] = useState([]);
  const [packages, setPackages] = useState([]);
  const [offers, setOffers] = useState([]);
  const [staff, setStaff] = useState([]);
  const [reviews, setReviews] = useState([]);

  // Form Modals state
  const [newServiceModal, setNewServiceModal] = useState(false);
  const [serviceForm, setServiceForm] = useState({ name: '', category: 'Hair', description: '', duration: 60, price: 1000, image: '' });

  const [newOfferModal, setNewOfferModal] = useState(false);
  const [offerForm, setOfferForm] = useState({ title: '', code: '', discountPercent: 15, description: '', validUntil: '2026-12-31' });

  const [newNotifModal, setNewNotifModal] = useState(false);
  const [notifForm, setNotifForm] = useState({ title: '', message: '' });

  useEffect(() => {
    if (token && user && (user.role === 'admin' || user.isAdmin)) {
      fetchAllData();
    }
  }, [token, user]);

  const fetchAllData = () => {
    fetch('/api/appointments/admin', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json()).then(data => Array.isArray(data) && setAppointments(data)).catch(console.error);

    fetch('/api/services').then(r => r.json()).then(data => Array.isArray(data) && setServices(data)).catch(console.error);
    fetch('/api/packages').then(r => r.json()).then(data => Array.isArray(data) && setPackages(data)).catch(console.error);
    fetch('/api/offers/all', { headers: { Authorization: `Bearer ${token}` } }).then(r => r.json()).then(data => Array.isArray(data) && setOffers(data)).catch(console.error);
    fetch('/api/staff/all', { headers: { Authorization: `Bearer ${token}` } }).then(r => r.json()).then(data => Array.isArray(data) && setStaff(data)).catch(console.error);
    fetch('/api/reviews/admin', { headers: { Authorization: `Bearer ${token}` } }).then(r => r.json()).then(data => Array.isArray(data) && setReviews(data)).catch(console.error);
  };

  const handleUpdateAppointmentStatus = async (id, status) => {
    try {
      const res = await fetch(`/api/appointments/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        setAppointments(prev => prev.map(a => a._id === id ? { ...a, status } : a));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateService = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/services', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(serviceForm)
      });
      if (res.ok) {
        setNewServiceModal(false);
        fetchAllData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteService = async (id) => {
    if (!window.confirm('Delete service?')) return;
    try {
      await fetch(`/api/services/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
      setServices(prev => prev.filter(s => s._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateOffer = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/offers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(offerForm)
      });
      if (res.ok) {
        setNewOfferModal(false);
        fetchAllData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSendNotification = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/notifications/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(notifForm)
      });
      if (res.ok) {
        setNewNotifModal(false);
        alert('Announcement broadcasted to all customer dashboards!');
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (!user || (user.role !== 'admin' && !user.isAdmin)) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center space-y-4">
        <Shield className="w-12 h-12 text-red-500 mx-auto" />
        <h2 className="font-heading text-2xl font-bold text-luxury-dark">Admin Access Restricted</h2>
        <p className="text-xs text-gray-500">You must be signed in with an Admin account to access this dashboard.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header Bar */}
      <div className="bg-luxury-brown text-white p-6 rounded-3xl shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4 border border-gold-500/30">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl gold-gradient-bg text-white flex items-center justify-center shadow-lg">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-heading text-2xl font-bold">Ezhil Admin Control Center</h1>
            <span className="text-xs text-gold-300">Logged in as Owner ({user.email})</span>
          </div>
        </div>

        <button
          onClick={logout}
          className="bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-4 py-2 rounded-full border border-white/20"
        >
          Sign Out
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-beige-200 pb-4 text-xs font-bold">
        {['overview', 'appointments', 'services', 'offers', 'staff', 'reviews'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2.5 rounded-full capitalize transition-all ${
              activeTab === tab ? 'gold-gradient-bg text-white shadow-md' : 'bg-white text-gray-700 hover:bg-beige-100 border border-beige-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* TAB: Overview Stats */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-luxury border border-beige-200">
              <span className="text-xs text-gray-500 font-bold block uppercase">Total Appointments</span>
              <span className="font-heading text-3xl font-bold text-gold-700 mt-1 block">{appointments.length}</span>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-luxury border border-beige-200">
              <span className="text-xs text-gray-500 font-bold block uppercase">Active Services</span>
              <span className="font-heading text-3xl font-bold text-luxury-dark mt-1 block">{services.length}</span>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-luxury border border-beige-200">
              <span className="text-xs text-gray-500 font-bold block uppercase">Active Offers</span>
              <span className="font-heading text-3xl font-bold text-gold-700 mt-1 block">{offers.length}</span>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-luxury border border-beige-200">
              <span className="text-xs text-gray-500 font-bold block uppercase">Staff Members</span>
              <span className="font-heading text-3xl font-bold text-luxury-dark mt-1 block">{staff.length}</span>
            </div>
          </div>

          <div className="flex justify-end space-x-3">
            <button
              onClick={() => setNewNotifModal(true)}
              className="gold-gradient-bg text-white text-xs font-semibold px-5 py-2.5 rounded-full flex items-center space-x-1 shadow-md"
            >
              <Bell className="w-4 h-4" />
              <span>Broadcast Announcement</span>
            </button>
          </div>
        </div>
      )}

      {/* TAB: Appointments Management Table */}
      {activeTab === 'appointments' && (
        <div className="bg-white rounded-3xl shadow-luxury border border-beige-200 overflow-hidden">
          <div className="p-6 border-b border-beige-200 flex justify-between items-center">
            <h3 className="font-heading font-bold text-xl text-luxury-dark">Customer Appointments</h3>
            <span className="text-xs text-gray-500">{appointments.length} Total Bookings</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-beige-100 text-luxury-dark uppercase font-bold">
                <tr>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Service / Package</th>
                  <th className="p-4">Date & Slot</th>
                  <th className="p-4">Staff</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-beige-100 text-gray-700">
                {appointments.map(app => (
                  <tr key={app._id} className="hover:bg-beige-50">
                    <td className="p-4 font-semibold text-luxury-dark">
                      {app.customerName}
                      <span className="block text-[10px] text-gray-400">{app.customerPhone}</span>
                    </td>
                    <td className="p-4">{app.serviceName || app.packageName}</td>
                    <td className="p-4 font-medium text-gold-700">{app.date} • {app.timeSlot}</td>
                    <td className="p-4">{app.staffName}</td>
                    <td className="p-4 font-bold">₹{app.totalAmount.toLocaleString()}</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        app.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-800' :
                        app.status === 'Completed' ? 'bg-blue-100 text-blue-800' :
                        app.status === 'Cancelled' ? 'bg-red-100 text-red-800' :
                        'bg-amber-100 text-amber-800'
                      }`}>
                        {app.status}
                      </span>
                    </td>
                    <td className="p-4 space-x-1">
                      <button
                        onClick={() => handleUpdateAppointmentStatus(app._id, 'Confirmed')}
                        className="bg-emerald-600 text-white px-2 py-1 rounded text-[10px] hover:bg-emerald-500"
                      >
                        Confirm
                      </button>
                      <button
                        onClick={() => handleUpdateAppointmentStatus(app._id, 'Completed')}
                        className="bg-blue-600 text-white px-2 py-1 rounded text-[10px] hover:bg-blue-500"
                      >
                        Complete
                      </button>
                      <button
                        onClick={() => handleUpdateAppointmentStatus(app._id, 'Cancelled')}
                        className="bg-red-600 text-white px-2 py-1 rounded text-[10px] hover:bg-red-500"
                      >
                        Cancel
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB: Services CRUD */}
      {activeTab === 'services' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="font-heading text-2xl font-bold text-luxury-dark">Salon Service Catalog</h3>
            <button
              onClick={() => setNewServiceModal(true)}
              className="gold-gradient-bg text-white text-xs font-semibold px-5 py-2.5 rounded-full flex items-center space-x-1"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Service</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map(s => (
              <div key={s._id} className="bg-white p-5 rounded-2xl shadow-luxury border border-beige-200 space-y-3 relative">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gold-700">{s.category}</span>
                    <h4 className="font-heading font-bold text-base text-luxury-dark">{s.name}</h4>
                  </div>
                  <button onClick={() => handleDeleteService(s._id)} className="text-red-500 hover:text-red-700">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-gray-500 line-clamp-2">{s.description}</p>
                <div className="pt-2 border-t border-beige-100 flex justify-between font-bold text-xs">
                  <span>{s.duration} mins</span>
                  <span className="text-gold-700">₹{s.price.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal: Add Service */}
      {newServiceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="font-heading text-xl font-bold">Add New Service</h3>
            <form onSubmit={handleCreateService} className="space-y-3 text-xs">
              <input
                type="text"
                required
                placeholder="Service Name"
                value={serviceForm.name}
                onChange={e => setServiceForm({ ...serviceForm, name: e.target.value })}
                className="w-full p-2.5 border rounded-xl"
              />
              <select
                value={serviceForm.category}
                onChange={e => setServiceForm({ ...serviceForm, category: e.target.value })}
                className="w-full p-2.5 border rounded-xl"
              >
                <option value="Hair">Hair</option>
                <option value="Skin Care">Skin Care</option>
                <option value="Makeup">Makeup</option>
                <option value="Nail Care">Nail Care</option>
              </select>
              <textarea
                placeholder="Description"
                value={serviceForm.description}
                onChange={e => setServiceForm({ ...serviceForm, description: e.target.value })}
                className="w-full p-2.5 border rounded-xl"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  placeholder="Duration (mins)"
                  value={serviceForm.duration}
                  onChange={e => setServiceForm({ ...serviceForm, duration: Number(e.target.value) })}
                  className="w-full p-2.5 border rounded-xl"
                />
                <input
                  type="number"
                  placeholder="Price (₹)"
                  value={serviceForm.price}
                  onChange={e => setServiceForm({ ...serviceForm, price: Number(e.target.value) })}
                  className="w-full p-2.5 border rounded-xl"
                />
              </div>
              <div className="flex justify-end space-x-2 pt-2">
                <button type="button" onClick={() => setNewServiceModal(false)} className="px-4 py-2 bg-gray-200 rounded-full">Cancel</button>
                <button type="submit" className="px-5 py-2 gold-gradient-bg text-white font-bold rounded-full">Save Service</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Broadcast Announcement */}
      {newNotifModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="font-heading text-xl font-bold">Broadcast Announcement</h3>
            <form onSubmit={handleSendNotification} className="space-y-3 text-xs">
              <input
                type="text"
                required
                placeholder="Title (e.g. Festival Offer Open!)"
                value={notifForm.title}
                onChange={e => setNotifForm({ ...notifForm, title: e.target.value })}
                className="w-full p-2.5 border rounded-xl"
              />
              <textarea
                required
                placeholder="Message body..."
                value={notifForm.message}
                onChange={e => setNotifForm({ ...notifForm, message: e.target.value })}
                className="w-full p-2.5 border rounded-xl"
                rows={3}
              />
              <div className="flex justify-end space-x-2 pt-2">
                <button type="button" onClick={() => setNewNotifModal(false)} className="px-4 py-2 bg-gray-200 rounded-full">Cancel</button>
                <button type="submit" className="px-5 py-2 gold-gradient-bg text-white font-bold rounded-full">Broadcast Alert</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
