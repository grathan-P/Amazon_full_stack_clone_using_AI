import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext.jsx';
import heroBox1 from '../../images/hero_box.jpg';
import heroBox2 from '../../images/hero_box_2.jpg';
import heroBox3 from '../../images/hero_box_3.jpg';
import heroBox4 from '../../images/hero_box_4.jpg';

function HeroSlider() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroImages = [
    {
      url: heroBox1,
      title: 'Get your game on',
      subtitle: '',
      textColor: 'text-white',
      bgOverlay: 'bg-gray-900/30',
      category: 'Gaming',
      link: '/search?category=Gaming'
    },
    {
      url: heroBox2,
      title: 'Shop for your home essentials',
      subtitle: '',
      textColor: 'text-black',
      bgOverlay: 'bg-white/20',
      category: 'Home',
      link: '/search?category=Home & Kitchen'
    },
    {
      url: heroBox3,
      title: 'New home arrivals under $50',
      subtitle: '',
      textColor: 'text-black',
      bgOverlay: 'bg-white/20',
      category: 'Home',
      link: '/search?category=Home & Kitchen'
    },
    {
      url: heroBox4,
      title: 'Shop Fashion for less',
      subtitle: '',
      textColor: 'text-black',
      bgOverlay: 'bg-white/20',
      category: 'Fashion',
      link: '/search?category=Apparel'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000); // Change slide every 5 seconds
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  };

  const handleSlideClick = () => {
    const currentImage = heroImages[currentSlide];
    navigate(currentImage.link);
  };

  return (
    <div className="relative w-full h-[360px] sm:h-[420px] md:h-[520px] lg:h-[600px] bg-gradient-to-b from-gray-100 to-gray-50 overflow-hidden">
      {/* Slides */}
      <div className="relative w-full h-full cursor-pointer" onClick={handleSlideClick}>
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute w-full h-full transition-opacity duration-500 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={image.url}
              alt={image.title}
              className="absolute inset-0 w-full h-full object-cover"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/1500x600/CCCCCC/333333?text=Slide';
              }}
            />
            <div className={`absolute inset-0 ${image.bgOverlay}`} />
            
            {/* Text Overlay */}
            <div className="absolute inset-0 flex items-center justify-start pl-6 sm:pl-12 md:pl-16 lg:pl-24">
              <div className="max-w-md">
                <h1 className={`text-3xl sm:text-4xl md:text-5xl font-bold ${image.textColor} mb-2 leading-tight`}>
                  {image.title}
                </h1>
                <p className={`text-lg sm:text-xl ${image.textColor} font-medium`}>
                  {image.subtitle}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          handlePrev();
        }}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-gray-800 rounded-full p-2 transition"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          handleNext();
        }}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-gray-800 rounded-full p-2 transition"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={(e) => {
              e.stopPropagation();
              setCurrentSlide(index);
            }}
            className={`w-3 h-3 rounded-full transition ${
              index === currentSlide ? 'bg-yellow-500' : 'bg-white/60 hover:bg-white/80'
            }`}
          />
        ))}
      </div>

      {/* Warning Banner */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/95 text-gray-800 text-center py-2 px-4 text-sm border-t border-gray-200">
        <p>
          You are on amazon.com. You can also shop on Amazon India for millions of products with fast local delivery.{' '}
          <button onClick={() => navigate('/search')} className="text-blue-600 hover:underline cursor-pointer bg-transparent border-0 font-semibold">
            Click here to go to amazon.in
          </button>
        </p>
      </div>
    </div>
  );
}

export default HeroSlider;
