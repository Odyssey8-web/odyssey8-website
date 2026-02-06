import React, { useEffect, useRef } from 'react';
import Header from '../Components/Header.jsx';

import Hero from '../Components/Vietnam/Hero.jsx';
import Itinerary from '../Components/Vietnam/Itinerary.jsx';
import Gallery from '../Components/Vietnam/Gallery.jsx'

import CallbackForm from '../Components/CallbackForm.jsx';
import Footer from '../Components/Footer.jsx';
import CustomeItenary from '../Components/CustomItineraryModal.jsx'




const TravelDestinationPage = () => {
  
  return (
    <div className="min-h-screen bg-white">
      <Header />  
      
      <Hero />
      <Itinerary />
      <CustomeItenary />
      <Gallery />
      
      <CallbackForm />
      <Footer/>
    </div>
  );
};

export default TravelDestinationPage;
