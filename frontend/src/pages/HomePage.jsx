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

// Import product images from produtsimages folder
import p1 from '../../produtsimages/alex-lvrs-dKMueUuH5CQ-unsplash.jpg';
import p2 from '../../produtsimages/alex-lvrs-mTw_GePuRUE-unsplash.jpg';
import p3 from '../../produtsimages/alex-lvrs-WU7vuMbwcmk-unsplash.jpg';
import p4 from '../../produtsimages/alexander-rotker-l8p1aWZqHvE-unsplash.jpg';
import p5 from '../../produtsimages/alexandra-tran-_ieSbbgr3_I-unsplash.jpg';
import p6 from '../../produtsimages/anastasiya-badun-g5rnOVpNSaM-unsplash.jpg';
import p7 from '../../produtsimages/avery-evans-RkCvkHgfiqc-unsplash.jpg';
import p8 from '../../produtsimages/c-d-x-dBwadhWa-lI-unsplash.jpg';
import p9 from '../../produtsimages/c-d-x-PDX_a_82obo-unsplash.jpg';
import p10 from '../../produtsimages/curology-DGH1u80sZik-unsplash.jpg';
import p11 from '../../produtsimages/curology-j7pKVQrTUsM-unsplash.jpg';
import p12 from '../../produtsimages/curology-X1sIr53DhzA-unsplash.jpg';
import p13 from '../../produtsimages/daniel-korpai-hbTKIbuMmBI-unsplash.jpg';
import p14 from '../../produtsimages/daniel-romero-AgLMrojqjAM-unsplash.jpg';
import p15 from '../../produtsimages/daniel-storek-JM-qKEd1GMI-unsplash.jpg';
import p16 from '../../produtsimages/deanna-alys-6LBBOwkPzyQ-unsplash.jpg';
import p17 from '../../produtsimages/fernando-andrade-potCPE_Cw8A-unsplash.jpg';
import p18 from '../../produtsimages/francesca-grima-vwZo1zAYPws-unsplash.jpg';
import p19 from '../../produtsimages/giorgio-trovato-K62u25Jk6vo-unsplash.jpg';
import p20 from '../../produtsimages/harper-sunday-tBKYocAkzRU-unsplash.jpg';
import p21 from '../../produtsimages/hyunwon-jang-t8ueo1LnzEU-unsplash.jpg';
import p22 from '../../produtsimages/imani-bahati-LxVxPA1LOVM-unsplash.jpg';
import p23 from '../../produtsimages/irene-kredenets-KStSiM1UvPw-unsplash.jpg';
import p24 from '../../produtsimages/jakob-rosen-J5PcCH29t-w-unsplash.jpg';
import p25 from '../../produtsimages/jason-mavrommatis-K1uLEiqTQEA-unsplash.jpg';
import p26 from '../../produtsimages/julian-o-hayon-Bs-zngH79Ds-unsplash.jpg';
import p27 from '../../produtsimages/kadarius-seegars-b9KAwJRBXgw-unsplash.jpg';
import p28 from '../../produtsimages/kadarius-seegars-Mxy5gokl8mE-unsplash.jpg';
import p29 from '../../produtsimages/kiki-IZgx6GnODc0-unsplash.jpg';
import p30 from '../../produtsimages/laura-chouette-dcbz31jdsHA-unsplash.jpg';

const popularItems = [
  { id: 1, name: 'Tech Gadgets', image: p1, price: '$149.99' },
  { id: 2, name: 'Fashion Deals', image: p2, price: '$89.99' },
  { id: 3, name: 'Premium Accessories', image: p3, price: '$79.99' },
  { id: 4, name: 'Smart Home', image: p4, price: '$199.99' },
  { id: 5, name: 'Cleaning Tools', image: p5, price: '$44.99' },
  { id: 6, name: 'Home Storage', image: p6, price: '$59.99' },
  { id: 7, name: 'Decor & Accessories', image: p7, price: '$34.99' },
  { id: 8, name: 'Kitchen Essentials', image: p8, price: '$49.99' },
  { id: 9, name: 'Kitchen & Dining', image: p9, price: '$89.99' },
  { id: 10, name: 'Home Improvement', image: p10, price: '$69.99' },
];

const bestSellers = [
  { id: 1, name: 'Premium Jeans', image: p11, price: '$79.99' },
  { id: 2, name: 'Casual Shirt', image: p12, price: '$39.99' },
  { id: 3, name: 'Elegant Dress', image: p13, price: '$99.99' },
  { id: 4, name: 'Comfortable Shoes', image: p14, price: '$89.99' },
  { id: 5, name: 'Cookware & Pans', image: p15, price: '$249.99' },
  { id: 6, name: 'Coffee Maker', image: p16, price: '$129.99' },
  { id: 7, name: 'Kitchen Utensils', image: p17, price: '$59.99' },
  { id: 8, name: 'Dining & Serveware', image: p18, price: '$79.99' },
];

