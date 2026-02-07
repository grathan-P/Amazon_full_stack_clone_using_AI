import React from 'react';
import { Link } from 'react-router-dom';

function PromotionalBanner({ title, subtitle, bgImage, bgColor, textColor = 'text-gray-900', linkText = 'See all deals' }) {
  return (
    <div
      className={`relative py-16 px-4 md:px-8 lg:px-12 rounded-lg overflow-hidden shadow-lg`}
      style={{
        backgroundColor: bgColor,
        backgroundImage: bgImage ? `url(${bgImage})` : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent"></div>

      {/* Content */}
      <div className="relative z-10 max-w-2xl">
        <h2 className={`text-3xl md:text-4xl font-bold ${textColor} mb-2`}>{title}</h2>
        {subtitle && <p className={`text-lg ${textColor} mb-6 opacity-90`}>{subtitle}</p>}
        <Link
          to="/search"
          className="inline-block bg-white hover:bg-gray-100 text-gray-900 px-6 py-3 rounded font-semibold transition"
        >
          {linkText} →
        </Link>
      </div>
    </div>
  );
}

export default PromotionalBanner;
