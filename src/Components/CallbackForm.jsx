import React, { useState } from 'react';
import { Phone, X } from 'lucide-react';
import { db } from '../Firebase/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const CallbackForm = () => {
  const [isMinimized, setIsMinimized] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    const filtered = name === 'phone' ? value.replace(/\D/g, '') : value;
    setFormData((prev) => ({ ...prev, [name]: filtered }));
  };

  const handleSubmit = async () => {
    const { name, email, phone, date, message } = formData;
    const phoneRegex = /^\d{10,15}$/;

    if (!phoneRegex.test(phone)) {
      toast.error('❌ Please enter a valid phone number (10-15 digits).');
      return;
    }

    const data = {
      name,
      email,
      phone,
      message,
      createdAt: serverTimestamp()
    };

    try {
      await addDoc(collection(db, 'callbacks'), data);
      toast.success('Request submitted! We’ll contact you soon.');
      setFormData({ name: '', email: '', phone: '',  message: '' });
      setIsMinimized(true);
    } catch (error) {
      console.error('❌ Firestore error:', error);
      toast.error('❌ Submission failed. Please try again.');
    }
  };

  return (
    <>
      <div
        className={`fixed right-7 bottom-24 z-[0] transition-all duration-300 ${
          isMinimized ? 'transform translate-y-0' : ''
        }`}
      >
        <div
          className={`bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden transition-all duration-300 ${
            isMinimized ? 'w-16 h-16' : 'w-80'
          }`}
        >
          {isMinimized ? (
            <button
              onClick={() => setIsMinimized(false)}
              className="flex items-center justify-center w-full h-full text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              <Phone className="w-6 h-6" />
            </button>
          ) : (
            <>
              <div className="p-4 text-white bg-gradient-to-r from-blue-600 to-purple-600">
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-2 font-semibold">
                    <Phone className="w-4 h-4" />
                    Request Callback
                  </h3>
                  <button
                    onClick={() => setIsMinimized(true)}
                    className="p-1 transition-colors rounded hover:bg-white/20"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-4 space-y-3 text-black">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  required
                  onChange={handleChange}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  required
                  onChange={handleChange}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  required
                  onChange={handleChange}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <textarea
                  name="message"
                  placeholder="Message (optional)"
                  rows="2"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  onClick={handleSubmit}
                  className="w-full py-2 text-sm font-medium text-white transition-all duration-200 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  Request Callback
                </button>
              </div>
            </>
          )}
        </div>
      </div>
      <ToastContainer position="top-center" autoClose={3000} />
    </>
  );
};

export default CallbackForm;