const gamingProducts = [
  { id: 1, name: 'Gaming Monitor', image: p19, price: '$399.99' },
  { id: 2, name: 'Gaming Keyboard', image: p20, price: '$129.99' },
  { id: 3, name: 'Gaming Mouse', image: p21, price: '$79.99' },
  { id: 4, name: 'Headsets & Audio', image: p22, price: '$149.99' },
  { id: 5, name: 'Gaming Laptop', image: p23, price: '$1299.99' },
  { id: 6, name: 'Mechanical Keyboard', image: p24, price: '$169.99' },
  { id: 7, name: 'Wireless Mouse', image: p25, price: '$89.99' },
  { id: 8, name: 'RGB Headphones', image: p26, price: '$199.99' },
];

const toyProducts = [
  { id: 1, name: 'Plush Toys', image: p27, price: '$29.99' },
  { id: 2, name: 'Ride-On Vehicles', image: p28, price: '$199.99' },
  { id: 3, name: 'Learning Toys', image: p29, price: '$34.99' },
  { id: 4, name: 'Construction Sets', image: p30, price: '$59.99' },
  { id: 5, name: 'Action Figures', image: p1, price: '$24.99' },
  { id: 6, name: 'Educational Games', image: p2, price: '$44.99' },
  { id: 7, name: 'Building Blocks', image: p3, price: '$39.99' },
  { id: 8, name: 'Outdoor Toys', image: p4, price: '$54.99' },
];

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

      {/* Popular Items Section */}
      <div className="py-8 px-4 md:px-8 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Popular items this season</h2>
          <div className="overflow-x-auto">
            <div className="flex gap-4 pb-4">
              {popularItems.map((item) => (
                <div key={item.id} className="flex-shrink-0 w-40 md:w-48 bg-white rounded-lg shadow-sm hover:shadow-md transition overflow-hidden">
                  <div className="aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
                    <img 
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover hover:scale-105 transition duration-300"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/200x200/F5F5F5/CCCCCC?text=Product';
                      }}
                    />
                  </div>
                  <div className="p-3">
                    <p className="text-xs text-gray-600 line-clamp-2 font-medium">{item.name}</p>
                    <p className="text-sm font-bold text-gray-900 mt-2">{item.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Promotional Banner - New Year's Deals */}
      <div className="px-4 md:px-8 lg:px-12 py-6 max-w-7xl mx-auto">
        <PromotionalBanner
          title={t('home.make2026Title')}
          subtitle={t('home.newYearSubtitle')}
          bgColor="#F5E6D3"
          textColor="text-gray-900"
          linkText={t('home.shopNewYear')}
        />
      </div>

      {/* Featured Deals Section */}
      <FeaturedDeals />

      {/* Best Sellers Sections */}
      <div className="py-8 px-4 md:px-8 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Best Sellers in Fashion</h2>
          <div className="overflow-x-auto">
            <div className="flex gap-4 pb-4">
              {bestSellers.map((item) => (
                <div key={item.id} className="flex-shrink-0 w-48 bg-white rounded-lg shadow-sm hover:shadow-md transition overflow-hidden border border-gray-200">
                  <div className="aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
                    <img 
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover hover:scale-105 transition duration-300"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/200x200/F5F5F5/CCCCCC?text=Product';
                      }}
                    />
                  </div>
                  <div className="p-3">
                    <p className="text-xs text-gray-600 line-clamp-2 font-medium">{item.name}</p>
                    <p className="text-sm font-bold text-gray-900 mt-2">{item.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Gaming Store */}
      <div className="py-8 px-4 md:px-8 lg:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Gaming Store - Upgrade your gear</h2>
          <div className="overflow-x-auto">
            <div className="flex gap-4 pb-4">
              {gamingProducts.map((item) => (
                <div key={item.id} className="flex-shrink-0 w-48 bg-white rounded-lg shadow-sm hover:shadow-md transition overflow-hidden border border-gray-200">
                  <div className="aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
                    <img 
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover hover:scale-105 transition duration-300"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/200x200/F5F5F5/CCCCCC?text=Product';
                      }}
                    />
                  </div>
                  <div className="p-3">
                    <p className="text-xs text-gray-600 line-clamp-2 font-medium">{item.name}</p>
                    <p className="text-sm font-bold text-gray-900 mt-2">{item.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Toys for Little Ones */}
      <div className="py-8 px-4 md:px-8 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Toys for little ones</h2>
          <div className="overflow-x-auto">
            <div className="flex gap-4 pb-4">
              {toyProducts.map((item) => (
                <div key={item.id} className="flex-shrink-0 w-48 bg-white rounded-lg shadow-sm hover:shadow-md transition overflow-hidden border border-gray-200">
                  <div className="aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
                    <img 
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover hover:scale-105 transition duration-300"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/200x200/F5F5F5/CCCCCC?text=Product';
                      }}
                    />
                  </div>
                  <div className="p-3">
                    <p className="text-xs text-gray-600 line-clamp-2 font-medium">{item.name}</p>
                    <p className="text-sm font-bold text-gray-900 mt-2">{item.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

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
