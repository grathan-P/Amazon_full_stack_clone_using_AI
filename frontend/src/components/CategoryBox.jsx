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
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition overflow-hidden h-full">
      <div className="p-4 md:p-5">
        <h3 className="text-base md:text-lg font-bold text-gray-900 mb-4">{title}</h3>

        {featured && items.length >= 4 ? (
          // 2x2 grid layout for featured categories
          <div className="grid grid-cols-2 gap-2 mb-4">
            {items.slice(0, 4).map((item, index) => (
              <div key={index} className="group cursor-pointer">
                <div
                  className="w-full aspect-square bg-gray-200 rounded overflow-hidden"
                  style={{
                    backgroundImage: `url(${item.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/300x300/E8E8E8/999999?text=Image';
                    }}
                  />
                </div>
                <p className="text-xs md:text-sm text-gray-700 mt-2 font-medium text-center line-clamp-2">
                  {item.name}
                </p>
              </div>
            ))}
          </div>
        ) : (
          // Single featured image
          items.length > 0 && (
            <div
              className="w-full aspect-auto bg-gray-200 rounded mb-4 cursor-pointer hover:opacity-90 transition"
              style={{
                backgroundImage: `url(${items[0].image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                minHeight: '220px'
              }}
              onClick={handleCategoryClick}
            >
              <img
                src={items[0].image}
                alt={items[0].name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/400x220/E8E8E8/999999?text=Image';
                }}
              />
            </div>
          )
        )}

        <button
          onClick={handleCategoryClick}
          className="text-blue-600 hover:text-blue-800 hover:underline text-xs md:text-sm font-semibold mt-3 inline-block transition-colors"
        >
          {featured && items.length >= 4 ? 'See all deals →' : t('category.seeAllDeals')}
        </button>
      </div>
    </div>
  );
}

export default CategoryBox;
