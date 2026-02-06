import React, { useState } from 'react';
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import galleryImages from './galleryImages';

const Gallery = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const previewImages = galleryImages.slice(0, 5);

  const navigateImages = (direction) => {
    if (direction === 'next') {
      setCurrentIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
    } else {
      setCurrentIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
    }
    setSelectedImage(galleryImages[currentIndex]);
  };

  const ImageModal = () => (
    <AnimatePresence>
      {showModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black"
            onClick={() => {
              setShowModal(false);
              setSelectedImage(null);
            }}
          />
          
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            className="relative z-10 w-full max-w-6xl mx-4"
          >
            {selectedImage ? (
              <div className="relative">
                <motion.img
                  key={selectedImage.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  className="object-contain w-full max-h-[80vh] rounded-xl shadow-2xl"
                />
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute p-2 text-white transition-all duration-200 bg-black rounded-full -top-4 -right-4 hover:scale-110" // Changed to solid black
                >
                  <X className="w-6 h-6" />
                </button>
                <div className="absolute flex justify-between w-full -translate-y-1/2 top-1/2">
                  <button
                    onClick={() => navigateImages('prev')}
                    className="p-3 ml-4 text-white transition-all duration-200 rounded-full bg-black/80 hover:bg-black hover:scale-110"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={() => navigateImages('next')}
                    className="p-3 mr-4 text-white transition-all duration-200 rounded-full bg-black/80 hover:bg-black hover:scale-110"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-6 bg-white shadow-2xl rounded-xl"
              >
                <div className="flex items-center justify-between pb-4 border-b">
                  <h2 className="text-2xl font-bold">Photo Gallery</h2>
                  <button
                    onClick={() => setShowModal(false)}
                    className="p-2 transition-all duration-200 bg-black rounded-full hover:scale-110" // Changed to solid black
                  >
                    <X className="w-6 h-6 text-white" />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-4 py-6 overflow-y-auto max-h-[70vh] sm:grid-cols-3 lg:grid-cols-4">
                  {galleryImages.map((image) => (
                    <motion.div
                      key={image.id}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      className="relative overflow-hidden rounded-lg cursor-pointer aspect-square"
                      onClick={() => {
                        setSelectedImage(image);
                        setCurrentIndex(galleryImages.findIndex(img => img.id === image.id));
                      }}
                    >
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="object-cover w-full h-full"
                      />
                      <div className="absolute inset-0 flex items-center justify-center transition-opacity duration-200 opacity-0 bg-black/20 hover:opacity-100">
                        <ZoomIn className="w-8 h-8 p-1.5 text-white bg-black/80 rounded-full" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
   
<section className="relative py-24 overflow-hidden bg-black">
  {/* Cinematic Background */}
  <div className="absolute inset-0 z-0">
    <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900/80 to-gray-800/90" />
    <motion.div 
      animate={{
        x: [0, 20, 0, -20, 0],
        y: [0, 15, 30, 15, 0],
        rotate: [0, 5, 0, -5, 0]
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: "linear"
      }}
      className="absolute w-40 h-40 bg-purple-600/10 blur-2xl rounded-full top-[30%] left-[10%]"
    />
    <motion.div 
      animate={{
        x: [0, -30, 0, 30, 0],
        y: [0, 20, 40, 20, 0]
      }}
      transition={{
        duration: 25,
        repeat: Infinity,
        ease: "linear"
      }}
      className="absolute w-52 h-52 bg-blue-500/10 blur-2xl rounded-full top-[70%] right-[15%]"
    />
    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.05)_0%,_transparent_70%)]" />
  </div>

  <div className="relative z-10 px-6 mx-auto max-w-7xl">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="mb-16 text-center"
    >
      <h2 className="mb-4 text-5xl font-bold text-white md:text-6xl drop-shadow-xl">
        <span className="text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text">
          South Africa Gallery
        </span>
      </h2>
      <p className="max-w-2xl mx-auto text-lg text-gray-300">
        A cinematic glimpse into paradise — where every picture tells a story.
      </p>
    </motion.div>

    {/* Gallery grid */}
    <div className="grid grid-cols-1 gap-8 mb-16 sm:grid-cols-2 lg:grid-cols-4">
      {previewImages.map((image, index) => (
        <motion.div
          key={image.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.15 }}
          viewport={{ once: true, margin: "-100px" }}
          className={`relative group cursor-pointer overflow-hidden rounded-xl shadow-2xl transform-gpu bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm ${
            index === 0 ? 'lg:col-span-2 lg:row-span-2' : 'aspect-square'
          }`}
          onClick={() => {
            setShowModal(true);
            setSelectedImage(image);
            setCurrentIndex(galleryImages.findIndex(img => img.id === image.id));
          }}
        >
          <div className="relative w-full h-full overflow-hidden">
            <img
              src={image.src}
              alt={image.alt}
              className="object-cover w-full h-full transition-transform duration-[1.2s] group-hover:scale-[1.15]"
            />
            <div className="absolute inset-0 flex items-end justify-start p-6 transition-all duration-500 opacity-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:opacity-100">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h3 className="text-xl font-semibold text-white drop-shadow-lg">
                  {image.alt.split('|')[0]}
                </h3>
              </motion.div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>

    {/* Explore button */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="text-center"
    >
      <button
        onClick={() => setShowModal(true)}
        className="inline-flex items-center gap-3 px-10 py-4 text-lg font-medium text-white transition-all duration-300 rounded-full shadow-xl bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 hover:shadow-2xl hover:scale-105"
      >
        Explore Full Gallery
        <ZoomIn className="w-5 h-5" />
      </button>
    </motion.div>
  </div>

  {/* Keep your ImageModal component here */}
  <ImageModal />
</section>



    
    
  );
};

export default Gallery;