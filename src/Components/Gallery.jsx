import { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Footer from '../Components/Footer.jsx';
import { Link } from 'react-router-dom';
import Header from './Header.jsx';


const Odyssey8Gallery = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000, easing: 'ease-in-out', once: true });

    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    if (menuToggle && navLinks) {
      menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('hidden');
      });
    }

    return () => {
      if (menuToggle && navLinks) {
        menuToggle.removeEventListener('click', () => {
          navLinks.classList.toggle('hidden');
        });
      }
    };
  }, []);

  const galleryItems = [
  { src: "../../images/Gallery/UK W1.jpg", alt: "Uttarakhand", title: "Uttarakhand", link: "/uttarakhand" },
  { src: "../../images/Gallery/Bali T1.jpeg", alt: "Bali", title: "Bali", link: "/bali" },
  { src: "../../images/Gallery/Kas T1.PNG", alt: "Kashmir", title: "Kashmir", link: "/gallery" },
  { src: "../../images/Gallery/Manali T1.jpg", alt: "Manali", title: "Manali", link: "/manali" },
  { src: "../../images/Gallery/Bali W1.jpeg", alt: "Bali", title: "Bali", link: "/bali" },
  { src: "../../images/Gallery/UK T1.JPG", alt: "Uttarakhand", title: "Uttarakhand", link: "/uttarakhand" },
  { src: "../../images/Gallery/Kas T2.PNG", alt: "Kashmir", title: "Kashmir", link: "/gallery" },
  { src: "../../images/Gallery/Manali T2.jpg", alt: "Manali", title: "Manali", link: "/manali" },
  { src: "../../images/Gallery/Bali T2.jpeg", alt: "Bali", title: "Bali", link: "/bali" },
  { src: "../../images/Gallery/UK T5.JPG", alt: "Uttarakhand", title: "Uttarakhand", link: "/uttarakhand" },
  { src: "../../images/Gallery/Kas W1.JPG", alt: "Kashmir", title: "Kashmir", link: "/gallery" },
  { src: "../../images/Gallery/Bali T3.jpeg", alt: "Bali", title: "Bali", link: "/bali" },
  { src: "../../images/Gallery/Manali T3.jpg", alt: "Manali", title: "Manali", link: "/manali" },
  { src: "../../images/Gallery/UK T6.JPG", alt: "Uttarakhand", title: "Uttarakhand", link: "/uttarakhand" },
  { src: "../../images/Gallery/Bali W2.jpeg", alt: "Bali", title: "Bali", link: "/bali" },
  { src: "../../images/Gallery/UK Mountain view.JPG", alt: "Uttarakhand", title: "Uttarakhand", link: "/uttarakhand" },
  { src: "../../images/Gallery/Bali T4.jpeg", alt: "Bali", title: "Bali", link: "/bali" },
  { src: "../../images/Gallery/UK 3.JPG", alt: "Uttarakhand", title: "Uttarakhand", link: "/uttarakhand" },
  { src: "../../images/Gallery/UK T7.JPG", alt: "Uttarakhand", title: "Uttarakhand", link: "/uttarakhand" },
  { src: "../../images/Gallery/UK T8.JPG", alt: "Uttarakhand", title: "Uttarakhand", link: "/uttarakhand" },
  { src: "../../images/Gallery/Uttarakhand Mountains.JPG", alt: "Uttarakhand", title: "Uttarakhand", link: "/uttarakhand" }
];


  return (
    <div className="bg-[#f0f0f0] font-['Inter']">
      
        <Header />
      {/* Hero Section */}
      <div className="relative min-h-screen overflow-hidden ">
        <div className="absolute inset-0 z-0">
          <video autoPlay loop muted playsInline className="object-cover w-full h-full">
            <source src="../../videos/lense.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <main className="container relative z-10 px-4 pt-20 mx-auto sm:pt-32">
          <div className="relative z-20 flex items-center justify-center h-full px-4 pt-24 text-center">
            <h1 className="font-mono font-semibold text-white text-7xl fade-in-up text-shadow-stroke">
              The world through our lens
            </h1>
          </div>
        </main>
      </div>


      {/* Gallery Section */}
      <section className="text-center bg-white">
        <h1 className="pt-10 mb-6 text-3xl font-bold md:text-4xl">GALLERY</h1>

        {/* Pinterest-like Masonry Layout */}
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 px-4 max-w-[1300px] mx-auto space-y-4 pb-10">
          {galleryItems.map((item, index) => (
            <div key={index} className="relative w-full overflow-hidden rounded-[20px]" data-aos="fade-up">
              <img
                src={item.src}
                alt={item.alt}
                className="w-full mb-4 object-cover rounded-[20px] hover:scale-105 transition-transform duration-300 ease-in-out cursor-pointer"
              />
              <div className="absolute inset-0 bg-black/50 text-white flex flex-col justify-center items-center opacity-0 transition-all duration-300 ease-in-out rounded-[20px] hover:opacity-100">
                <h2 className="text-xl font-semibold mb-2.5">{item.title}</h2>
                <Link
                    to={item.link}
                    className="px-5 py-2 bg-[#f4a51c] text-white rounded-lg font-semibold hover:bg-[#e08e00]"
                  >
                    Explore
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 768px) {
          .text-8xl {
            font-size: 2.5rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Odyssey8Gallery;