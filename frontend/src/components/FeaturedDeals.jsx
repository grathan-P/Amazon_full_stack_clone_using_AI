import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api.js';
import { useLanguage } from '../context/LanguageContext.jsx';

function FeaturedDeals() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDeals() {
      try {
        // Fetch products and show top ones with images as deals
        const response = await api.get('/products');
        setDeals(response.data.slice(0, 8));
      } catch (error) {
        console.error('Error fetching deals:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchDeals();
  }, []);

  const handleDealClick = (deal) => {
    navigate(`/product/${deal.slug}`);
  };

  const handleSeeAll = () => {
    navigate('/search?minDiscount=10');
  };

  if (loading) {
    return <div className="text-center py-8">{t('featuredDeals.loading')}</div>;
  }

  return (
    <div className="py-8 px-4 md:px-8 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('featuredDeals.title')}</h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
          {deals.map((deal) => (
            <button
              key={deal.id}
              onClick={() => handleDealClick(deal)}
              className="group bg-white border border-gray-200 rounded shadow hover:shadow-lg transition overflow-hidden text-left w-full"
            >
              <div className="relative bg-gray-100 aspect-square overflow-hidden">
                <img
                  src={deal.image || ''}
                  alt={deal.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition"
                />
                {deal.discount > 0 && (
                  <div className="absolute top-2 right-2 bg-red-600 text-white px-2 py-1 rounded text-xs font-bold">
                    -{deal.discount}%
                  </div>
                )}
              </div>
              <div className="p-3">
                <h3 className="text-xs md:text-sm font-semibold text-gray-900 line-clamp-2 group-hover:text-blue-600">
                  {deal.name}
                </h3>
                <p className="text-xs text-gray-500 mt-1">{t('featuredDeals.limitedDeal')}</p>
                <p className="text-sm font-bold text-red-600 mt-2">${deal.price}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="text-center mt-8">
          <button
            onClick={handleSeeAll}
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded font-semibold transition"
          >
            {t('featuredDeals.seeAll')}
          </button>
        </div>
      </div>
    </div>
  );
}

export default FeaturedDeals;
