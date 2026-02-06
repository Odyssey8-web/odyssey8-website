import {Routes, Route , HashRouter } from 'react-router-dom';
import { createRoot } from 'react-dom/client';
import './index.css';
import ScrollToTop from './ScrollToTop';
import { Toaster } from 'sonner';

import App from './App.jsx';
import About from './Components/About.jsx';
import Gallery from './Components/Gallery.jsx';
import Packages from './Components/Packages.jsx';


import Bali from './Destinations/Bali.jsx'
import Vietnam from './Destinations/Vietnam.jsx';
import Thailand from './Destinations/Thailand.jsx';
import Kashmir from './Destinations/Kahmir.jsx';
import Uttarakhand from './Destinations/Uttrakhand.jsx';
import Dubai from './Destinations/Duabi.jsx';
import Ladhak from './Destinations/Ladhak.jsx';
import Manali from './Destinations/Manali.jsx';
import Nainital from './Destinations/Nainital.jsx';
import Himachal from './Destinations/Himachal.jsx';
import Andaman from './Destinations/Andaman.jsx';
import Australia from './Destinations/Australia.jsx';
import Bhutan from './Destinations/Bhutan.jsx';
import Europe from './Destinations/Europe.jsx';
import France from './Destinations/France.jsx';
import Kerala from './Destinations/Kerala.jsx';
import Malaysia from './Destinations/Malaysia.jsx';
import Maldives from './Destinations/Maldives.jsx';
import Singapore from './Destinations/Singapore.jsx';
import SouthAfrica from './Destinations/SouthAfrica.jsx';
import Spain from './Destinations/Spain.jsx';
import SriLanka from './Destinations/SriLanka.jsx';
import Switzerland from './Destinations/Switzerland.jsx';

import Career from './Components/Career.jsx';
import ReviewPage from './Firebase/ReviewPage.jsx'

createRoot(document.getElementById('root')).render(
  <HashRouter>
    <ScrollToTop />
    <Toaster richColors position="top-right" />
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/about" element={<About />} />
      <Route path="/gallery" element={<Gallery/>} />
      <Route path="/package" element={<Packages />} />
      <Route path="/career" element={<Career />} />
      
      {/* Destination Routes */}

      <Route path="/bali" element={<Bali />} />
      <Route path="/vietnam" element={<Vietnam />} />
      <Route path="/thailand" element={<Thailand />} />
      <Route path="/Kashmir" element={<Kashmir />} />
      <Route path="/uttarakhand" element={<Uttarakhand />} />
      <Route path="/dubai" element={<Dubai />} />
      <Route path="/ladhak" element={<Ladhak />} />
      <Route path="/manali" element={<Manali />} />
      <Route path="/nainital" element={<Nainital />} />
      <Route path="/himachal" element={<Himachal />} />
      <Route path="/andaman" element={<Andaman />} />
      <Route path="/australia" element={<Australia />} />
      <Route path="/bhutan" element={<Bhutan />} />
      <Route path="/europe" element={<Europe />} />
      <Route path="/france" element={<France />} />
      <Route path="/kerala" element={<Kerala />} />
      <Route path="/malaysia" element={<Malaysia />} />
      <Route path="/maldives" element={<Maldives />} />
      <Route path="/singapore" element={<Singapore />} />
      <Route path="/southafrica" element={<SouthAfrica />} />
      <Route path="/spain" element={<Spain />} />
      <Route path="/srilanka" element={<SriLanka />} />
      <Route path="/switzerland" element={<Switzerland />} />
      

      {/* Other Routes */}


      


      <Route path="/review" element={<ReviewPage />} />
    </Routes>
  </HashRouter>
);