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
           className="relative h-screen overflow-hidden z-[1] " 
           data-scroll-section
         >
           <div className="absolute inset-0 w-full h-full overflow-hidden">
             <video
               className="object-cover w-full h-full"
               src="https://res.cloudinary.com/dd6kfzjlh/video/upload/v1749497702/malaysia_pzzccm.mp4"
               muted
               loop
               autoPlay
               playsInline
               preload="auto"
             />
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
               <h1 className="mb-4 font-serif text-3xl font-bold leading-snug text-white sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
                 Escape to
               </h1>
     
               <h2
                 className="font-extrabold text-neutral-100 text-[clamp(4rem,10vw,12rem)] leading-none"
                 style={{
                   fontFamily: "Ancizar Serif",
                   fontWeight: 800,
                   textShadow: "2px 2px 8px rgba(251, 191, 36, 0.9)",
                   letterSpacing: "1px"
                 }}
               >
                 Malaysia
               </h2>
     
            <span className="block mt-4 text-2xl text-teal-300 sm:text-3xl md:text-4xl lg:text-5xl">
  Where Skyscrapers and Jungles Shake Hands
</span>
<p className="max-w-2xl mx-auto mb-8 text-lg md:text-xl text-white/90">
  From the neon pulse of Kuala Lumpur to Borneo’s wild orangutans,  
  where Chinese noodle stalls spice up Tamil spice markets,  
  and ancient rainforests hum with undiscovered secrets.  
</p>
               
              
             </motion.div>
           </div>
     
         </section> 
  );
};

export default Hero;
