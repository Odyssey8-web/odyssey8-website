import React, { useState } from 'react';
import CustomItineraryForm from './CustomeItinaryForm.jsx';

const CustomItineraryModal = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="flex justify-center my-5 ">
        <button
          onClick={() => setShowModal(true)}
          className="px-6 py-3 text-base font-medium text-white transition-all duration-300 transform bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl hover:scale-105 hover:shadow-lg hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 sm:text-lg sm:px-8 sm:py-4"
        >
          ✨ Customize Your Itinerary
        </button>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-black bg-opacity-50 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl overflow-hidden bg-transparent rounded-xl">
            <div 
              className="relative overflow-y-auto max-h-[90vh] hide-scrollbar"
              style={{
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
              }}
            >
                {/* Custom styles to hide scrollbar */}
              <style>
                {`.hide-scrollbar::-webkit-scrollbar { display: none; }`}
              </style>
              <button
                onClick={() => setShowModal(false)}
                className="absolute z-50 flex items-center justify-center w-8 h-8 text-gray-600 transition-all duration-300 bg-white shadow-lg rounded-xl top-4 right-4 hover:text-black hover:bg-gray-100 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-gray-400"
                aria-label="Close modal"
              >
                ✖
              </button>
              <CustomItineraryForm />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CustomItineraryModal;