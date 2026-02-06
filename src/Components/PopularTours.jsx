import React, { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, MapPin, Clock, ArrowRight, Heart, Share2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const tours = [
  {
    title: "Manali Getaway",
    location: "Manali",
    duration: "5 Nights 6 Days",
    rating: 4.5,
    price: "INR 8,250 per pax",
    tag: "FEATURED",
    // image: "/images/manali.webp",
    image:"https://www.cleartrip.com/collections/wp-content/uploads/2018/12/Kalpa.jpg",
    gradient: "from-blue-500 to-purple-600",
    path:"/manali"
  },
  {
    title: "Bali Bliss",
    location: "Bali",
    duration: "6 Nights 7 Days",
    rating: 4.5,
    price: "INR 23,999 per pax",
    tag: "FEATURED",
    // image: "/images/balipic.webp",
    image: "https://media.timeout.com/images/106182485/750/562/image.jpg",
    gradient: "from-emerald-500 to-teal-600",
    path:"/bali"
  },
  {
    title: "Dubai Dreamscape",
    location: "Dubai",
    duration: "4 Nights 5 Days",
    rating: 4.8,
    price: "INR 34,500 per pax",
    tag: "FEATURED",
    // image: "/images/dubai.webp",
    image: "https://img.freepik.com/premium-photo/dubai-city-center-skyline-united-arab-emirates_1048944-19762004.jpg",
    gradient: "from-orange-500 to-red-600",
    path:"/dubai"
  },
  {
    title: "Vietnam Essence",
    location: "Vietnam",
    duration: "5 Nights 6 Days",
    rating: 4.6,
    price: "INR 20,750 per pax",
    tag: "FEATURED",
    // image: "/images/vitenam.webp",
    image: "https://c4.wallpaperflare.com/wallpaper/1000/692/1021/nature-landscape-sky-trees-lights-hd-wallpaper-preview.jpg",
    gradient: "from-green-500 to-emerald-600",
    path:"/vietnam"
  },
  {
    title: "Nainital Serenity",
    location: "Nainital",
    duration: "2 Nights 3 Days",
    rating: 4.5,
    price: "INR 6,499 per pax",
    tag: "FEATURED",
    // image: "/images/Nainital.webp",
    image: "https://media.istockphoto.com/id/1267723790/photo/beautiful-and-colourful-city-view-nainital-uttarakhand.jpg?s=612x612&w=0&k=20&c=nDVKK1Roj5Gd3nEy5iZ8MwZPja1CcTY1FhbX155zofQ=",
    gradient: "from-cyan-500 to-blue-600",
    path:"/nainital"
  },
  {
    title: "Leh Ladakh Expedition",
    location: "Leh Ladakh",
    duration: "6 Nights 7 Days",
    rating: 5,
    price: "INR 18,799 per pax",
    tag: "FEATURED",
    // image: "/images/ladhak.webp",
    image: "https://b2bzend.s3.ap-south-1.amazonaws.com/img/35/package/images/enchanting-ladakh-bike-tour_1673503044",
    gradient: "from-indigo-500 to-purple-600",
    path:"/ladhak"
  },
  {
    title: "Thailand Escape",
    location: "Thailand",
    duration: "4 Nights 5 Days",
    rating: 4.5,
    price: "INR 19,999 per pax",
    tag: "FEATURED",
    // image: "/images/thailand.webp",
    image: "https://wallpapercat.com/w/full/c/9/6/123431-3840x2160-desktop-4k-thailand-wallpaper-photo.jpg",
    gradient: "from-yellow-500 to-orange-600",
    path:"/thailand"
  },
  {
    title: "Uttarakhand Trails",
    location: "Uttarakhand",
    duration: "3 Nights 4 Days",
    rating: 4.3,
    price: "INR 8,499 per pax",
    tag: "FEATURED",
    // image: "/images/uk.webp",
    image: "https://t4.ftcdn.net/jpg/05/81/89/79/360_F_581897975_DLw9vTi0W52gbODjNdkPOap322Tnqs3M.jpg",
    gradient: "from-teal-500 to-cyan-600",
    path:"/uttarakhand"
  },
  {
    title: "Kashmir Reverie",
    location: "Kashmir",
    duration: "5 Nights 6 Days",
    rating: 4.9,
    price: "INR 16,499 per pax",
    tag: "FEATURED",
    // image: "/images/kashmir.webp",
    image: "https://media.istockphoto.com/id/485422676/photo/shikara-boats-on-dal-lake-srinagar.jpg?s=612x612&w=0&k=20&c=AnenqHTLf68PPJVtke7MoktZoQ4tLs8mXTvedeTSPOk=",
    gradient: "from-violet-500 to-purple-600",
    path:"/kashmir"
  }
];

const PopularTours = () => {
  const scrollRef = useRef();
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [likedTours, setLikedTours] = useState(new Set());

  const scroll = (offset) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: offset,
        behavior: 'smooth',
      });
    }
  };

  const handleScroll = () => {
    const el = scrollRef.current;
    if (el) {
      setCanScrollLeft(el.scrollLeft > 0);
      setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth);
    }
  };

  const toggleLike = (tourTitle) => {
    setLikedTours(prev => {
      const newSet = new Set(prev);
      if (newSet.has(tourTitle)) {
        newSet.delete(tourTitle);
      } else {
        newSet.add(tourTitle);
      }
      return newSet;
    });
  };

  useEffect(() => {
    handleScroll();
  }, []);

  const renderStars = (rating) => {
    const full = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    const stars = [];

    for (let i = 0; i < 5; i++) {
      if (i < full) {
        stars.push(<Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />);
      } else if (i === full && hasHalf) {
        stars.push(
          <div key={i} className="relative">
            <Star size={16} className="text-gray-300" />
            <div className="absolute inset-0 w-1/2 overflow-hidden">
              <Star size={16} className="text-yellow-400 fill-yellow-400" />
            </div>
          </div>
        );
      } else {
        stars.push(<Star key={i} size={16} className="text-gray-300" />);
      }
    }
    return <div className="flex items-center gap-1">{stars}</div>;
  };

  return (
    <section className="relative py-20 overflow-hidden bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Background Animation */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute rounded-full top-20 left-10 w-72 h-72 bg-gradient-to-r from-blue-200/30 to-purple-200/30 blur-3xl animate-pulse"></div>
        <div className="absolute rounded-full bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-pink-200/30 to-orange-200/30 blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="relative z-10 px-4 mx-auto max-w-7xl">
        {/* Header Section */}
        <div className="mb-16 text-center">
          <div className="inline-block">
            <p className="mb-4 text-4xl text-transparent font-script sm:text-5xl bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text animate-fade-in">
              Where Stories Begin
            </p>
            <h2 className="text-5xl font-black leading-tight text-transparent sm:text-6xl md:text-7xl bg-gradient-to-r from-gray-800 via-gray-900 to-black bg-clip-text">
              Popular Tours
            </h2>
            <div className="flex justify-center mt-6">
              <div className="w-24 h-1 rounded-full bg-gradient-to-r from-blue-500 to-purple-600"></div>
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex gap-4">
            <button
              onClick={() => scroll(-360)}
              disabled={!canScrollLeft}
              className={`group relative overflow-hidden text-gray-400 bg-white border-2 border-gray-200 rounded-full p-4 transition-all duration-300 shadow-lg hover:shadow-xl ${
                canScrollLeft 
                  ? 'hover:border-blue-500 hover:scale-110' 
                  : 'opacity-40 cursor-not-allowed'
              }`}
            >
              <ChevronLeft size={24} className={`transition-colors duration-300 ${canScrollLeft ? 'group-hover:text-blue-500' : 'text-gray-400'}`} />
              <div className="absolute inset-0 transition-opacity duration-300 rounded-full opacity-0 bg-gradient-to-r from-blue-500 to-purple-600 group-hover:opacity-10"></div>
            </button>
            
            <button
              onClick={() => scroll(360)}
              disabled={!canScrollRight}
              className={`group relative overflow-hidden text-gray-400 bg-white border-2 border-gray-200 rounded-full p-4 transition-all duration-300 shadow-lg hover:shadow-xl ${
                canScrollRight 
                  ? 'hover:border-blue-500 hover:scale-110' 
                  : 'opacity-40 cursor-not-allowed'
              }`}
            >
              <ChevronRight size={24} className={`transition-colors duration-300 ${canScrollRight ? 'group-hover:text-blue-500' : 'text-gray-400'}`} />
              <div className="absolute inset-0 transition-opacity duration-300 rounded-full opacity-0 bg-gradient-to-r from-blue-500 to-purple-600 group-hover:opacity-10"></div>
            </button>
          </div>
          
          <p className="font-medium text-gray-600">
            {tours.length} Amazing Destinations
          </p>
        </div>


        {/* Tours Container */}
        <div className="relative">
          {/* Fade Gradients */}
          {canScrollLeft && (
            <div className="absolute top-0 bottom-0 left-0 z-20 w-20 pointer-events-none bg-gradient-to-r from-white via-white/80 to-transparent"></div>
          )}
          {canScrollRight && (
            <div className="absolute top-0 bottom-0 right-0 z-20 w-20 pointer-events-none bg-gradient-to-l from-white via-white/80 to-transparent"></div>
          )}
          
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex gap-8 pt-3 pb-6 overflow-x-auto scroll-smooth scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            
            {tours.map((tour, index) => (
              <article
                key={tour.title}
                className="relative flex-shrink-0 overflow-hidden transition-all duration-500 transform bg-white shadow-lg group w-80 rounded-3xl hover:shadow-2xl hover:-translate-y-2"
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Card Background Glow */}
                <div className={`absolute inset-0 bg-gradient-to-r ${tour.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-3xl`}></div>
                
                {/* Image Container */}
                <div className="relative overflow-hidden rounded-t-3xl">
                  <img
                    src={tour.image}
                    alt={tour.title}
                    className="object-cover w-full h-56 transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Image Overlay */}
                  <div className="absolute inset-0 transition-opacity duration-300 opacity-0 bg-gradient-to-t from-black/50 via-transparent to-transparent group-hover:opacity-100"></div>
                  
                  {/* Featured Tag */}
                  <div className={`absolute top-4 left-4 px-3 py-1 bg-gradient-to-r ${tour.gradient} text-white text-xs font-bold rounded-full shadow-lg transform transition-transform duration-300 group-hover:scale-110`}>
                    {tour.tag}
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="absolute flex gap-2 transition-all duration-300 transform translate-y-2 opacity-0 top-4 right-4 group-hover:opacity-100 group-hover:translate-y-0">
                    <button
                      onClick={() => toggleLike(tour.title)}
                      className={`p-2 rounded-full backdrop-blur-sm transition-all duration-300 ${
                        likedTours.has(tour.title)
                          ? 'bg-red-500 text-white'
                          : 'bg-white/20 text-white hover:bg-white/30'
                      }`}
                    >
                      <Heart size={16} className={likedTours.has(tour.title) ? 'fill-current' : ''} />
                    </button>
                    <button className="p-2 text-white transition-all duration-300 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30">
                      <Share2 size={16} />
                    </button>
                  </div>
                  
                  {/* Rating Badge */}
                  <div className="absolute flex items-center gap-2 px-3 py-1 transition-transform duration-300 transform rounded-full bottom-4 left-4 bg-white/90 backdrop-blur-sm group-hover:scale-105">
                    {renderStars(tour.rating)}
                    <span className="text-sm font-semibold text-gray-800">{tour.rating}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="mb-2 text-xl font-bold text-gray-800 transition-colors duration-300 group-hover:text-gray-900">
                      {tour.title}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <MapPin size={16} className="text-blue-500" />
                        <span>{tour.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={16} className="text-green-500" />
                        <span>{tour.duration}</span>
                      </div>
                    </div>
                  </div>

                  {/* Price and CTA */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div>
                      <span className="text-2xl font-bold text-transparent bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text">
                        {tour.price.split(' ')[0]} {tour.price.split(' ')[1]}
                      </span>
                      <p className="text-xs text-gray-500">per person</p>
                    </div>
                    
                    <Link
                      to={tour.path}
                      className={`group/btn relative overflow-hidden bg-gradient-to-r ${tour.gradient} text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:shadow-lg  flex items-center gap-2`}
                    >
                      <span className="relative z-10">Explore</span>
                      <ArrowRight size={16} className="relative z-10 transition-transform duration-300 group-hover/btn:translate-x-1" />
                      <div className="absolute inset-0 transition-transform duration-300 origin-left transform scale-x-0 bg-white/20 group-hover/btn:scale-x-100"></div>
                    </Link>
                  </div>
                </div>

                {/* Hover Effect Border */}
                <div className={`absolute inset-0 rounded-3xl border-2 border-transparent bg-gradient-to-r ${tour.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} style={{
                  mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  maskComposite: 'xor',
                  WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  padding: '2px'
                }}></div>
              </article>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="mb-6 text-gray-600">Can't find what you're looking for?</p>
          <Link
            to="/package"
            className="inline-flex items-center gap-3 px-8 py-4 text-lg font-semibold text-white transition-all duration-300 transform rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 hover:shadow-xl hover:scale-105"
          >
            <span>Let's Plan Your Dream Trip</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
      
      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .font-script {
          font-family: 'Allura', cursive;
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
      `}</style>
    </section>
  );
};

export default PopularTours;