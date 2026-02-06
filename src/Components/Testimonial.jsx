import React, { useRef, useEffect, useState, useCallback } from "react";
import { Star, Quote, ArrowRight, Heart, Camera, MapPin } from "lucide-react";
import { Link } from 'react-router-dom';


const testimonials = [
  {
    name: "Raghvendra Singh",
    role: "Sikkim Adventure",
    image: "../../images/Testimonial/raghvendra.jpg",
    stars: 5,
    text: "Odyssey8 made our group trip hassle free and fun. The coordination, accommodations, and activities were perfectly planned. Their team ensured we had an amazing experience without any stress. Highly recommend them for group travel.",
    gradient: "from-emerald-500 to-teal-600",
    location: "Sikkim"
  },
  {
    name: "Gourav Sikdar",
    role: "Himachal Explorer",
    image: "../../images/Testimonial/gourav.jpg",
    stars: 5,
    text: "Our college trip to Manali was seamless, thanks to the excellent planning by Odyssey8. From transportation to accommodation, everything was well managed. The itinerary was balanced, giving us time to explore and relax. A truly memorable experience!",
    gradient: "from-blue-500 to-purple-600",
    location: "Himachal"
  },
  {
    name: "Nisha Mehta",
    role: "Kashmir Wanderer",
    image: "../../images/Testimonial/Nisha.jpg",
    stars: 5,
    text: "As a female traveler, safety is my top concern, but Odyssey8 ensured a secure and enjoyable experience. The trip was well-organized, and the support from the team was incredible. I felt comfortable and had an amazing time. Highly recommend for female travelers!",
    gradient: "from-pink-500 to-rose-600",
    location: "Kashmir"
  },
  {
    name: "Dipti Patel",
    role: "Ladakh Adventurer",
    image: "../../images/Testimonial/dipti.jpg",
    stars: 5,
    text: "Joining Odyssey8 community trip was my best decision. I thought that these trips are not safe, but Odyssey8 has managed it so well that I found a great mix of adventure and connections with all security checks. The itinerary was well planned, and the group dynamic made it even more enjoyable.",
    gradient: "from-orange-500 to-red-600",
    location: "Ladakh"
  },
  {
    name: "Kajal Sharma",
    role: "Spiti Explorer",
    image: "../../images/Testimonial/Kajal.jpeg",
    stars: 5,
    text: "Odyssey8 completely changed how I look at solo travel. As a woman, I was initially hesitant, but everything from the stay to transport felt super safe and comfortable. I met some amazing people, and the scenic beauty of Spiti made it unforgettable. Truly a life-changing experience!",
    gradient: "from-violet-500 to-purple-600",
    location: "Spiti Valley"
  },
];


