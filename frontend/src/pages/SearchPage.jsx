import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import api from '../services/api.js';
import { useLanguage } from '../context/LanguageContext.jsx';

function SearchPage() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter states
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [minPrice, setMinPrice] = useState(parseFloat(searchParams.get('minPrice')) || 0);
  const [maxPrice, setMaxPrice] = useState(parseFloat(searchParams.get('maxPrice')) || 1000);
  const [minDiscount, setMinDiscount] = useState(parseFloat(searchParams.get('minDiscount')) || 0);
  const [inStockOnly, setInStockOnly] = useState(searchParams.get('inStock') === 'true');

  const searchQuery = searchParams.get('q') || '';

  // Fetch categories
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

  // Fetch all products
  useEffect(() => {
    async function fetchAllProducts() {
      setLoading(true);
      setError(null);
      try {
        let url = '/products';
        if (searchQuery) {
          url += `?name_like=${searchQuery}`;
        }

        const response = await api.get(url);
        setAllProducts(response.data);
      } catch (err) {
        setError('Failed to load products.');
        console.error('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchAllProducts();
  }, [searchQuery]);

  // Apply filters
  useEffect(() => {
    let filtered = allProducts;

    // Filter by category
    if (selectedCategory) {
      const cat = categories.find((c) => c.slug === selectedCategory);
      if (cat) {
        filtered = filtered.filter((p) => p.category_id === cat.id);
      }
    }

    // Filter by price range
    filtered = filtered.filter((p) => p.price >= minPrice && p.price <= maxPrice);

    // Filter by minimum discount
    filtered = filtered.filter((p) => (p.discount || 0) >= minDiscount);

    // Filter by stock
    if (inStockOnly) {
      filtered = filtered.filter((p) => p.stock > 0);
    }

    setProducts(filtered);
  }, [allProducts, selectedCategory, minPrice, maxPrice, minDiscount, inStockOnly, categories]);

  // Update URL with filter params
  const updateFilters = (newFilters) => {
    const params = new URLSearchParams();
    if (searchQuery) params.set('q', searchQuery);
    if (newFilters.category) params.set('category', newFilters.category);
    if (newFilters.minPrice) params.set('minPrice', newFilters.minPrice);
    if (newFilters.maxPrice) params.set('maxPrice', newFilters.maxPrice);
    if (newFilters.minDiscount) params.set('minDiscount', newFilters.minDiscount);
    if (newFilters.inStock) params.set('inStock', newFilters.inStock);
    
    setSearchParams(params);
  };

  const handleCategoryChange = (e) => {
    const category = e.target.value;
    setSelectedCategory(category);
    updateFilters({ category, minPrice, maxPrice, minDiscount, inStock: inStockOnly });
  };

  const handlePriceChange = (e, isMax = false) => {
    const value = parseFloat(e.target.value);
    if (isMax) {
      setMaxPrice(value);
      updateFilters({ category: selectedCategory, minPrice, maxPrice: value, minDiscount, inStock: inStockOnly });
    } else {
      setMinPrice(value);
      updateFilters({ category: selectedCategory, minPrice: value, maxPrice, minDiscount, inStock: inStockOnly });
    }
  };

  const handleDiscountChange = (e) => {
    const value = parseFloat(e.target.value);
    setMinDiscount(value);
    updateFilters({ category: selectedCategory, minPrice, maxPrice, minDiscount: value, inStock: inStockOnly });
  };

  const handleStockChange = (e) => {
    const isChecked = e.target.checked;
    setInStockOnly(isChecked);
    updateFilters({ category: selectedCategory, minPrice, maxPrice, minDiscount, inStock: isChecked });
  };

  const clearFilters = () => {
    setSelectedCategory('');
    setMinPrice(0);
    setMaxPrice(1000);
    setMinDiscount(0);
    setInStockOnly(false);
    setSearchParams(searchQuery ? { q: searchQuery } : {});
  };

  return (
    <div className="py-8 px-4 md:px-8 lg:px-12 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {searchQuery ? `Search Results for "${searchQuery}"` : 'Browse Products'}
        </h1>
        <p className="text-gray-600 mb-8">
          {loading ? 'Loading...' : `Found ${products.length} product${products.length !== 1 ? 's' : ''}`}
        </p>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
            <p className="mt-4 text-gray-600">Loading products...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <div className="bg-white p-6 rounded-lg shadow-md h-fit">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-gray-900">Filters</h2>
                <button
                  onClick={clearFilters}
                  className="text-sm text-blue-600 hover:text-blue-800 underline"
                >
                  Clear All
                </button>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-3">Category</label>
                <select
                  value={selectedCategory}
                  onChange={handleCategoryChange}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.slug}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range Filter */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-3">Price Range</label>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-gray-600">Min: ${minPrice.toFixed(2)}</label>
                    <input
                      type="range"
                      min="0"
                      max="500"
                      step="5"
                      value={minPrice}
                      onChange={(e) => handlePriceChange(e, false)}
                      className="w-full cursor-pointer"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-600">Max: ${maxPrice.toFixed(2)}</label>
                    <input
                      type="range"
                      min="0"
                      max="1000"
                      step="5"
                      value={maxPrice}
                      onChange={(e) => handlePriceChange(e, true)}
                      className="w-full cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* Discount Filter */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-3">Minimum Discount</label>
                <select
                  value={minDiscount}
                  onChange={handleDiscountChange}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="0">Any Discount</option>
                  <option value="10">10% or more</option>
                  <option value="20">20% or more</option>
                  <option value="30">30% or more</option>
                  <option value="50">50% or more</option>
                </select>
              </div>

              {/* Stock Filter */}
              <div className="mb-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={handleStockChange}
                    className="w-4 h-4 cursor-pointer"
                  />
                  <span className="text-sm font-semibold text-gray-700">In Stock Only</span>
                </label>
              </div>
            </div>

            {/* Products Grid */}
            <div className="md:col-span-3">
              {error ? (
                <div className="text-center py-12 text-red-600">{error}</div>
              ) : products.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-lg">
                  <p className="text-gray-600 text-lg mb-4">No products found matching your filters.</p>
                  {searchQuery && (
                    <p className="text-gray-500 mb-6">Try a different search term or adjust filters</p>
                  )}
                  <button
                    onClick={clearFilters}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded transition"
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchPage;
