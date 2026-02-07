import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext.jsx';

function CategoryBox({ title, items, featured = false }) {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleCategoryClick = () => {
    const category = items[0]?.category || '';
    if (category) {
      navigate(`/search?category=${category}`);
    } else {
      navigate('/search');
    }
  };

  return (
    <div className="bg-white border border-gray-300 rounded shadow-md hover:shadow-lg transition overflow-hidden h-full">
      <div className="p-4 md:p-6">
        <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4">{title}</h3>

        {featured && items.length > 1 ? (
          // Multi-item grid layout
          <div className="grid grid-cols-2 gap-2 md:gap-3 mb-4">
            {items.map((item, index) => (
              <div key={index} className="group cursor-pointer">
                <div
                  className="w-full h-24 md:h-28 bg-gray-200 rounded overflow-hidden"
                  style={{
                    backgroundImage: `url(${item.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/200x200?text=Image';
                    }}
                  />
                </div>
                <p className="text-xs md:text-sm text-gray-700 mt-2 font-medium text-center line-clamp-2">
                  {item.name}
                </p>
                {item.price && (
                  <p className="text-xs text-gray-500 text-center">{item.price}</p>
                )}
              </div>
            ))}
          </div>
        ) : (
          // Single featured image
          items.length > 0 && (
            <div
              className="w-full h-48 md:h-56 bg-gray-200 rounded mb-4 cursor-pointer hover:opacity-90 transition"
              style={{
                backgroundImage: `url(${items[0].image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
              onClick={handleCategoryClick}
            >
              <img
                src={items[0].image}
                alt={items[0].name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/300x300?text=Image';
                }}
              />
            </div>
          )
        )}

        <button
          onClick={handleCategoryClick}
          className="text-blue-600 hover:text-blue-800 hover:underline text-sm md:text-base font-semibold mt-4 inline-block transition-colors"
        >
          {t('category.seeAllDeals')}
        </button>
      </div>
    </div>
  );
}

export default CategoryBox;