const TestimonialSlider = () => {
  const trackRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [likedTestimonials, setLikedTestimonials] = useState(new Set());
  const scrollSpeedRef = useRef(0);
  const animationRef = useRef();
  const scrollPositionRef = useRef(0);
  const lastTimeRef = useRef(0);

  // Use CSS transforms for smoother animation
  const transformRef = useRef(null);

  // Get adaptive scroll speed (optimized)
  const getAdaptiveScrollSpeed = useCallback(() => {
    const width = window.innerWidth;
    if (width < 768) return 0.70;  // Mobile
    if (width < 1024) return 0.60; // Tablet
    return 0.5;                    // Desktop (reduced from 2 to make it smoother)
  }, []);

  // Initialize scroll speed on mount and window resize
  useEffect(() => {
    const updateScrollSpeed = () => {
      scrollSpeedRef.current = getAdaptiveScrollSpeed();
    };

    updateScrollSpeed();
    const resizeHandler = () => {
      updateScrollSpeed();
      // Reset scroll position on resize to prevent jumps
      if (trackRef.current) {
        trackRef.current.scrollLeft = 0;
        scrollPositionRef.current = 0;
      }
    };

    window.addEventListener('resize', resizeHandler);
    return () => window.removeEventListener('resize', resizeHandler);
  }, [getAdaptiveScrollSpeed]);

  // Optimized smooth infinite scrolling animation
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // Use CSS transforms for smoother animation
    transformRef.current = track.querySelector('.testimonial-track-inner');

    const scroll = (timestamp) => {
      if (!lastTimeRef.current) {
        lastTimeRef.current = timestamp;
      }
      
      const deltaTime = timestamp - lastTimeRef.current;
      lastTimeRef.current = timestamp;

      if (!isPaused && track) {
        // Calculate scroll based on time for consistent speed
        const deltaScroll = scrollSpeedRef.current * (deltaTime / 16);
        scrollPositionRef.current += deltaScroll;
        
        // Calculate the width of one set of testimonials
        const cardWidth = 384 + 32; // w-96 + gap-8
        const oneSetWidth = cardWidth * testimonials.length;
        
        // Reset position when we've scrolled past one complete set
        if (scrollPositionRef.current >= oneSetWidth) {
          scrollPositionRef.current = 0;
        }
        
        // Apply the scroll position using transform for better performance
        if (transformRef.current) {
          transformRef.current.style.transform = `translateX(-${scrollPositionRef.current}px)`;
        } else {
          track.scrollLeft = scrollPositionRef.current;
        }
      }
      
      animationRef.current = requestAnimationFrame(scroll);
    };

    animationRef.current = requestAnimationFrame(scroll);
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPaused]);

  // Keep renderStars and other functions the same
  const renderStars = (rating) => {
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={16}
            className={`transition-colors duration-300 ${
              i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  const toggleLike = (index) => {
    setLikedTestimonials(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  return (
    <div className="relative py-24 overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Background Effects (same as before) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute rounded-full top-20 left-20 w-80 h-80 bg-gradient-to-r from-blue-200/40 to-purple-200/40 blur-3xl animate-pulse"></div>
        <div className="absolute rounded-full bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-pink-200/40 to-orange-200/40 blur-3xl animate-pulse" style={{animationDelay: '3s'}}></div>
        <div className="absolute w-64 h-64 transform -translate-x-1/2 -translate-y-1/2 rounded-full top-1/2 left-1/2 bg-gradient-to-r from-emerald-200/30 to-teal-200/30 blur-3xl animate-pulse" style={{animationDelay: '1.5s'}}></div>
      </div>

      {/* Floating Particles (same as before) */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-white/40 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          ></div>
        ))}
      </div>

      <div className="relative z-10 px-4 mx-auto max-w-7xl">
        {/* Header Section (same as before) */}
        <div className="mb-16 text-center">
          <div className="inline-block mb-6">
            <Quote size={48} className="text-blue-500 opacity-60" />
          </div>
          <h2 className="pb-2 mb-6 text-5xl font-black leading-tight text-transparent sm:text-6xl md:text-7xl bg-gradient-to-r from-gray-800 via-blue-800 to-purple-800 bg-clip-text">
            Experienced by Many
          </h2>
          <p className="max-w-3xl mx-auto text-xl leading-relaxed text-gray-600 sm:text-2xl">
            Real Stories, Real Experiences – Hear from Our 
            <span className="font-semibold text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text"> Happy Travelers</span>
          </p>
          <div className="flex justify-center mt-8">
            <div className="flex items-center gap-4">
              <div className="w-16 h-1 rounded-full bg-gradient-to-r from-blue-500 to-purple-600"></div>
              <Heart className="text-red-500 animate-pulse" size={24} />
              <div className="w-16 h-1 rounded-full bg-gradient-to-l from-purple-600 to-pink-500"></div>
            </div>
          </div>
        </div>

        {/* Testimonials Carousel - Optimized */}
        <div className="relative">
          {/* Gradient Masks */}
          <div className="absolute top-0 bottom-0 left-0 z-20 w-24 pointer-events-none bg-gradient-to-r from-slate-50 via-slate-50/80 to-transparent"></div>
          <div className="absolute top-0 bottom-0 right-0 z-20 w-24 pointer-events-none bg-gradient-to-l from-slate-50 via-slate-50/80 to-transparent"></div>

          <div
            ref={trackRef}
            className="overflow-x-hidden scrollbar-hide"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
          >
            <div className="flex gap-8 pt-3 pb-8 testimonial-track-inner">
              {/* Render testimonials 2 times (reduced from 4 for better performance) */}
              {[...Array(2)].flatMap((_, setIndex) =>
                testimonials.map((testimonial, index) => (
                  <div
                    key={`${setIndex}-${index}`}
                    className="relative flex-shrink-0 overflow-hidden transition-all duration-500 transform border shadow-lg group w-96 bg-white/80 backdrop-blur-sm rounded-3xl hover:shadow-2xl hover:-translate-y-3 border-white/50"
                    onMouseEnter={() => setHoveredCard(`${setIndex}-${index}`)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    {/* Card content (same as before) */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${testimonial.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl`}></div>
                    
                    <div className="absolute flex items-center justify-center w-16 h-16 transition-transform duration-500 transform rounded-full shadow-lg -top-4 -right-4 bg-gradient-to-r from-blue-400 to-purple-500 rotate-12 group-hover:rotate-0">
                      <Quote className="text-white" size={24} />
                    </div>

                    <div className="relative z-10 p-8">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="relative">
                          <div className={`absolute inset-0 bg-gradient-to-r ${testimonial.gradient} rounded-full blur-md opacity-50 group-hover:opacity-80 transition-opacity duration-300`}></div>
                          <img
                            src={testimonial.image}
                            alt={testimonial.name}
                            className="relative object-cover w-16 h-16 transition-transform duration-300 transform border-white rounded-full shadow-lg border-3 group-hover:scale-110"
                            loading="lazy" // Add lazy loading
                          />
                          <div className="absolute flex items-center justify-center w-6 h-6 bg-green-500 border-2 border-white rounded-full -bottom-1 -right-1">
                            <Camera size={12} className="text-white" />
                          </div>
                        </div>
                        
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-800 transition-colors duration-300 group-hover:text-gray-900">
                            {testimonial.name}
                          </h3>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <MapPin size={14} className={`bg-gradient-to-r ${testimonial.gradient} bg-clip-text text-transparent`} />
                            <span className="font-medium">{testimonial.role}</span>
                          </div>
                        </div>

                        <button
                          onClick={() => toggleLike(`${setIndex}-${index}`)}
                          className={`p-2 rounded-full transition-all duration-300 transform hover:scale-110 ${
                            likedTestimonials.has(`${setIndex}-${index}`)
                              ? 'bg-red-100 text-red-500'
                              : 'bg-gray-100 text-gray-400 hover:bg-red-50 hover:text-red-400'
                          }`}
                        >
                          <Heart size={18} className={likedTestimonials.has(`${setIndex}-${index}`) ? 'fill-current' : ''} />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mb-4">
                        {renderStars(testimonial.stars)}
                        <div className={`px-3 py-1 bg-gradient-to-r ${testimonial.gradient} text-white text-xs font-semibold rounded-full shadow-sm`}>
                          {testimonial.location}
                        </div>
                      </div>

                      <p className="mb-6 text-sm leading-relaxed text-gray-700 line-clamp-4">
                        {testimonial.text}
                      </p>

                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-gray-500">
                          Verified Traveler ✓
                        </span>
                        <div className="flex items-center gap-2 text-xs text-gray-400">
                          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                          <span>Authentic Review</span>
                        </div>
                      </div>
                    </div>

                    <div className={`absolute inset-0 rounded-3xl border-2 border-transparent bg-gradient-to-r ${testimonial.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} style={{
                      mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                      maskComposite: 'xor',
                      WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                      WebkitMaskComposite: 'xor',
                      padding: '2px'
                    }}></div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Bottom CTA (same as before) */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 mb-8">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-gray-300"></div>
            <span className="font-medium text-gray-500">Share Your Story</span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-gray-300"></div>
          </div>
          
          <Link
            to="/review"
            className="relative inline-flex items-center gap-3 px-8 py-4 overflow-hidden text-lg font-bold text-white transition-all duration-300 transform rounded-full shadow-lg group bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 hover:shadow-xl hover:scale-105"
          >
            <div className="absolute inset-0 transition-transform duration-700 transform -translate-x-full -skew-x-12 bg-gradient-to-r from-white/20 to-transparent group-hover:translate-x-full"></div>
            <span className="relative z-10">Review Us!</span>
            <ArrowRight size={20} className="relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          
          <p className="mt-4 text-sm text-gray-500">
            Help others discover amazing experiences
          </p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialSlider;