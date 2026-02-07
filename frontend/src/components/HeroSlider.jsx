import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext.jsx';

function HeroSlider() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroImages = [
    {
      url: '/images/hero_box.jpg',
      title: t('hero.title1'),
      category: 'Gaming',
      link: '/search?category=Gaming'
    },
    {
      url: '/images/hero_box_2.jpg',
      title: t('hero.title2'),
      category: 'Electronics',
      link: '/search?category=Electronics'
    },
    {
      url: '/images/hero_box_3.jpg',
      title: t('hero.title3'),
      category: 'Kitchen',
      link: '/search?category=Home & Kitchen'
    },
    {
      url: '/images/hero_box_4.jpg',
      title: t('hero.title4'),
      category: 'Books',
      link: '/search?category=Books'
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
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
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
      <div className="absolute bottom-0 left-0 right-0 bg-white text-gray-800 text-center py-2 px-4 text-sm">
        <p>
          {t('hero.banner')}{' '}
          <button onClick={() => navigate('/search')} className="text-blue-600 hover:underline cursor-pointer bg-transparent border-0">
            {t('hero.bannerLink')}
          </button>
        </p>
      </div>
    </div>
  );
}

export default HeroSlider;
