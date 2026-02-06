import React, { useState, useEffect } from 'react';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin, ArrowUp , Linkedin } from 'lucide-react';
import { Toaster, toast } from 'react-hot-toast';
import {Link} from 'react-router-dom';


function Footer() {
  const [email, setEmail] = useState('');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
     if (email) {
    toast.success('Thank you for subscribing!');
    setEmail('');
  } else {
    toast.error('Please enter a valid email!');
  }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
     <Toaster position="top-right" reverseOrder={false} />
      <footer className="relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
          {/* Floating Orbs */}
          <div className="absolute w-32 h-32 rounded-full top-10 left-10 bg-gradient-to-r from-pink-500 to-violet-500 opacity-20 animate-pulse"></div>
          <div className="absolute w-24 h-24 rounded-full top-1/2 right-20 bg-gradient-to-r from-cyan-400 to-blue-500 opacity-30 animate-bounce"></div>
          <div className="absolute w-20 h-20 rounded-full opacity-25 bottom-20 left-1/3 bg-gradient-to-r from-emerald-400 to-teal-500 animate-pulse"></div>
          
          {/* Interactive Mouse Follower */}
          <div 
            className="absolute transition-all duration-1000 ease-out rounded-full pointer-events-none w-96 h-96 bg-gradient-radial from-violet-600/10 to-transparent"
            style={{
              left: mousePosition.x - 192,
              top: mousePosition.y - 192,
            }}
          ></div>
        </div>

        {/* Animated Particles */}
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full opacity-20 animate-twinkle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            ></div>
          ))}
        </div>

        <div className="relative z-10 px-6 py-20">
          <div className="mx-auto max-w-7xl">
            {/* Main Footer Content */}
            <div className="grid grid-cols-1 gap-12 mb-16 md:grid-cols-3">
              {/* About Section */}
              <div className="space-y-6 group">
                <div className="transition-transform duration-300 transform group-hover:scale-105">
                  <h3 className="mb-4 text-2xl font-bold text-transparent bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text">
                    About Us
                  </h3>
                  <p className="leading-relaxed text-gray-300">
                    Wander with us to the most breathtaking destinations across the globe.
                    We craft personalized adventures just for you.
                  </p>
                </div>
                
                {/* Social Icons */}
                <div className="flex space-x-4">
                  {[
                    { Icon: Instagram, color: 'from-pink-500 to-rose-500', href: 'https://www.instagram.com/_odyssey8' },
                    { Icon: Facebook, color: 'from-blue-500 to-blue-600', href: 'https://www.facebook.com/share/1ZgUaPN5zq/' },
                    {Icon : Linkedin, color: 'from-blue-700 to-blue-800', href: 'https://www.linkedin.com/company/odyssey8/'},
                  ].map(({ Icon, color, href }, i) => (
                    <a
                      key={i}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-3 rounded-full bg-gradient-to-r ${color} text-white transform hover:scale-110 hover:rotate-12 transition-all duration-300 shadow-lg hover:shadow-xl group`}
                    >
                      <Icon size={20} className="group-hover:animate-pulse" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Quick Links */}
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-transparent bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text">
                  Quick Links
                </h3>
                <ul className="space-y-3">
                  {[
                    { text: 'Home', link: '/' },
                    { text: 'About us', link: '/about' },
                    { text: 'Destination', link: '/package' },
                    { text: 'Gallery', link: '/gallery' },
                    { text: 'Contact Us', link: 'https://wa.me/917225945452' },
                    { text: 'Career', link: '/career' },
                  ].map((item, i) => (
                    <li key={i}>
                      <Link
                        to={item.link}
                        className="relative inline-block text-gray-300 transition-colors duration-300 hover:text-white group"
                      >
                        <span className="relative z-10">{item.text}</span>
                        <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-pink-400 to-cyan-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Newsletter & Contact */}
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-transparent bg-gradient-to-r from-orange-400 via-pink-400 to-purple-400 bg-clip-text">
                  Stay Connected
                </h3>
                <p className="text-gray-300">
                  Subscribe for travel updates and tips.
                </p>
                
                {/* Newsletter Form */}
                <div className="relative group">
                  <div className="flex overflow-hidden transition-all duration-300 border rounded-xl bg-white/10 backdrop-blur-sm border-white/20 hover:border-white/30">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your email"
                      className="flex-1 p-4 text-white placeholder-gray-400 bg-transparent focus:outline-none"
                    />
                    <button
                      onClick={handleSubscribe}
                      className="px-6 font-medium text-white transition-all duration-300 transform bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 hover:scale-105"
                    >
                      Subscribe
                    </button>
                  </div>
                </div>

                {/* Contact Info */}

              <div className="space-y-4">
                {[
                  {
                    Icon: Mail,
                    text: 'info.odyssey8.in',
                    href: 'mailto:info.odyssey8.in@gmail.co',
                  },
                  {
                    Icon: Phone,
                    text: '+91 72259 45452',
                    href: 'tel:+917225945452', // you can link to one number or separate multiple
                  },
                  {
                    Icon: MapPin,
                    text: '44, Dhanya Niketan, Sector 42, Noida',
                    href: 'https://www.google.com/maps/search/?api=1&query=44,+Dhanya+Niketan,+Sector+42,+Noida',
                  },
                ].map(({ Icon, text, href }, i) => (
                  <a
                    key={i}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 text-gray-300 transition-colors duration-300 group hover:text-white"
                  >
                    <Icon
                      size={18}
                      className="mt-1 transition-colors duration-300 text-cyan-400 group-hover:text-cyan-300"
                    />
                    <span className="text-sm">{text}</span>
                  </a>
                ))}
              </div>



                
              </div>
            </div>

            {/* Divider */}
            <div className="h-px mb-8 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

            {/* Bottom Bar */}
            <div className="text-center">
              <p className="text-gray-400">
                © 2025 <span className="font-semibold text-transparent bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text">Odyssey8</span>. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transform transition-all duration-300 z-50 group ${
          showScrollTop ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
        }`}
      >
        <ArrowUp size={20} className="mx-auto group-hover:animate-bounce" />
        <div className="absolute inset-0 transition-opacity duration-300 rounded-full opacity-0 bg-gradient-to-r from-pink-500 to-cyan-500 group-hover:opacity-100 -z-10 blur-sm"></div>
      </button>

      <style jsx>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.2); }
        }
        
        .animate-twinkle {
          animation: twinkle linear infinite;
        }
        
        .bg-gradient-radial {
          background: radial-gradient(circle, var(--tw-gradient-stops));
        }
      `}</style>
    </>
  );
}

export default Footer;