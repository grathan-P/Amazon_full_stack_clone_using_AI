import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import HeroSlider from '../components/HeroSlider.jsx';
import CategoryGrid from '../components/CategoryGrid.jsx';
import FeaturedDeals from '../components/FeaturedDeals.jsx';
import PromoBanner from '../components/PromoBanner.jsx';
import PromotionalBanner from '../components/PromotionalBanner.jsx';
import ProductCard from '../components/ProductCard.jsx';
import api from '../services/api.js';
import { toast } from 'react-toastify';
import { useLanguage } from '../context/LanguageContext.jsx';

function HomePage() {
  const { t } = useLanguage();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    async function fetchCategories() {
      try {
        const response = await api.get('/categories');
        setCategories(response.data);
      } catch (err) {
        console.error('Error fetching categories:', err);
      }
    }
    fetchCategories();
  }, []);

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      setError(null);
      try {
        let url = '/products';
        if (selectedCategory !== 'all') {
          const category = categories.find((cat) => cat.slug === selectedCategory);
          if (!category) {
            setLoading(false);
            return;
          }
          url = `/products?category_id=${category.id}`;
        }

        const response = await api.get(url);
        setProducts(response.data);
      } catch (err) {
        setError('Failed to load products.');
        console.error('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, [selectedCategory, categories]);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Slider */}
      <HeroSlider />

      {/* Promo Banner */}
      <PromoBanner />

      {/* Category Grid */}
      <CategoryGrid />

      {/* Promotional Banner - New Year's Deals */}
      <div className="px-4 md:px-8 lg:px-12 py-6 max-w-7xl mx-auto">
        <PromotionalBanner
          title={t('home.make2026Title')}
          subtitle={t('home.newYearSubtitle')}
          bgColor="#CDFF00"
          textColor="text-gray-900"
          bgImage="https://images-eu.ssl-images-amazon.com/images/G/31/img24/Event/AmazonDay/GW/Teaser/Desktop/Untitled-design-2024-08-05T151429.305.jpg"
          linkText={t('home.shopNewYear')}
        />
      </div>

      {/* Featured Deals Section */}
      <FeaturedDeals />

      {/* Promotional Banner - Kitchen */}
      <div className="px-4 md:px-8 lg:px-12 py-6 max-w-7xl mx-auto">
        <PromotionalBanner
          title={t('home.kitchenTitle')}
          subtitle={t('home.kitchenSubtitle')}
          bgColor="#DA70D6"
          textColor="text-gray-900"
          linkText={t('home.shopKitchen')}
        />
      </div>

      {/* Promotional Banner - Toys */}
      <div className="px-4 md:px-8 lg:px-12 py-6 max-w-7xl mx-auto">
        <PromotionalBanner
          title={t('home.toysTitle')}
          subtitle={t('home.toysSubtitle')}
          bgColor="#A8E6CF"
          textColor="text-gray-900"
          linkText={t('home.shopToys')}
        />
      </div>

      {/* Promotional Banner - Gaming */}
      <div className="px-4 md:px-8 lg:px-12 py-6 max-w-7xl mx-auto">
        <PromotionalBanner
          title={t('home.gamingTitle')}
          subtitle={t('home.gamingSubtitle')}
          bgColor="#1a1a1a"
          textColor="text-white"
          bgImage="https://images-eu.ssl-images-amazon.com/images/G/31/img23/Electronics/GW/MDBP23/MDBP23-PC-Hero-1500x600_Jan-2024.jpg"
          linkText={t('home.browseGaming')}
        />
      </div>

      {/* All Products Section */}
      <div className="py-8 px-4 md:px-8 lg:px-12 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">{t('home.featuredProducts')}</h2>
            <Link
              to="/search"
              className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-semibold"
            >
              {t('home.viewAll')}
            </Link>
          </div>

          {selectedCategory !== 'all' && (
            <div className="mb-6">
              <label htmlFor="category-select" className="block text-gray-700 text-sm font-bold mb-2">
                {t('home.filterByCategory')}
              </label>
              <select
                id="category-select"
                className="shadow border border-gray-300 rounded py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="all">{t('home.allCategories')}</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {loading ? (
            <div className="text-center text-lg text-gray-600 py-12">
              <div className="inline-block">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              </div>
              <p className="mt-4">{t('home.loadingProducts')}</p>
            </div>
          ) : error ? (
            <div className="text-center text-red-600 text-lg py-12">{error}</div>
          ) : products.length === 0 ? (
            <div className="text-center text-gray-600 text-lg py-12">
              <p>{t('home.noProducts')}</p>
              <button
                onClick={() => setSelectedCategory('all')}
                className="mt-4 text-blue-600 hover:text-blue-800 hover:underline"
              >
                {t('home.viewAllProducts')}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default HomePage;
