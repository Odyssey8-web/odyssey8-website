import { useEffect, useState, useRef } from 'react';

export const useLocomotiveScroll = (options = {}) => {
  const [scroll, setScroll] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    (async () => {
      try {
        const LocomotiveScroll = (await import('locomotive-scroll')).default;

        const scrollInstance = new LocomotiveScroll({
          el: containerRef.current,
          smooth: true,
          lerp: 0.06,
          smartphone: {
            smooth: true,
          },
          tablet: {
            smooth: true,
          },
          ...options,
        });

        setScroll(scrollInstance);

        return () => {
          if (scrollInstance) scrollInstance.destroy();
        };
      } catch (error) {
        console.error("Failed to initialize Locomotive Scroll:", error);
      }
    })();
  }, [options]);

  return { scroll, containerRef };
};