
import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowRight, Search, Filter, X, MapPin, Clock, Star, Users, Camera, Mountain, Waves, Building, TreePine, Sunset, Sparkles } from 'lucide-react';
import Header from './Header.jsx'
import Footer from './Footer.jsx';
import { Link } from 'react-router-dom';


const Packages = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const heroRef = useRef(null);
  const cardsRef = useRef(null);
  const isCardsInView = useInView(cardsRef, { once: true, margin: "-100px" });
  
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

 const destinations = [
  {
    id: 1,
    title: "Manali Getaway",
    description: "Escape to the snow-capped mountains and lush valleys of Manali, where adventure and tranquility meet.",
    subtitle: "A Perfect Himalayan Retreat",
    path: "/manali",
    image: "../../images/manali.jpg",
    category: "mountain",
    tags: ["Adventure", "Mountains", "Snow"],
    rating: 4.7,
    duration: "5 Days",
    price: "₹24,999",
    icon: Mountain
  },
  {
    id: 2,
    title: "Bali Bliss",
    description: "Discover Bali's serene beaches, lush rice terraces, and vibrant culture in this tropical paradise.",
    subtitle: "Tropical beauty at its finest",
    path: "/bali",
    image: "../../images/balipic.jpg",
    category: "beach",
    tags: ["Beach", "Culture", "Tropical"],
    rating: 4.6,
    duration: "7 Days",
    price: "₹39,999",
    icon: Waves
  },
  {
    id: 3,
    title: "Dubai Dreamscape",
    description: "Experience the luxury, innovation, and excitement of Dubai, where futuristic skyscrapers meet the desert.",
    subtitle: "Where luxury meets adventure",
    path: "/dubai",
    image: "../../images/dubai.jpg",
    category: "city",
    tags: ["Luxury", "Modern", "Desert"],
    rating: 4.7,
    duration: "4 Days",
    price: "₹45,499",
    icon: Building
  },
  {
    id: 4,
    title: "Vietnam Essence",
    description: "Explore Vietnam's stunning landscapes, from tranquil bays to bustling cities, and rich culture.",
    subtitle: "A journey through history and nature",
    path: "/vietnam",
    image: "../../images/vitenam.jpg",
    category: "culture",
    tags: ["Culture", "History", "Nature"],
    rating: 4.6,
    duration: "8 Days",
    price: "₹37,899",
    icon: TreePine
  },
  // {
  //   id: 5,
  //   title: "Indonesia Escapade",
  //   description: "Dive into Indonesia's diverse islands, offering beaches, jungles, and unique cultural experiences.",
  //   subtitle: "An island adventure like no other",
  //   path: "/indonesia",
  //   image: "../../images/indo.jpg",
  //   category: "beach",
  //   tags: ["Islands", "Adventure", "Culture"],
  //   rating: 4.5,
  //   duration: "10 Days",
  //   price: "₹58,750",
  //   icon: Waves
  // },
  {
    id: 6,
    title: "Nainital Serenity",
    description: "Escape to Nainital's serene lakes and lush hills for a peaceful retreat in the heart of nature.",
    subtitle: "A tranquil lakeside escape",
    path: "/nainital",
    image: "../../images/Nainital.jpg",
    category: "mountain",
    tags: ["Lakes", "Nature", "Peaceful"],
    rating: 4.5,
    duration: "3 Days",
    price: "₹22,499",
    icon: Mountain
  },
  {
    id: 7,
    title: "Leh Ladakh",
    description: "Journey through Ladakh's breathtaking landscapes, ancient monasteries, and endless adventure trails.",
    subtitle: "The land of high passes and timeless beauty",
    path: "/ladhak",
    image: "../../images/ladhak.jpg",
    category: "mountain",
    tags: ["Adventure", "Monasteries", "Landscapes"],
    rating: 4.6,
    duration: "12 Days",
    price: "₹19,999",
    icon: Mountain
  },
  {
    id: 8,
    title: "Thailand Escape",
    description: "Dive into Thailand's vibrant beaches, rich culture, and buzzing nightlife.",
    subtitle: "A paradise where adventure meets serenity",
    path: "/thailand",
    image: "../../images/thailand.jpg",
    category: "beach",
    tags: ["Beach", "Nightlife", "Culture"],
    rating: 4.7,
    duration: "6 Days",
    price: "₹45,500",
    icon: Sunset
  },
  {
    id: 9,
    title: "Uttarakhand Trails",
    description: "Embark on soulful journeys through Uttarakhand's mystical forests and sacred rivers.",
    subtitle: "Where the mountains call your soul",
    path: "/uttarakhand",
    image: "../../images/uk.jpg",
    category: "mountain",
    tags: ["Trekking", "Spiritual", "Nature"],
    rating: 4.6,
    duration: "7 Days",
    price: "₹25,999",
    icon: TreePine
  },
  {
    id: 10,
    title: "Kashmir Reverie",
    description: "Glide through snowy peaks, vibrant gardens, and the timeless charm of Kashmir.",
    subtitle: "A slice of heaven on Earth",
    path: "/",
    image: "../../images/kashmir.jpg",
    category: "mountain",
    tags: ["Gardens", "Snow", "Beauty"],
    rating: 4.8,
    duration: "6 Days",
    price: "₹22,750",
    icon: Sparkles
  }
];

  const filterOptions = [
    { value: 'all', label: 'All Destinations', icon: MapPin },
    { value: 'beach', label: 'Beach Paradise', icon: Waves },
    { value: 'mountain', label: 'Mountain Escape', icon: Mountain },
    { value: 'city', label: 'City Adventures', icon: Building },
    { value: 'culture', label: 'Cultural Journey', icon: Camera },
  ];

  const filteredDestinations = destinations.filter(dest => {
    const matchesSearch = dest.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dest.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dest.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesFilter = selectedFilter === 'all' || dest.category === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const FloatingBlob = ({ className, delay = 0 }) => (
    <motion.div
      className={`absolute rounded-full mix-blend-multiply filter blur-xl opacity-30 ${className}`}
      animate={{
        x: [0, 100, 0],
        y: [0, -100, 0],
        scale: [1, 1.2, 1],
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        delay,
        ease: "linear"
      }}
    />
  );

  const CardTiltEffect = ({ children, isHovered }) => {
    const [rotateX, setRotateX] = useState(0);
    const [rotateY, setRotateY] = useState(0);

    const handleMouseMove = (e) => {
      if (!isHovered) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const rotateXValue = (e.clientY - centerY) / 10;
      const rotateYValue = (centerX - e.clientX) / 10;
      setRotateX(rotateXValue);
      setRotateY(rotateYValue);
    };

    const handleMouseLeave = () => {
      setRotateX(0);
      setRotateY(0);
    };

    return (
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{ rotateX, rotateY }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {children}
      </motion.div>
    );
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50">

      <Header />

      <motion.div 
        ref={heroRef}
        className="relative h-screen overflow-hidden"
        style={{ y: backgroundY }}
      >
        
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"></div>
        <motion.div 
          style={{ y: textY, opacity }}
          className="relative z-20 flex flex-col items-center justify-center h-full px-6 text-center text-white"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mb-8"
          >
            <Sparkles className="w-16 h-16 mx-auto mb-4 text-yellow-400" />
          </motion.div>
          
          <motion.h1 
            className="text-5xl font-bold leading-tight text-transparent md:text-7xl lg:text-8xl bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            Discover Your Next
          </motion.h1>
          
          <motion.h1 
            className="text-5xl font-bold leading-tight text-transparent md:text-7xl lg:text-8xl bg-gradient-to-r from-orange-400 via-pink-400 to-purple-400 bg-clip-text"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            Adventure
          </motion.h1>
          
          <motion.p 
            className="max-w-2xl mt-6 text-xl text-slate-300 md:text-2xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            Crafting unforgettable journeys to the world's most breathtaking destinations
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-12"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex flex-col items-center text-slate-400"
            >
              <span className="mb-2 text-sm">Scroll to explore</span>
              <ArrowRight className="w-5 h-5 rotate-90" />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Search and Filter Section */}
      <motion.div 
        className="relative z-30 px-4 py-8 -mt-20 bg-white/80 backdrop-blur-lg"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between">
            {/* Search Bar */}
            <div className="relative flex-1 max-w-lg">
              <motion.div 
                className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none"
                whileHover={{ scale: 1.1 }}
              >
                <Search className="w-5 h-5 text-slate-400" />
              </motion.div>
              <input
                type="text"
                placeholder="Search destinations, tags, or experiences..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full py-3 pl-12 pr-4 transition-all duration-300 border-2 border-transparent text-slate-700 bg-white/70 backdrop-blur-sm rounded-2xl focus:border-orange-400 focus:outline-none"
              />
            </div>

            {/* Filter Dropdown */}
            <div className="relative">
              <motion.button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-6 py-3 transition-all duration-300 border-2 border-transparent text-slate-700 bg-white/70 backdrop-blur-sm rounded-2xl hover:bg-white/90 hover:border-orange-400"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Filter className="w-5 h-5" />
                <span>{filterOptions.find(f => f.value === selectedFilter)?.label}</span>
              </motion.button>

              <AnimatePresence>
                {showFilters && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    className="absolute right-0 z-50 mt-2 overflow-hidden border shadow-xl bg-white/90 backdrop-blur-lg rounded-2xl border-slate-200"
                  >
                    {filterOptions.map((option) => {
                      const IconComponent = option.icon;
                      return (
                        <motion.button
                          key={option.value}
                          onClick={() => {
                            setSelectedFilter(option.value);
                            setShowFilters(false);
                          }}
                          className="flex items-center w-full gap-3 px-6 py-3 text-left transition-colors duration-200 hover:bg-orange-50"
                          whileHover={{ x: 5 }}
                        >
                          <IconComponent className="w-4 h-4 text-orange-500" />
                          <span className="text-slate-700">{option.label}</span>
                        </motion.button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Destinations Grid */}
      <div className="px-4 py-16 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="mx-auto max-w-7xl">
          <motion.div 
            ref={cardsRef}
            className="mb-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={isCardsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            
            <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-orange-400 to-pink-400"></div>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredDestinations.map((destination, index) => {
              const IconComponent = destination.icon;
              return (
                <motion.div
                  key={destination.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isCardsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  onMouseEnter={() => setHoveredCard(destination.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  onClick={() => setSelectedDestination(destination)}
                  className="cursor-pointer"
                >
                  <CardTiltEffect isHovered={hoveredCard === destination.id}>
                    <motion.div 
                      className="relative overflow-hidden border shadow-xl group bg-white/80 backdrop-blur-lg rounded-3xl border-white/50"
                      whileHover={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    >
                      {/* Image Section with Parallax */}
                      <div className="relative h-64 overflow-hidden">
                        <motion.img 
                          src={destination.image} 
                          alt={destination.title}
                          className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                          whileHover={{ scale: 1.1 }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80"></div>
                        
                        {/* Floating Icon */}
                        <motion.div 
                          className="absolute p-3 rounded-full top-4 right-4 bg-white/20 backdrop-blur-md"
                          whileHover={{ scale: 1.1, rotate: 5 }}
                        >
                          <IconComponent className="w-6 h-6 text-white" />
                        </motion.div>

                        {/* Rating Badge */}
                        <div className="absolute flex items-center gap-1 px-3 py-1 rounded-full top-4 left-4 bg-white/20 backdrop-blur-md">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="text-sm font-medium text-white">{destination.rating}</span>
                        </div>

                        {/* Price Badge */}
                        <div className="absolute px-3 py-1 rounded-full bottom-4 right-4 bg-gradient-to-r from-orange-500 to-pink-500">
                          <span className="text-sm font-bold text-white">{destination.price}</span>
                        </div>
                      </div>

                      {/* Content Section */}
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-3">
                          <h3 className="text-2xl font-bold transition-colors duration-300 text-slate-800 group-hover:text-orange-600">
                            {destination.title}
                          </h3>
                          <div className="flex items-center gap-1 text-sm text-slate-500">
                            <Clock className="w-4 h-4" />
                            <span>{destination.duration}</span>
                          </div>
                        </div>
                        
                        <p className="mb-4 text-sm leading-relaxed text-slate-600 line-clamp-2">
                          {destination.description}
                        </p>
                        
                        <p className="mb-4 text-sm italic font-medium text-orange-500">
                          {destination.subtitle}
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 mb-6">
                          {destination.tags.map((tag, tagIndex) => (
                            <motion.span
                              key={tagIndex}
                              className="px-3 py-1 text-xs rounded-full bg-gradient-to-r from-slate-100 to-slate-200 text-slate-600"
                              whileHover={{ scale: 1.05 }}
                            >
                              {tag}
                            </motion.span>
                          ))}
                        </div>
                        
                        <motion.button
                          className="flex items-center justify-center w-full gap-2 px-6 py-3 font-semibold text-white transition-all duration-300 shadow-lg bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 hover:from-orange-600 hover:via-pink-600 hover:to-purple-600 rounded-2xl"
                          whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(251, 146, 60, 0.4)" }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Link
                          to = {destination.path} 
                          >Explore Journey</Link>
                          <motion.div
                            animate={hoveredCard === destination.id ? { x: 5 } : { x: 0 }}
                            transition={{ type: "spring", stiffness: 400, damping: 30 }}
                          >
                            <ArrowRight className="w-4 h-4" />
                          </motion.div>
                        </motion.button>
                      </div>
                    </motion.div>
                  </CardTiltEffect>
                </motion.div>
              );
            })}
          </div>

          {filteredDestinations.length === 0 && (
            <motion.div 
              className="py-16 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="mb-4 text-6xl">🌍</div>
              <h3 className="mb-2 text-2xl font-bold text-slate-600">No destinations found</h3>
              <p className="text-slate-500">Try adjusting your search or filter criteria</p>
            </motion.div>
          )}
        </div>
      </div>

      {/* Modal for Destination Preview */}
      <AnimatePresence>
        {selectedDestination && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedDestination(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative w-full max-w-2xl overflow-hidden bg-white shadow-2xl rounded-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedDestination(null)}
                className="absolute z-10 p-2 transition-colors rounded-full top-4 right-4 bg-white/20 backdrop-blur-md hover:bg-white/40"
              >
                <X className="w-6 h-6 text-white" />
              </button>
              
              <div className="relative h-64">
                <img 
                  src={selectedDestination.image} 
                  alt={selectedDestination.title}
                  className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute text-white bottom-6 left-6">
                  <h2 className="mb-2 text-3xl font-bold">{selectedDestination.title}</h2>
                  <p className="text-lg opacity-90">{selectedDestination.subtitle}</p>
                </div>
              </div>
              
              <div className="p-8">
                <div className="flex items-center gap-6 mb-6">
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-yellow-400 fill-current" />
                    <span className="font-semibold">{selectedDestination.rating}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-slate-500" />
                    <span>{selectedDestination.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-slate-500" />
                    <span>2-8 People</span>
                  </div>
                </div>
                
                <p className="mb-6 leading-relaxed text-slate-600">
                  {selectedDestination.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-orange-600">
                    {selectedDestination.price}
                    <span className="text-sm font-normal text-slate-500"> per person</span>
                  </div>
                 <motion.button
  className="px-8 py-3 font-semibold text-white shadow-lg bg-gradient-to-r from-orange-500 to-pink-500 rounded-2xl"
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  <Link to={selectedDestination.path} className="text-white">
    Book Now
  </Link>
</motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default Packages;