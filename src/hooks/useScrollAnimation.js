import { useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import { useAnimation } from 'framer-motion';

export const useScrollAnimation = (options = {}) => {
  const {
    threshold = 0.1,
    triggerOnce = true,
    delay = 0,
    type = 'fadeIn',
  } = options;

  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold,
    triggerOnce,
  });

  useEffect(() => {
    if (!inView) return;

    const animations = {
      fadeIn: {
        opacity: 1,
        transition: { duration: 0.8, delay }
      },
      slideUp: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }
      },
      scaleUp: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }
      },
      staggered: {
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.6,
          ease: [0.22, 1, 0.36, 1],
          delay,
          staggerChildren: 0.1,
          delayChildren: delay,
        }
      }
    };

    controls.start(animations[type]);
  }, [inView, controls, delay, type]);

  return [ref, controls];
};