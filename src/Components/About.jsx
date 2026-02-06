import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import { motion } from 'framer-motion';
import Typed from 'typed.js';

const ModernAboutPage = () => {
  const [isVisible, setIsVisible] = useState({});
  const [activeTab, setActiveTab] = useState('mission');
  const [hoveredStat, setHoveredStat] = useState(null);
  const [hoveredTeamMember, setHoveredTeamMember] = useState(null);
  const observerRef = useRef();

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('[data-animate]');
    elements.forEach(el => observerRef.current.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  const stats = [
    { stat: "1000+", label: "Happy Travelers", icon: "👥", color: "from-pink-500 to-rose-500" },
    { stat: "50+", label: "Destinations", icon: "🌍", color: "from-blue-500 to-cyan-500" },
    { stat: "4+", label: "Years Experience", icon: "⭐", color: "from-purple-500 to-indigo-500" },
    { stat: "98%", label: "Satisfaction Rate", icon: "🤩", color: "from-green-500 to-emerald-500" }
  ];

  const teamMembers = [
    // {
    //   name: "Dikshant Kumar",
    //   title: "The Cartographer of Curiosity",
    //   desc:"A storyteller at heart and an explorer by soul. Dikshant believes every traveler deserves more than a destination—they deserve a memory that never fades.He's the compass behind Odyssey8's awesome journeys.",
    //   specialties: ["Adventure Travel", "Cultural Experiences", "Story Crafting"],
    //   img: "../../images/Team/dikshant.jpeg",
    //   gradient: "from-orange-400 to-pink-600",
    //   bgPattern: "bg-gradient-to-br from-orange-50 to-pink-50",
    //   link:"https://www.linkedin.com/in/dikshantkumar17"
    // },
    {
      name: "Ashwini Mandliya",
      title: "The Mapmaker of Moments",
      desc: "With a mind full of maps and a love for soulful experiences, Ashwini specialises in curating goosebump-worthy itinerary. From luxury getaways to offbeat places, she ensures that every Odyssey8 trip is smooth and safe.",
      specialties: ["Luxury Travel", "Offbeat Destinations", "Itinerary Planning"],
      img: "../../images/Team/ashwini_mam.jpg",
      gradient: "from-purple-400 to-indigo-600",
      bgPattern: "bg-gradient-to-br from-purple-50 to-indigo-50"
      , link:"https://www.linkedin.com/in/ashwini-mandliya-aa85281ba"
    }
  ];

  const tabContent = {
    mission: {
      title: "Our Mission",
      content: "To create unforgettable travel experiences that connect people with destinations, cultures, and themselves. We believe every journey should be transformative.",
      icon: "🚀",
      gradient: "from-orange-500 to-red-500"
    },
    vision: {
      title: "Our Vision",
      content: "To be the world's most trusted travel partner, pioneering innovative ways to explore our beautiful planet while fostering meaningful connections.",
      icon: "👁️",
      gradient: "from-blue-500 to-purple-500"
    },
    promise: {
      title: "Our Promise",
      content: "Every journey is backed by excellence, safety, and personalized service. Your dreams become our mission, your satisfaction our greatest reward.",
      icon: "🤝",
      gradient: "from-green-500 to-teal-500"
    }
  };



      const typedRef = useRef(null);
      useEffect(() => {
        const typed = new Typed(typedRef.current, {
          strings: ['About Us', 'Who We Are', 'What Drives Us'],
          typeSpeed: 80,
          backSpeed: 40,
          loop: true,
          backDelay: 1500,
        });

        return () => typed.destroy();
      }, []);

  return (
    <div className="min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Header />
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute rounded-full -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-600/20 blur-3xl animate-pulse"></div>
        <div className="absolute delay-1000 rounded-full -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-pink-400/20 to-orange-600/20 blur-3xl animate-pulse"></div>
        <div className="absolute w-64 h-64 transform -translate-x-1/2 -translate-y-1/2 rounded-full top-1/2 left-1/2 bg-gradient-to-br from-green-400/10 to-blue-600/10 blur-3xl animate-bounce delay-2000"></div>
      </div>

      <div className="relative z-10">
        {/* Hero Section */}
        <section className="px-4 py-32 text-center">
          <div 
            id="hero" 
            data-animate 
            className={`mx-auto max-w-4xl transform transition-all duration-1000 ${
              isVisible.hero ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
            }`}
          >
            <div className="relative">
              <h1 className="text-6xl font-black text-transparent md:text-8xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text animate-pulse">
                <span ref={typedRef} />
              </h1>
            </div>
            <p className="max-w-3xl mx-auto mt-8 text-xl leading-relaxed text-gray-600 md:text-2xl">
              We are passionate travel enthusiasts dedicated to turning your 
              <span className="font-bold text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text"> wanderlust </span>
              into unforgettable memories.
            </p>
          </div>
        </section>




        

        {/* Animated Stats Section */}
        <section className="px-4 py-20">
          <div 
            id="stats" 
            data-animate 
            className={`mx-auto max-w-6xl transform transition-all duration-1000 delay-300 ${
              isVisible.stats ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
            }`}
          >
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              {stats.map((item, i) => (
                <div
                  key={i}
                  className={`group relative p-8 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl hover:shadow-2xl transform transition-all duration-500 hover:scale-110 cursor-pointer ${
                    hoveredStat === i ? 'scale-110' : ''
                  }`}
                  onMouseEnter={() => setHoveredStat(i)}
                  onMouseLeave={() => setHoveredStat(null)}
                  style={{ animationDelay: `${i * 200}ms` }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-300`}></div>
                  <div className="relative text-center">
                    <div className="mb-2 text-4xl animate-bounce">{item.icon}</div>
                    <p className={`text-4xl font-black bg-gradient-to-br ${item.color} bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300`}>
                      {item.stat}
                    </p>
                    <p className="mt-2 text-sm font-semibold text-gray-600 transition-colors duration-300 group-hover:text-gray-800">
                      {item.label}
                    </p>
                  </div>
                  <div className={`absolute -top-2 -right-2 w-4 h-4 bg-gradient-to-br ${item.color} rounded-full opacity-0 group-hover:opacity-100 animate-ping transition-opacity duration-300`}></div>
                </div>
              ))}
            </div>
          </div>
        </section>



        

        {/* Interactive Mission/Vision/Promise Section */}
        <section className="px-4 py-20">
          <div 
            id="tabs" 
            data-animate 
            className={`mx-auto max-w-6xl transform transition-all duration-1000 delay-500 ${
              isVisible.tabs ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
            }`}
          >
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-5xl font-bold text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text">
                Our Foundation
              </h2>
              <p className="text-xl text-gray-600">The pillars that define our journey</p>
            </div>

            {/* Tab Navigation */}
            <div className="flex justify-center mb-8">
              <div className="p-2 shadow-xl bg-white/80 backdrop-blur-sm rounded-2xl">
                {Object.keys(tabContent).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 ${
                      activeTab === tab
                        ? `bg-gradient-to-r ${tabContent[tab].gradient} text-white shadow-lg transform scale-105`
                        : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
                    }`}
                  >
                    <span className="mr-2">{tabContent[tab].icon}</span>
                    {tabContent[tab].title}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            <div className="relative">
              {Object.entries(tabContent).map(([key, content]) => (
                <div
                  key={key}
                  className={`absolute inset-0 transition-all duration-500 ${
                    activeTab === key
                      ? 'opacity-100 transform translate-y-0'
                      : 'opacity-0 transform translate-y-8 pointer-events-none'
                  }`}
                >
                  <div className="max-w-4xl p-12 mx-auto shadow-2xl bg-white/80 backdrop-blur-sm rounded-3xl">
                    <div className="text-center">
                      <div className="mb-6 text-6xl animate-bounce">{content.icon}</div>
                      <h3 className={`text-3xl font-bold bg-gradient-to-r ${content.gradient} bg-clip-text text-transparent mb-6`}>
                        {content.title}
                      </h3>
                      <p className="text-lg leading-relaxed text-gray-700">
                        {content.content}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ height: '300px' }}></div> {/* Spacer for absolute positioning */}
          </div>
        </section>

        {/* Our Services Section */}
<section className="px-4 py-20">
  <div 
    id="services" 
    data-animate 
    className={`mx-auto max-w-7xl transform transition-all duration-1000 delay-800 ${
      isVisible.services ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
    }`}
  >
    <div className="mb-16 text-center">
      <h2 className="mb-4 text-5xl font-bold text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text">
        Our Services
      </h2>
      <p className="text-xl text-gray-600">Crafting journeys beyond borders and expectations</p>
    </div>

    <div className="grid gap-12 md:grid-cols-3">
      {[
        {
          title: "National & International Tour Packages",
          icon: "🌍",
          description:
            "From Darjeeling to Dubai, Shimla to Singapore, Banaras to Bali. Whether it's a weekend in the Himalayas or a month-long Euro trip, we curate travel plans that are personal and unforgettable.",
          gradient: "from-blue-500 to-indigo-500",
        },
        {
          title: "Custom Travel Planning",
          icon: "🧳",
          description:
            "You Dream It, We Design It. All travelers are unique and have different tastes. We craft itineraries based on your vibe and desire.",
          gradient: "from-purple-500 to-pink-500",
        },
        {
          title: "Visa Assistance & End-to-End Support",
          icon: "✈️",
          description:
            "From Paperwork to Paradise. We handle the hard stuff—so you just pack your bags.",
          gradient: "from-teal-500 to-emerald-500",
        },
      ].map((service, i) => (
        <div
          key={i}
          className={`group relative p-8 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 cursor-pointer`}
          style={{ animationDelay: `${i * 200}ms` }}
        >
          <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-300`}></div>
          <div className="relative text-center">
            <div className="mb-4 text-5xl animate-bounce">{service.icon}</div>
            <h3 className={`mb-4 text-2xl font-bold bg-gradient-to-r ${service.gradient} text-transparent  bg-clip-text`}>
              {service.title}
            </h3>
            <p className="leading-relaxed text-gray-700 text-md">{service.description}</p>
          </div>
          <div className={`absolute -top-2 -right-2 w-4 h-4 bg-gradient-to-br ${service.gradient} rounded-full opacity-0 group-hover:opacity-100 animate-ping transition-opacity duration-300`}></div>
        </div>
      ))}
    </div>
  </div>
</section>















        

        {/* Our Story Section */}
        <section className="px-4 py-20">
          <div 
            id="story" 
            data-animate 
            className={`mx-auto max-w-7xl transform transition-all duration-1000 delay-700 ${
              isVisible.story ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
            }`}
          >
            <div className="overflow-hidden shadow-2xl bg-white/60 backdrop-blur-sm rounded-3xl">
              <div className="grid gap-0 lg:grid-cols-2">
                <div className="p-12 lg:p-16">
                  <h2 className="mb-6 text-4xl font-bold text-transparent bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text">
                    Our Story ✨
                  </h2>
                  <p className="mb-8 text-lg leading-relaxed text-gray-700">
                    Founded with a belief that travel transforms lives, Odyssey8 began as a shared dream between passionate wanderers. 
                    From humble beginnings in a small office to becoming a trusted name in personalized travel, we've never lost sight 
                    of what matters most: creating magical moments that last a lifetime.
                  </p>
                  <div className="space-y-4">
                    {[
                      { year: "2019", milestone: "Founded with a dream" },
                      { year: "2021", milestone: "1000+ Happy travelers" },
                      { year: "2023", milestone: "50+ Destinations covered" },
                      { year: "2024", milestone: "Award-winning service" }
                    ].map((item, i) => (
                      <div key={i} className="flex items-center space-x-4 group">
                        <div className="flex items-center justify-center w-12 h-12 font-bold text-white transition-transform duration-300 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 group-hover:scale-110">
                          {item.year}
                        </div>
                        <span className="font-semibold text-gray-700 transition-colors duration-300 group-hover:text-emerald-600">{item.milestone}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="relative overflow-hidden">
                  <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="object-cover w-full h-full transition-transform duration-700 hover:scale-105"
                >
                  <source src="../../videos/about_us_video.mp4" type="video/mp4" />
                </video>

                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-600/20 to-transparent"></div>
                </div>
              </div>
            </div>
          </div>
        </section>


        

        {/* Team Section */}
        <section className="px-4 py-20">
          <div 
            id="team" 
            data-animate 
            className={`mx-auto max-w-7xl transform transition-all duration-1000 delay-900 ${
              isVisible.team ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
            }`}
          >
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-5xl font-bold text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text">
                Meet Our Dream Team
              </h2>
              <p className="text-xl text-gray-600">The passionate minds behind your extraordinary travel experiences</p>
            </div>

           <div
                className={`grid gap-12 ${teamMembers.length === 1 ? 'grid-cols-1 place-items-center' : 'md:grid-cols-2'}`}
              >
                {teamMembers.map((person, i) => (
                  <div
                    key={i}
                    className="relative w-full max-w-md mx-auto overflow-hidden transition-all duration-700 transform shadow-2xl cursor-pointer group rounded-3xl hover:scale-105"
                    onMouseEnter={() => setHoveredTeamMember(i)}
                    onMouseLeave={() => setHoveredTeamMember(null)}
                    style={{ animationDelay: `${i * 300}ms` }}
                  >
                  {/* Background Pattern */}
                  <div className={`absolute inset-0 ${person.bgPattern} opacity-50`}></div>
                  
                  {/* Card Content */}
                  <div className="relative bg-white/80 backdrop-blur-sm">
                    {/* Image Section */}
                    <div className="relative overflow-hidden h-80">
                      <img 
                        src={person.img} 
                        alt={person.name}
                        className="object-cover w-[200px] h-full mx-auto transition-transform duration-700 rounded-[10px] group-hover:scale-110"
                      />

                      <div className={`absolute inset-0 bg-gradient-to-t ${person.gradient} opacity-0 group-hover:opacity-30 transition-opacity duration-500`}></div>
                      
                      {/* Floating Social Icons */}
                      {/* <div className="absolute space-y-2 transition-all duration-500 transform translate-x-8 opacity-0 top-4 right-4 group-hover:opacity-100 group-hover:translate-x-0">
                        {['💼', '📧', '🔗'].map((icon, j) => (
                          <div key={j} className="flex items-center justify-center w-10 h-10 transition-transform duration-300 rounded-full cursor-pointer bg-white/90 backdrop-blur-sm hover:scale-110">
                            {icon}
                          </div>
                        ))}
                      </div> */}
                    </div>

                    {/* Content Section */}
                    <div className="p-8">
                      <h3 className={`text-2xl font-bold bg-gradient-to-r ${person.gradient} bg-clip-text text-transparent mb-2`}>
                        {person.name}
                      </h3>
                      <p className="mb-4 text-sm italic text-gray-500">{person.title}</p>
                      <p className="mb-6 leading-relaxed text-gray-700">{person.desc}</p>
                      
                      {/* Specialties */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {person.specialties.map((specialty, j) => (
                          <span 
                            key={j} 
                            className={`px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r ${person.gradient} rounded-full transform hover:scale-105 transition-transform duration-300`}
                          >
                            {specialty}
                          </span>
                        ))}
                      </div>

                      {/* Connect Button */}
                      <a href={person.link} target="_blank" rel="noopener noreferrer">
                        <button
                          className={`w-full py-3 font-semibold text-white bg-gradient-to-r ${person.gradient} rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-300`}
                        >
                          Connect & Collaborate
                        </button>
                      </a>

                    </div>
                  </div>

                  {/* Decorative Elements */}
                  <div className={`absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-br ${person.gradient} rounded-full opacity-0 group-hover:opacity-100 animate-ping transition-opacity duration-500`}></div>
                  <div className={`absolute -bottom-4 -left-4 w-6 h-6 bg-gradient-to-br ${person.gradient} rounded-full opacity-0 group-hover:opacity-100 animate-pulse transition-opacity duration-500 delay-200`}></div>
                </div>
              ))}
            </div>


            
          </div>
        </section>

        {/* Call to Action */}
        <section className="px-4 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <div className="p-12 transition-all duration-500 transform shadow-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-3xl hover:scale-105">
              <h2 className="mb-6 text-4xl font-bold text-white">Ready to Start Your Adventure?</h2>
              <p className="mb-8 text-xl text-white/90">Let's turn your travel dreams into reality</p>
              <Link
              to={"/package"}
              className="px-12 py-4 font-bold text-purple-600 transition-all duration-300 transform bg-white shadow-xl rounded-2xl hover:bg-gray-100 hover:scale-105">
                Plan Your Journey ✈️
              </Link>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default ModernAboutPage;