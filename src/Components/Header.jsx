
import React, { useState, useEffect, useRef } from 'react';
import { Search, Phone, Menu, X, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const TravelHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 1200);
  const searchRef = useRef(null);
  const dropdownRef = useRef(null);

  const placeholders = [
    "Search for Vietnam",
    "Search for Bali", 
    "Search for Dubai",
    "Search for Kashmir",
    "Search for Thailand",
    "Search for Ladakh",
    "Search for Manali",
    "Search for Nainital",
    "Search for Uttarakhand",
    "Search for Himachal",
    "Search for Vietnam",
  ];

  const destinations = [
    { name: "Bali", path: "/bali" },
    { name: "Vietnam", path: "/vietnam" },
    { name: "Dubai", path: "/dubai" },
    { name: "Thailand", path: "/thailand" },
    { name: "ladakh", path: "/ladhak" },
    { name: "Manali", path: "/manali" },
    { name: "Nainital", path: "/nainital" },
    { name: "Uttrakhand", path: "/uttarakhand" },
    { name: "Kashmir", path: "/kashmir" },
    { name: "Himachal", path: "/himachal" },
    
    {name:"Andaman" , path:'/andaman'},
    {name:"Australia" , path:'/australia'},
    {name:"Bhutan" , path:'/bhutan'},
    {name:"Europe" , path:'/europe'},
    {name:"France" , path:'/france'},
    {name:"Kerala" , path:'/kerala'},
    {name:"Malaysia" , path:'/malaysia'},
    {name:"Maldives" , path:'/maldives'},
    {name:"Singapore" , path:'/singapore'},
    {name:"South Africa" , path:'/southafrica'},
    {name:"Spain" , path:'/spain'},
    {name:"Sri Lanka" , path:'/srilanka'},
    {name:"Switzerland" , path:'/switzerland'},
     
  ];

  const navigationItems = [
    {
      title: "International Packages",
      items: [
        {name: "Dubai", path: "/dubai" },
        {name: "Bali", path: "/bali" },
        {name: "Thailand", path: "/thailand" },
        {name:"Europe" , path:'/europe'},
        {name:"Switzerland" , path:'/switzerland'},
        {name:"Sri Lanka" , path:'/srilanka'},
        {name:"Australia" , path:'/australia'},
        {name: "Vietnam", path: "/vietnam" },
        {name:"Bhutan" , path:'/bhutan'},
        {name:"France" , path:'/france'},
        {name:"Malaysia" , path:'/malaysia'},
        {name:"Maldives" , path:'/maldives'},
        {name:"Singapore" , path:'/singapore'},
        {name:"South Africa" , path:'/southafrica'},
        {name:"Spain" , path:'/spain'},
      ]
    },
    {
      title: "Domestic Packages", 
      items: [
        { name: "ladakh", path: "/ladhak" },
        { name: "Manali", path: "/manali" },
        { name: "Nainital", path: "/nainital" },
        { name: "Uttrakhand", path: "/uttarakhand" },
        {name: "Kashmir", path: "/kashmir" },
        { name: "Himachal", path: "/himachal" },
        {name:"Andaman" , path:'/andaman'},
        {name:"Kerala" , path:'/kerala'},
         
      ]
    },
    {
      title: "Weekend getaway",
      items: [       
        { name: "3 Days Manali to Lahaul Adventure", path: "/manali" },
        { name: "2 Days Bir Billing Adventure Himachal", path: "/himachal" },
        { name: "3 Days Chopta & Tungnath Trek", path: "/uttarakhand" },
        { name: "3 Days Tirthan Valley Expedition", path: "/himachal" },
      ]
    },
    {
      title: "Group Departure",
      items: [
        { name: "Bali", path: "/bali" },
        { name: "Vietnam", path: "/vietnam" },
        { name: "Dubai", path: "/dubai" },
        { name: "Thailand", path: "/thailand" },
        { name: "ladakh", path: "/ladhak" },
        { name: "Manali", path: "/manali" },
        { name: "Nainital", path: "/nainital" },
        { name: "Uttrakhand", path: "/uttarakhand" },
        {name: "Kashmir", path: "/kashmir" },
        { name: "Himachal", path: "/himachal" },
      ]
    },
    {
      title: "Honeymoon Packages",
      items: [
        { name: "Bali", path: "/bali" },
        { name: "Vietnam", path: "/vietnam" },
        { name: "Thailand", path: "/thailand" },
        {name: "Kashmir", path: "/kashmir" },
        {name:"Europe" , path:'/europe'},

      ]
    },
  ];

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 1200);
      // Close menu when resizing to desktop
      if (window.innerWidth > 1200) {
        setIsMenuOpen(false);
        setActiveDropdown(null);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const currentPlaceholder = placeholders[placeholderIndex];
    let timeoutId;

    if (isTyping) {
      if (displayText.length < currentPlaceholder.length) {
        timeoutId = setTimeout(() => {
          setDisplayText(currentPlaceholder.slice(0, displayText.length + 1));
        }, 100);
      } else {
        timeoutId = setTimeout(() => {
          setIsTyping(false);
        }, 2000);
      }
    } else {
      if (displayText.length > 0) {
        timeoutId = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, 50);
      } else {
        setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
        setIsTyping(true);
      }
    }

    return () => clearTimeout(timeoutId);
  }, [displayText, isTyping, placeholderIndex]);

  const filteredDestinations = destinations.filter(dest => 
    dest.name.toLowerCase().includes(searchQuery.toLowerCase()) && 
    searchQuery.length > 0
  );

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setShowSuggestions(e.target.value.length > 0);
  };

  const handleSuggestionClick = (destination) => {
    setSearchQuery(destination.name);
    setShowSuggestions(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchRef.current && !searchRef.current.contains(event.target) &&
        dropdownRef.current && !dropdownRef.current.contains(event.target)
      ) {
        setShowSuggestions(false);
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleDropdown = (index) => {
    setActiveDropdown(prev => (prev === index ? null : index));
  };

  return (
    <div className="w-full bg-[#121212]">
      {/* Main Header */}
      <div className="px-2 mx-auto max-w-8xl">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className='flex items-center space-x-1'>
            <img 
              src="../../images/Odyssey8__Logo-removebg-preview.png" 
              alt="Logo" 
              className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16"
            />
            <h1 className="text-3xl text-white font-dmserif sm:text-4xl md:text-6xl">
              ODYSSEY8
            </h1>
          </div>

          {/* Search Bar - Desktop */}
          {isDesktop && (
            <div className="w-full max-w-xs mx-2" ref={searchRef}>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  {/* <Search className="w-5 h-5 text-black" /> */}
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  placeholder={displayText}
                  className="block w-full py-2 pl-10 pr-3 leading-5 text-black placeholder-gray-500 transition-all duration-300 border-2 border-white rounded-full shadow-lg bg-white/90 backdrop-blur-sm focus:outline-none focus:bg-white focus:border-yellow-400 focus:ring-2 focus:ring-yellow-200"
                />

                {/* Search Suggestions */}
                {showSuggestions && filteredDestinations.length > 0 && (
                  <div className="absolute z-50 w-full mt-2 overflow-y-auto bg-white border border-gray-200 rounded-lg shadow-xl max-h-64">
                    {filteredDestinations.slice(0, 8).map((destination, index) => (
                      <Link
                        to={destination.path}
                        key={index}
                        onClick={() => handleSuggestionClick(destination)}
                        className="block px-4 py-3 transition-colors duration-200 border-b border-gray-100 hover:bg-yellow-50 last:border-b-0"
                      >
                        <div className="flex items-center">
                          <Search className="w-4 h-4 mr-3 text-gray-400" />
                          <span className="text-gray-800">{destination.name}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}


          {/* Navigation Links - Desktop */}
          {isDesktop && (
            <div className="px-4 space-x-6">
              {[
                { name: "HOME", path: "/" },
                { name: "ABOUT US", path: "/about" },
                { name: "GALLERY", path: "/gallery" },
                { name: "DESTINATIONS", path: "/package" }
              ].map((link, index) => (
                <Link
                  key={index}
                  to={link.path}
                  className="text-[17px] text-white hover:text-blue-500 transition-colors duration-300 font-sans "
                >
                  {link.name}
                </Link>
              ))}
            </div>
          )}

          {/* Contact & Mobile Menu */}
          <div className="flex items-center space-x-4 font-mono">
            {isDesktop && (
              <a
                href="tel:+91-7225945452"
                className="flex items-center px-4 py-2 text-white border border-yellow-400 rounded-full "
              >
                <Phone className="w-4 h-4" />
                <span className="ml-2">+91-7225945452</span>
              </a>
            )}
            {!isDesktop && (
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 text-yellow-400 transition-colors duration-200 bg-black border border-yellow-400 rounded-md hover:bg-yellow-400 hover:text-black"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            )}
          </div>
        </div>

        {/* Mobile Search Bar */}
        {!isDesktop && (
          <div className="pb-4" ref={searchRef}>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Search className="w-5 h-5 text-gray-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder={displayText}
                className="block w-full py-3 pl-10 pr-3 leading-5 text-black placeholder-gray-500 transition-all duration-300 border-2 border-white rounded-full shadow-lg bg-white/90 backdrop-blur-sm focus:outline-none focus:bg-white focus:border-yellow-400 focus:ring-2 focus:ring-yellow-200"
              />
              
              {/* Mobile Search Suggestions */}
              {showSuggestions && filteredDestinations.length > 0 && (
                <div className="absolute z-50 w-full mt-2 overflow-y-auto bg-white border border-gray-200 rounded-lg shadow-xl max-h-64">
                  {filteredDestinations.slice(0, 6).map((destination, index) => (
                    <Link
                      to={destination.path}
                      key={index}
                      onClick={() => handleSuggestionClick(destination)}
                      className="block px-4 py-3 transition-colors duration-200 border-b border-gray-100 hover:bg-yellow-50 last:border-b-0"
                    >
                      <div className="flex items-center">
                        <Search className="w-4 h-4 mr-3 text-gray-400" />
                        <span className="text-gray-800">{destination.name}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mobile Menu Links */}
        {!isDesktop && isMenuOpen && (
          <div className="block px-4 pb-6 space-y-4 ">
            {[
              { name: "HOME", path: "/" },
              { name: "ABOUT US", path: "/about" },
              { name: "GALLERY", path: "/gallery" },
              { name: "DESTINATIONS", path: "/package" }
            ].map((link, index) => (
              <Link
                key={index}
                to={link.path}
                className="block font-sans text-lg text-white transition-colors duration-300 hover:text-blue-500"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Navigation Bar */}
      <div className="text-lg shadow-lg bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-200">
        <div className="px-4 mx-auto font-sans max-w-7xl sm:px-6 lg:px-8">
          {/* Desktop Navigation */}
          {isDesktop && (
            <div className="flex items-center justify-center py-2 space-x-6" ref={dropdownRef}>
              {navigationItems.map((item, index) => (
                <div key={index} className="relative">
                  <button
                    onClick={() => toggleDropdown(index)}
                    className="relative flex items-center py-1 text-black transition-colors duration-300 hover:text-white group"
                    aria-expanded={activeDropdown === index}
                    aria-haspopup="true"
                  >
                    {item.title}
                    <ChevronDown className={`w-4 h-4 ml-1 transition-transform ${activeDropdown === index ? 'rotate-180' : ''}`} />
                  </button>
                  {activeDropdown === index && (
                    <div className="absolute z-50 w-56 mt-1 bg-white rounded-md shadow-lg">
                      {item.items.map((subItem, idx) => (
                        <Link
                          to={subItem.path}
                          key={idx}
                          className="block px-4 py-1 text-sm text-gray-700 hover:bg-yellow-100"
                          onClick={() => setActiveDropdown(null)}
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Mobile Navigation */}
          {!isDesktop && isMenuOpen && (
            <div className="flex flex-col py-2 space-y-3" ref={dropdownRef}>
              {navigationItems.map((item, index) => (
                <div key={index}>
                  <button
                    onClick={() => toggleDropdown(index)}
                    className="flex items-center justify-between w-full py-1 text-black border-b border-gray-300"
                    aria-expanded={activeDropdown === index}
                  >
                    {item.title}
                    <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === index ? 'rotate-180' : ''}`} />
                  </button>
                  {activeDropdown === index && (
                    <div className="pl-4 mt-1 space-y-1">
                      {item.items.map((subItem, idx) => (
                        <Link
                          to={subItem.path}
                          key={idx}
                          className="block py-1 text-sm text-gray-700 hover:bg-yellow-100"
                          onClick={() => {
                            setActiveDropdown(null);
                            setIsMenuOpen(false);
                          }}
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TravelHeader;