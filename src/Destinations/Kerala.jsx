import React from 'react';
import Header from '../Components/Header.jsx';

import Hero from '../Components/Kerala/Hero.jsx';
import Itinerary from '../Components/Kerala/Itinerary.jsx';
import Gallery from '../Components/Kerala/Gallery.jsx';
import CallbackForm from '../Components/CallbackForm.jsx';

import Footer from '../Components/Footer.jsx';

import CustomeItenary from '../Components/CustomItineraryModal.jsx'


function App() {
  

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
}


export default App;