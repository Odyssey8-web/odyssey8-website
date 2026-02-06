import React, { useState } from 'react';
import { db } from '../Firebase/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';


const CustomItineraryForm = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    countryCode: '+91',
    mobile: '',
    to: '',
    when: '',
    days: '',
    tripType: 'honeymoon',
    passengers: '',
  });

  const [notification, setNotification] = useState({ show: false, message: '', type: '' });

  const tripTypes = ['honeymoon', 'solo', 'group', 'family', 'other'];
  const countryCodes = ['+91', '+1', '+44', '+61', '+971'];

  const showNotification = (message, type) => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: '' });
    }, 3000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const phoneRegex = /^\d{10,15}$/;
    if (!phoneRegex.test(form.mobile)) {
      showNotification('❌ Please enter a valid mobile number.', 'error');
      return;
    }

    try {
      await addDoc(collection(db, 'customItineraries'), {
        ...form,
        mobile: `${form.countryCode}${form.mobile}`,
        createdAt: serverTimestamp(),
      });
      showNotification('✅ Itinerary submitted successfully!', 'success');
      setForm({
        name: '',
        email: '',
        countryCode: '+91',
        mobile: '',
        to: '',
        when: '',
        days: '',
        tripType: 'honeymoon',
        passengers: '',
      });
    } catch (err) {
      console.error(err);
      showNotification('❌ Submission failed. Try again.', 'error');
    }
  };

  return (
    <div className="min-h-screen px-4 py-8 bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 rounded-xl">
      <div className="max-w-md mx-auto sm:max-w-lg md:max-w-xl lg:max-w-2xl">
        <div className="mb-8 text-center">
          <div className="inline-flex items-center justify-center mb-4 rounded-full shadow-lg w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-600 sm:w-16 sm:h-16">
            <span className="text-2xl">🧳</span>
          </div>
          <h1 className="mb-2 text-3xl font-bold text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text sm:text-4xl">
            Customize Your Perfect Trip
          </h1>
          <p className="text-base text-gray-600 sm:text-lg">
            Tell us about your dream destination and we'll create the perfect itinerary for you
          </p>
        </div>

        <form onSubmit={handleSubmit} className="relative p-6 border shadow-2xl bg-white/70 backdrop-blur-xl rounded-3xl border-white/20 sm:p-8 md:p-10">
          {/* Blur Effects */}
          <div className="absolute top-0 left-0 w-24 h-24 -translate-x-12 -translate-y-12 rounded-full bg-gradient-to-br from-blue-400/20 to-purple-400/20 blur-xl sm:w-32 sm:h-32 sm:-translate-x-16 sm:-translate-y-16"></div>
          <div className="absolute bottom-0 right-0 rounded-full w-28 h-28 translate-x-14 translate-y-14 bg-gradient-to-br from-pink-400/20 to-orange-400/20 blur-xl sm:w-40 sm:h-40 sm:translate-x-20 sm:translate-y-20"></div>

          <div className="relative z-10 grid grid-cols-1 gap-4 sm:gap-5 md:gap-6 md:grid-cols-2">
            <div className="mb-4 md:col-span-2 sm:mb-5">
              <h3 className="flex items-center mb-3 text-lg font-semibold text-gray-800 sm:text-xl sm:mb-4">
                <span className="w-2 h-2 mr-2 bg-blue-500 rounded-full sm:mr-3"></span>
                Personal Information
              </h3>
            </div>

            {/* Name */}
            <input
              name="name"
              type="text"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 text-gray-700 placeholder-gray-500 transition-all border bg-white/50 border-gray-200/50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 backdrop-blur-sm group-hover:bg-white/70"
            />

            {/* Email */}
            <input
              name="email"
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 text-gray-700 placeholder-gray-500 transition-all border bg-white/50 border-gray-200/50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 backdrop-blur-sm group-hover:bg-white/70"
            />

            {/* Mobile with country code and flag */}
            <div className="relative text-black group md:col-span-2">
              <PhoneInput
                country={'in'}
                value={form.mobile}
                onChange={(value, data) => {
                  setForm((prev) => ({
                    ...prev,
                    mobile: value,
                    countryCode: `+${data.dialCode}`
                  }));
                }}
                inputProps={{
                  name: 'mobile',
                  required: true,
                }}
                inputStyle={{
                  width: '100%',
                  border: 'none',
                  borderRadius: '0.75rem',
                  padding: '0.875rem 1rem 0.875rem 3.5rem', // room for flag
                  backgroundColor: 'rgba(255, 255, 255, 0.6)',
                  fontSize: '1rem',
                  boxShadow: '0 0 0 1px rgba(0, 0, 0, 0.1) inset',
                  outline: 'none',
                  color: '#000',
                }}
                buttonStyle={{
                  border: 'none',
                  backgroundColor: 'transparent',
                  borderRadius: '0.75rem 0 0 0.75rem',
                  paddingLeft: '1rem',
                }}
                containerStyle={{
                  width: '100%',
                  borderRadius: '0.75rem',
                  backgroundColor: 'rgba(255, 255, 255, 0.6)',
                }}
                dropdownStyle={{
                  borderRadius: '0.75rem',
                  boxShadow: '0px 4px 10px rgba(0,0,0,0.1)',
                }}
              />
            </div>



            {/* Date of Travelling */}
            <div className="relative group md:col-span-2">
              <label className="block mb-1 text-sm font-medium text-gray-700">Enter Date of Travelling</label>
              <input
                name="when"
                type="date"
                value={form.when}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 text-gray-700 transition-all border bg-white/50 border-gray-200/50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 backdrop-blur-sm"
              />
            </div>

            <div className="mt-6 mb-4 md:col-span-2 sm:mb-5 sm:mt-7">
              <h3 className="flex items-center mb-3 text-lg font-semibold text-gray-800 sm:text-xl sm:mb-4">
                <span className="w-2 h-2 mr-2 bg-purple-500 rounded-full sm:mr-3"></span>
                Trip Details
              </h3>
            </div>

            {/* To */}
            <input
              name="to"
              type="text"
              placeholder="Dream Destination"
              value={form.to}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 text-gray-700 placeholder-gray-500 transition-all border bg-white/50 border-gray-200/50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 backdrop-blur-sm"
            />

            {/* Days */}
            <input
              name="days"
              type="number"
              min="1"
              placeholder="Number of Days"
              value={form.days}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 text-gray-700 placeholder-gray-500 transition-all border bg-white/50 border-gray-200/50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 backdrop-blur-sm"
            />

            {/* Trip Type */}
            <select
              name="tripType"
              value={form.tripType}
              onChange={handleChange}
              className="w-full px-4 py-3 text-gray-700 capitalize transition-all border bg-white/50 border-gray-200/50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-500/50 backdrop-blur-sm"
            >
              {tripTypes.map((type) => (
                <option key={type} value={type}>
                  {type.charAt(0).toUpperCase() + type.slice(1)} Trip
                </option>
              ))}
            </select>

            {/* Passengers */}
            <input
              name="passengers"
              type="number"
              min="1"
              placeholder="Number of Passengers"
              value={form.passengers}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 text-gray-700 placeholder-gray-500 transition-all border bg-white/50 border-gray-200/50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-500/50 backdrop-blur-sm"
            />
          </div>

          <div className="mt-8 text-center sm:mt-10">
            <button
              type="submit"
              className="relative px-8 py-3 font-semibold text-white transition-all bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl hover:-translate-y-1 hover:shadow-2xl"
            >
              <span className="relative flex items-center justify-center">
                <span className="mr-2">🚀</span>
                Create My Perfect Itinerary
              </span>
            </button>
          </div>
        </form>
      </div>

      {/* Notification */}
      {notification.show && (
        <div className={`fixed top-6 left-1/2 transform -translate-x-1/2 z-50 px-4 py-3 rounded-2xl backdrop-blur-xl border shadow-2xl ${
          notification.type === 'success' 
            ? 'bg-green-100/90 border-green-200 text-green-800' 
            : 'bg-red-100/90 border-red-200 text-red-800'
        }`}>
          <div className="flex items-center">
            <span className="text-sm font-medium">{notification.message}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomItineraryForm;
