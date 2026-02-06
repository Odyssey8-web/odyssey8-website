import React, { useState, useEffect } from "react";
import ReviewModal from "./ReviewModal";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "./firebase.js";
import { motion } from "framer-motion";
import { Toaster } from "sonner";

// Image Modal Component for enlarged view
const ImageModal = ({ imageUrl, onClose }) => {
  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="relative max-w-4xl max-h-screen p-4">
        <button
          onClick={onClose}
          className="absolute z-10 p-2 text-white transition-colors rounded-full top-2 right-2 bg-black/50 hover:bg-black/70"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <img
          src={imageUrl}
          alt="Enlarged view"
          className="object-contain h-screen rounded-lg shadow-2xl width-screen"
          onClick={(e) => e.stopPropagation()}
        />
      </div>
    </div>
  );
};

// Component to handle image display
const ImageGallery = ({ imageUrls }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  
  // Handle both single string and array of strings
  const images = Array.isArray(imageUrls) ? imageUrls : [imageUrls];
  
  if (!imageUrls || images.length === 0) return null;

  const openImageModal = (imageUrl) => {
    setSelectedImage(imageUrl);
  };

  const closeImageModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className="mt-4">
      <div className={`grid gap-3 ${
        images.length === 1 ? 'grid-cols-1 max-w-sm' :
        images.length === 2 ? 'grid-cols-2' :
        images.length === 3 ? 'grid-cols-3' :
        images.length === 4 ? 'grid-cols-2 sm:grid-cols-4' :
        'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'
      }`}>
        {images.map((imageUrl, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="relative overflow-hidden transition-all duration-300 rounded-lg shadow-sm cursor-pointer group hover:shadow-lg"
            onClick={() => openImageModal(imageUrl)}
          >
            {/* Uniform size container */}
            <div className="w-full aspect-square">
              <img
                src={imageUrl}
                alt={`Review upload ${index + 1}`}
                className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-110"
              />
              
              {/* Hover overlay */}
              <div className="absolute inset-0 flex items-center justify-center transition-colors duration-300 bg-black/0 group-hover:bg-black/20">
                <div className="transition-opacity duration-300 opacity-0 group-hover:opacity-100">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      <p className="flex items-center gap-1 mt-3 text-xs text-gray-500">
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
        Click any image to view in full size
      </p>

      {/* Image Modal */}
      {selectedImage && (
        <ImageModal 
          imageUrl={selectedImage} 
          onClose={closeImageModal}
        />
      )}
    </div>
  );
};

const ReviewPage = () => {
  const [showModal, setShowModal] = useState(false);
  const [reviews, setReviews] = useState([]);

  const fetchReviews = async () => {
    try {
      const q = query(collection(db, "reviews"), orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);
      const reviewsData = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setReviews(reviewsData);
    } catch (error) {
      console.error("Error fetching reviews:", error);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleModalClose = () => {
    setShowModal(false);
    // Refresh reviews after modal closes
    fetchReviews();
  };

  return (
    <div className="min-h-screen bg-[#fefefe] text-gray-800 pb-10">
      <Toaster position="top-right" richColors />
      <div className="max-w-4xl px-4 mx-auto sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-8">
          <h2 className="text-3xl font-bold tracking-tight">🌟 User Reviews</h2>
          <button
            onClick={() => setShowModal(true)}
            className="relative px-5 py-2 overflow-hidden font-medium text-white transition-all duration-300 rounded-lg bg-gradient-to-r from-blue-500 to-blue-700 hover:scale-105"
          >
            <span className="relative z-10">Review Us</span>
          </button>
        </div>

        {reviews.map((review, idx) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="p-6 mb-6 transition-all duration-300 bg-white border border-gray-200 rounded-lg shadow-md hover:shadow-lg"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xl font-semibold text-gray-900">{review.name}</p>
                <p className="text-sm text-gray-500">{review.role}</p>
                <div className="my-2 text-lg text-yellow-400">
                  {"★".repeat(review.stars)}{"☆".repeat(5 - review.stars)}
                </div>
              </div>
              {review.createdAt && (
                <p className="text-xs text-gray-400">
                  {new Date(review.createdAt.seconds * 1000).toLocaleDateString()}
                </p>
              )}
            </div>
            
            <p className="mt-3 leading-relaxed text-gray-700">{review.text}</p>
            
            {/* Updated image display - now checks for imageUrls (plural) */}
            <ImageGallery imageUrls={review.imageUrls} />
          </motion.div>
        ))}

        {reviews.length === 0 && (
          <div className="py-12 text-center">
            <div className="mb-4 text-6xl">📝</div>
            <p className="mb-2 text-xl text-gray-500">No reviews yet</p>
            <p className="text-gray-400">Be the first one to share your thoughts!</p>
          </div>
        )}
      </div>

      {showModal && <ReviewModal onClose={handleModalClose} />}
    </div>
  );
};

export default ReviewPage;