import React from 'react';
import Header from '../Components/Header.jsx';

import Hero from '../Components/Australia/Hero.jsx';
import Itinerary from '../Components/Australia/Itinerary.jsx';
import Gallery from '../Components/Australia/Gallery.jsx';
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