import React, { useState, useEffect } from 'react';
import Header from './Components/Header.jsx'; // Adjust path as needed
import TestimonialSlider from './Components/Testimonial';
import PopularTours from './Components/PopularTours';
import Footer from './Components/Footer';

import AdComponent from './AdComponent.jsx';


import { motion } from 'framer-motion';

const images = [
  'https://images.unsplash.com/photo-1469474968028-56623f02e42e',
  'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d',
  'https://images.unsplash.com/photo-1433086966358-54859d0ed716',
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470'
].map(url => `${url}?auto=format&fit=crop&w=2000&q=80`);

function App() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>

      {/* Header component */}
      <Header />
            
      <div className="relative min-h-screen overflow-hidden">

        <div className="absolute inset-0 z-0">
          <video autoPlay loop muted playsInline className="object-cover w-full h-full">
            <source src="https://res.cloudinary.com/dd6kfzjlh/video/upload/v1749761058/mainTravel_-_Made_with_Clipchamp_dohhuc.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="absolute inset-0 bg-black/50" />
        </div>
        

      
       <main className="container relative flex items-center justify-center min-h-screen px-4 mx-auto">
          <div className="max-w-3xl mx-auto text-center text-white">
            <motion.h1 
              className="mb-6 text-4xl font-bold leading-tight sm:text-6xl"
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
                
                
              Travel Isn’t a Trip.
            <h2 className="mt-2 text-5xl font-bold sm:text-6xl md:text-7xl drop-shadow-md">
              It’s an <span className="text-transparent bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text">Odyssey</span>
            </h2>
            
            </motion.h1>            
            <p className="mb-8 text-lg sm:text-xl opacity-90">
              You Weren’t Born to Stay at One Place.
              You were made for Odysseys — a long & adventurous journey & experience.
            </p>
          </div>
        </main>
      </div>

      {/* <Quiz/> */}

      {/* FIRST ADD */}
      {/* <div className="px-4 my-8">
        <AdComponent />
      </div> */}
      
      

      {/* Testimonials */}
      <TestimonialSlider />

      {/* Popular Tours */}
        <PopularTours />


      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
