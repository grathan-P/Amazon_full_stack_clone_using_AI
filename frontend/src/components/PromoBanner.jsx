import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext.jsx';

function PromoBanner() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleLearnMore = () => {
    navigate('/search?minDiscount=20');
  };

  return (
    <div className="bg-white border-b border-gray-200 py-3 px-4 md:px-8 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 flex-wrap">
        <div className="flex-1 min-w-0">
          <p className="text-sm text-gray-800">
            🚚 <span className="font-semibold text-gray-900">{t('promo.freeShipping')}</span>
          </p>
        </div>
        <button
          onClick={handleLearnMore}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded text-sm font-semibold transition flex-shrink-0"
        >
          {t('promo.learnMore')}
        </button>
      </div>
    </div>
  );
}

export default PromoBanner;
