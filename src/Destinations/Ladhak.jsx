import React, { useEffect, useState } from 'react';
import Header from '../Components/Header.jsx';

import Hero from '../Components/Ladhak/Hero.jsx';
import Itinerary from '../Components/Ladhak/Itinerary.jsx';
import Gallery from '../Components/Ladhak/Gallery.jsx';
import CallbackForm from '../Components/CallbackForm.jsx';



import Footer from '../Components/Footer.jsx';
import { Helmet } from "react-helmet";
import CustomeItenary from '../Components/CustomItineraryModal.jsx'

function App() {
  

  return (
    <div className="relative overflow-hidden text-white bg-black" data-scroll-container>
      
       <Helmet>
        <title>Explore Bali</title>
      </Helmet>

      <Header/>
      <Hero />
      <Itinerary />
      <CustomeItenary />
      <Gallery />
      <CallbackForm />
      <Footer />

     
    </div>
  );
}


export default App;