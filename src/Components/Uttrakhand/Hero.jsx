import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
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
        ease: 'power1.out',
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
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <video
          className="object-cover w-full h-full"
          src="https://res.cloudinary.com/dd6kfzjlh/video/upload/q_auto,f_auto/v1747544802/main_swybza.mp4"
          muted
          loop
          autoPlay
          playsInline
          preload="auto"
          poster='https://res.cloudinary.com/dd6kfzjlh/video/upload/q_auto,f_auto/v1747544802/main_swybza.jpg'
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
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
            ease: [0.22, 1, 0.36, 1],
          }}
          className="max-w-5xl mx-auto"
        >
          <h1 className="mb-4 font-serif text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
            Escape to
          </h1>

          <h2
            className="font-extrabold text-neutral-100 text-6xl sm:text-[5rem] md:text-[7rem] lg:text-[9rem] xl:text-[11rem] leading-none"
            style={{
              fontFamily: 'Ancizar Serif',
              fontWeight: 800,
              textShadow: '2px 2px 8px rgba(251, 191, 36, 0.9)',
              letterSpacing: '1px',
            }}
          >
            Uttarakhand
          </h2>

          <span className="block mt-4 text-xl text-teal-300 sm:text-2xl md:text-3xl lg:text-4xl">
            Devbhumi – Land of the Gods
          </span>

          <p className="max-w-2xl mx-auto my-6 text-sm sm:text-base md:text-lg text-white/90">
            Explore sacred temples, serene hill stations, majestic Himalayas, and the spiritual charm that makes Uttarakhand a divine retreat.
          </p>

        
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
