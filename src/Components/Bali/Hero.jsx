import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ChevronDown } from 'lucide-react';
import gsap from 'gsap';

const Hero = () => {
  const videoRef = useRef(null);
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  useEffect(() => {
    if (inView && videoRef.current) {
      videoRef.current.play();
      gsap.to(videoRef.current, {
        duration: 10,
        scale: 1.1,
        ease: "power1.out",
      });
    }
  }, [inView]);

  return (
    <section 
      id="hero" 
      ref={ref}
      className="relative h-screen overflow-hidden z-[1]" 
      data-scroll-section
    >
      <div className="absolute inset-0 w-full h-full overflow-hidden">
      <video
        className="object-cover w-full h-full"
        src="https://res.cloudinary.com/dd6kfzjlh/video/upload/v1748704926/260288_medium_b7jyyp_online-video-cutter.com_vtaphl.mp4"
        muted
        loop
        autoPlay
        playsInline
        preload="auto"
        poster="https://res.cloudinary.com/dd6kfzjlh/video/upload/v1748704926/260288_medium_b7jyyp_online-video-cutter.com_vtaphl.jpg"
      >
      </video>

        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div 
        className="relative flex flex-col items-center justify-center h-full px-4 text-center"
        data-scroll
        data-scroll-speed="-0.3"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 1.2, 
            delay: 0.5,
            ease: [0.22, 1, 0.36, 1]
          }}
          className="max-w-5xl mx-auto"
        >
        <h1 className="mb-6 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
          Escape to
        </h1>

        <h2
          className="font-extrabold text-neutral-100 text-8xl sm:text-[6rem] md:text-[8rem] lg:text-[10rem] xl:text-[12rem]"
          style={{
            fontFamily: "Ancizar Serif",
            fontWeight: 800,
            textShadow: "2px 2px 8px rgba(251, 191, 36, 0.9)",
            letterSpacing: "1px",
            lineHeight: 1,
          }}
        >
          Bali
        </h2>

        <span className="block mt-4 text-2xl text-teal-300 sm:text-3xl md:text-4xl lg:text-5xl">
          Island of the Gods
        </span>



          <p className="max-w-2xl mx-auto mb-8 text-lg md:text-xl text-white/90">
            Discover the paradise where lush jungles meet crystal waters, 
            ancient temples touch the sky, and every sunset tells a different story.
          </p>
          
         
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
