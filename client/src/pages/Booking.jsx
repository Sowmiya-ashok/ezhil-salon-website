import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, Clock, User, CheckCircle, ChevronRight, Sparkles, Scissors, Phone, Mail, AlertCircle, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';

export default function Booking() {
  const { selectedServiceForBooking, selectedPackageForBooking, clearBookingSelection } = useApp();
  const { user } = useAuth();

  const [step, setStep] = useState(1);
  const [services, setServices] = useState([]);
  const [packages, setPackages] = useState([]);
  const [staffList, setStaffList] = useState([]);

  // Form State
  const [chosenType, setChosenType] = useState('service'); // 'service' or 'package'
  const [chosenService, setChosenService] = useState(selectedServiceForBooking || null);
  const [chosenPackage, setChosenPackage] = useState(selectedPackageForBooking || null);
  const [chosenStaff, setChosenStaff] = useState('any');
  const [chosenDate, setChosenDate] = useState(new Date().toISOString().split('T')[0]);
  const [chosenTimeSlot, setChosenTimeSlot] = useState('');
  const [availableSlots, setAvailableSlots] = useState([]);
  const [slotsLoading, setSlotsLoading] = useState(false);

  const [customerInfo, setCustomerInfo] = useState({
    name: user ? user.name : '',
    email: user ? user.email : '',
    phone: user ? user.phone || '' : '',
    notes: ''
  });

  const [bookingSuccess, setBookingSuccess] = useState(null);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch('/api/services').then(r => r.json()).then(data => Array.isArray(data) && setServices(data));
    fetch('/api/packages').then(r => r.json()).then(data => Array.isArray(data) && setPackages(data));
    fetch('/api/staff').then(r => r.json()).then(data => Array.isArray(data) && setStaffList(data));

    if (selectedPackageForBooking) {
      setChosenType('package');
      setChosenPackage(selectedPackageForBooking);
    } else if (selectedServiceForBooking) {
      setChosenType('service');
      setChosenService(selectedServiceForBooking);
    }
  }, [selectedServiceForBooking, selectedPackageForBooking]);

  // Fetch available slots whenever date or staff changes
  useEffect(() => {
    if (chosenDate) {
      setSlotsLoading(true);
      fetch(`/api/appointments/available-slots?date=${chosenDate}&staffId=${chosenStaff}`)
        .then(res => res.json())
        .then(data => {
          if (data.availableSlots) {
            setAvailableSlots(data.availableSlots);
          }
        })
        .catch(console.error)
        .finally(() => setSlotsLoading(false));
    }
  }, [chosenDate, chosenStaff]);

  const calculateTotal = () => {
    if (chosenType === 'package' && chosenPackage) return chosenPackage.packagePrice;
    if (chosenType === 'service' && chosenService) return chosenService.price;
    return 0;
  };

  const handleCreateAppointment = async (e) => {
    e.preventDefault();
    if (!chosenTimeSlot) {
      setError('Please select an available time slot.');
      return;
    }
    setError('');
    setSubmitting(true);

    try {
      const payload = {
        customerName: customerInfo.name,
        customerEmail: customerInfo.email,
        customerPhone: customerInfo.phone,
        serviceId: chosenType === 'service' ? chosenService?._id : null,
        packageId: chosenType === 'package' ? chosenPackage?._id : null,
        staffId: chosenStaff === 'any' ? null : chosenStaff,
        date: chosenDate,
        timeSlot: chosenTimeSlot,
        notes: customerInfo.notes,
        totalAmount: calculateTotal(),
        userId: user ? user.id || user._id : null
      };

      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Booking failed');

      setBookingSuccess(data);
      clearBookingSelection();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (bookingSuccess) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="w-20 h-20 gold-gradient-bg text-white rounded-full flex items-center justify-center mx-auto shadow-2xl animate-bounce">
          <CheckCircle className="w-10 h-10" />
        </div>
        <span className="text-gold-700 text-xs font-bold uppercase tracking-widest bg-gold-100 px-3 py-1 rounded-full">
          Booking Confirmed
        </span>
        <h1 className="font-heading text-3xl font-bold text-luxury-dark">Thank You, {bookingSuccess.customerName}!</h1>
        <p className="text-gray-600 text-sm leading-relaxed">
          Your appointment at <strong>Ezhil Women's Salon & Academy</strong> has been successfully registered. We have sent a confirmation email to <strong>{bookingSuccess.customerEmail}</strong>.
        </p>

        <div className="bg-white p-6 rounded-2xl shadow-luxury border border-beige-200 text-left space-y-3 text-sm">
          <div className="flex justify-between border-b border-beige-100 pb-2">
            <span className="text-gray-500">Service / Package:</span>
            <span className="font-semibold text-luxury-dark">{bookingSuccess.serviceName || bookingSuccess.packageName}</span>
          </div>
          <div className="flex justify-between border-b border-beige-100 pb-2">
            <span className="text-gray-500">Date & Time:</span>
            <span className="font-semibold text-gold-700">{bookingSuccess.date} at {bookingSuccess.timeSlot}</span>
          </div>
          <div className="flex justify-between border-b border-beige-100 pb-2">
            <span className="text-gray-500">Specialist:</span>
            <span className="font-semibold text-luxury-dark">{bookingSuccess.staffName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Total Amount:</span>
            <span className="font-bold text-luxury-dark">₹{bookingSuccess.totalAmount.toLocaleString()}</span>
          </div>
        </div>

        <div className="pt-4 flex justify-center space-x-4">
          <button
            onClick={() => { setBookingSuccess(null); setStep(1); }}
            className="gold-gradient-bg text-white text-xs font-semibold px-6 py-3 rounded-full"
          >
            Book Another Appointment
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <span className="text-gold-700 text-xs font-bold uppercase tracking-widest bg-gold-100 px-3 py-1 rounded-full">
          Smart Online Scheduling
        </span>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-luxury-dark">
          Book Your Salon Appointment
        </h1>
        <p className="text-gray-600 text-sm">Select your desired service, date, and preferred time slot.</p>
      </div>

      {/* Progress Bar */}
      <div className="flex items-center justify-between max-w-xl mx-auto px-4 py-3 bg-white rounded-2xl shadow-sm border border-beige-200 text-xs font-semibold">
        <div className={`flex items-center space-x-1 ${step >= 1 ? 'text-gold-700' : 'text-gray-400'}`}>
          <span className="w-6 h-6 rounded-full bg-gold-100 flex items-center justify-center text-xs">1</span>
          <span>Treatment</span>
        </div>
        <ChevronRight className="w-4 h-4 text-gray-300" />
        <div className={`flex items-center space-x-1 ${step >= 2 ? 'text-gold-700' : 'text-gray-400'}`}>
          <span className="w-6 h-6 rounded-full bg-gold-100 flex items-center justify-center text-xs">2</span>
          <span>Date & Slot</span>
        </div>
        <ChevronRight className="w-4 h-4 text-gray-300" />
        <div className={`flex items-center space-x-1 ${step >= 3 ? 'text-gold-700' : 'text-gray-400'}`}>
          <span className="w-6 h-6 rounded-full bg-gold-100 flex items-center justify-center text-xs">3</span>
          <span>Details</span>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 border border-red-200 text-xs p-4 rounded-xl flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* STEP 1: Select Service or Package */}
      {step === 1 && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-luxury border border-beige-200 space-y-6">
          <div className="flex justify-center space-x-4 border-b border-beige-200 pb-4">
            <button
              type="button"
              onClick={() => setChosenType('service')}
              className={`px-6 py-2 rounded-full text-xs font-bold transition-all ${
                chosenType === 'service' ? 'gold-gradient-bg text-white shadow-md' : 'bg-beige-100 text-gray-700'
              }`}
            >
              Single Services
            </button>
            <button
              type="button"
              onClick={() => setChosenType('package')}
              className={`px-6 py-2 rounded-full text-xs font-bold transition-all ${
                chosenType === 'package' ? 'gold-gradient-bg text-white shadow-md' : 'bg-beige-100 text-gray-700'
              }`}
            >
              Bridal & Spa Packages
            </button>
          </div>

          {chosenType === 'service' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-96 overflow-y-auto pr-2">
              {services.map(s => (
                <div
                  key={s._id}
                  onClick={() => setChosenService(s)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    chosenService?._id === s._id
                      ? 'border-gold-500 bg-gold-50/60 ring-2 ring-gold-500/20'
                      : 'border-beige-200 hover:border-gold-300 bg-white'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <h4 className="font-heading font-bold text-sm text-luxury-dark">{s.name}</h4>
                    <span className="font-heading font-bold text-gold-700 text-sm">₹{s.price.toLocaleString()}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{s.duration} mins • {s.category}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-96 overflow-y-auto pr-2">
              {packages.map(p => (
                <div
                  key={p._id}
                  onClick={() => setChosenPackage(p)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    chosenPackage?._id === p._id
                      ? 'border-gold-500 bg-gold-50/60 ring-2 ring-gold-500/20'
                      : 'border-beige-200 hover:border-gold-300 bg-white'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <h4 className="font-heading font-bold text-sm text-luxury-dark">{p.name}</h4>
                    <span className="font-heading font-bold text-gold-700 text-sm">₹{p.packagePrice.toLocaleString()}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{p.includedServices.length} Included Treatments</p>
                </div>
              ))}
            </div>
          )}

          <div className="flex justify-end pt-4">
            <button
              type="button"
              disabled={chosenType === 'service' ? !chosenService : !chosenPackage}
              onClick={() => setStep(2)}
              className="gold-gradient-bg text-white font-semibold text-xs px-8 py-3 rounded-full disabled:opacity-50 shadow-luxury"
            >
              Continue to Date & Time
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: Select Date, Specialist & Time Slot */}
      {step === 2 && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-luxury border border-beige-200 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">Select Date</label>
              <input
                type="date"
                min={new Date().toISOString().split('T')[0]}
                value={chosenDate}
                onChange={(e) => setChosenDate(e.target.value)}
                className="w-full bg-beige-50 border border-beige-200 rounded-xl p-3 text-sm font-medium focus:outline-none focus:border-gold-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">Specialist Preference</label>
              <select
                value={chosenStaff}
                onChange={(e) => setChosenStaff(e.target.value)}
                className="w-full bg-beige-50 border border-beige-200 rounded-xl p-3 text-sm font-medium focus:outline-none focus:border-gold-500"
              >
                <option value="any">Any Available Specialist</option>
                {staffList.map(st => (
                  <option key={st._id} value={st._id}>{st.name} ({st.role})</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-2">Available Time Slots (10:00 AM – 9:00 PM)</label>
            {slotsLoading ? (
              <p className="text-xs text-gray-500 py-4 text-center">Checking slot availability...</p>
            ) : (
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
                {availableSlots.map(slot => (
                  <button
                    key={slot.time}
                    type="button"
                    disabled={!slot.available}
                    onClick={() => setChosenTimeSlot(slot.time)}
                    className={`py-2.5 px-2 rounded-xl text-xs font-semibold border transition-all ${
                      !slot.available
                        ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed line-through'
                        : chosenTimeSlot === slot.time
                        ? 'gold-gradient-bg text-white border-gold-500 shadow-md scale-105'
                        : 'bg-beige-50 text-luxury-dark border-beige-200 hover:border-gold-400'
                    }`}
                  >
                    {slot.time}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-between pt-4">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="px-6 py-3 rounded-full text-xs font-semibold bg-beige-100 text-luxury-dark"
            >
              Back
            </button>
            <button
              type="button"
              disabled={!chosenTimeSlot}
              onClick={() => setStep(3)}
              className="gold-gradient-bg text-white font-semibold text-xs px-8 py-3 rounded-full disabled:opacity-50 shadow-luxury"
            >
              Continue to Details
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Customer Details & Confirmation */}
      {step === 3 && (
        <form onSubmit={handleCreateAppointment} className="bg-white p-6 sm:p-8 rounded-3xl shadow-luxury border border-beige-200 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Your Full Name</label>
              <input
                type="text"
                required
                placeholder="Priya S."
                value={customerInfo.name}
                onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                className="w-full bg-beige-50 border border-beige-200 rounded-xl p-3 text-sm focus:outline-none focus:border-gold-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Phone Number</label>
              <input
                type="tel"
                required
                placeholder="+91 93458 61852"
                value={customerInfo.phone}
                onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                className="w-full bg-beige-50 border border-beige-200 rounded-xl p-3 text-sm focus:outline-none focus:border-gold-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address</label>
            <input
              type="email"
              required
              placeholder="customer@example.com"
              value={customerInfo.email}
              onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
              className="w-full bg-beige-50 border border-beige-200 rounded-xl p-3 text-sm focus:outline-none focus:border-gold-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Special Notes / Skin Allergies</label>
            <textarea
              rows={2}
              placeholder="Any specific hairstyle reference or skin sensitivity details..."
              value={customerInfo.notes}
              onChange={(e) => setCustomerInfo({ ...customerInfo, notes: e.target.value })}
              className="w-full bg-beige-50 border border-beige-200 rounded-xl p-3 text-sm focus:outline-none focus:border-gold-500"
            ></textarea>
          </div>

          <div className="bg-beige-50 p-4 rounded-2xl border border-beige-200 space-y-2 text-xs">
            <span className="font-bold text-luxury-dark block">Booking Summary:</span>
            <div className="flex justify-between">
              <span>Selected Treatment:</span>
              <span className="font-semibold">{chosenType === 'service' ? chosenService?.name : chosenPackage?.name}</span>
            </div>
            <div className="flex justify-between">
              <span>Date & Slot:</span>
              <span className="font-semibold text-gold-700">{chosenDate} at {chosenTimeSlot}</span>
            </div>
            <div className="flex justify-between border-t border-beige-200 pt-2 font-bold text-sm text-luxury-dark">
              <span>Total Payable:</span>
              <span>₹{calculateTotal().toLocaleString()}</span>
            </div>
          </div>

          <div className="flex justify-between pt-2">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="px-6 py-3 rounded-full text-xs font-semibold bg-beige-100 text-luxury-dark"
            >
              Back
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="gold-gradient-bg text-white font-semibold text-xs px-8 py-3.5 rounded-full disabled:opacity-50 shadow-luxury"
            >
              {submitting ? 'Confirming Appointment...' : 'Confirm & Book Appointment'}
            </button>
          </div>
        </form>
      )}

    </div>
  );
}
