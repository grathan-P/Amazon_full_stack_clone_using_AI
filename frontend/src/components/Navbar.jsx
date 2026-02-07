import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../redux/slices/authSlice.js';
import { clearCart } from '../redux/slices/cartSlice.js';
import { toast } from 'react-toastify';
import { useLanguage } from '../context/LanguageContext.jsx';

function Navbar() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { session } = useSelector((state) => state.auth);
  const cartItems = useSelector((state) => state.cart.items);
  const [searchTerm, setSearchTerm] = useState('');
  const [cartItemCount, setCartItemCount] = useState(0);
  const [selectedLocation, setSelectedLocation] = useState('India');
  const { language, setLanguage, t } = useLanguage();
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const [showAccountDropdown, setShowAccountDropdown] = useState(false);
  const locationRef = useRef(null);
  const languageRef = useRef(null);
  const accountRef = useRef(null);

  const locations = ['United States', 'United Kingdom', 'Canada', 'India', 'Germany', 'France', 'Japan', 'Australia'];
  const languages = [
    { code: 'EN', label: 'English' },
    { code: 'HI', label: 'Hindi' }
  ];

  useEffect(() => {
    const count = cartItems.reduce((total, item) => total + item.quantity, 0);
    setCartItemCount(count);
  }, [cartItems]);

  // Handle click outside dropdowns
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (locationRef.current && !locationRef.current.contains(event.target)) {
        setShowLocationDropdown(false);
      }
      if (languageRef.current && !languageRef.current.contains(event.target)) {
        setShowLanguageDropdown(false);
      }
      if (accountRef.current && !accountRef.current.contains(event.target)) {
        setShowAccountDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('session');
    dispatch(logout());
    dispatch(clearCart());
    toast.success('Logged out successfully!');
    navigate('/');
    setShowAccountDropdown(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${searchTerm.trim()}`);
    }
  };

  return (
    <nav className="bg-gradient-to-b from-gray-900 to-gray-800 text-white">
      {/* Main Navbar */}
      <div className="px-4 py-3">
        <div className="max-w-7xl mx-auto flex justify-between items-center gap-4">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center hover:opacity-80 transition">
            <div className="text-2xl font-bold text-yellow-400">amazon</div>
            <span className="text-sm text-gray-400 ml-1">.clone</span>
          </Link>

          {/* Location Selector */}
          <div ref={locationRef} className="relative flex-shrink-0">
            <button
              onClick={() => setShowLocationDropdown(!showLocationDropdown)}
              className="flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-700 transition text-sm"
            >
              <div className="text-xs">
                <div className="text-gray-300">{t('navbar.deliverTo')}</div>
                <div className="font-semibold">{selectedLocation}</div>
              </div>
            </button>
            {showLocationDropdown && (
              <div className="absolute left-0 mt-1 bg-white text-gray-800 rounded shadow-lg w-48 z-50">
                <div className="p-3 border-b text-sm font-semibold">{t('navbar.chooseLocation')}</div>
                <div className="max-h-48 overflow-y-auto">
                  {locations.map((loc) => (
                    <button
                      key={loc}
                      onClick={() => {
                        setSelectedLocation(loc);
                        setShowLocationDropdown(false);
                      }}
                      className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
                    >
                      {loc}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex-grow flex items-center gap-2 bg-yellow-400 rounded px-2 py-1 max-w-2xl">
            <select className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-xs outline-none cursor-pointer">
              <option>{t('navbar.searchAll')}</option>
              <option>{t('navbar.searchProducts')}</option>
              <option>{t('navbar.searchCategories')}</option>
            </select>
            <input
              type="text"
              placeholder={t('navbar.searchPlaceholder')}
              className="flex-grow px-3 py-2 text-gray-900 outline-none text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button
              type="submit"
              className="bg-orange-500 hover:bg-orange-600 px-3 py-2 rounded transition flex items-center justify-center text-gray-800"
            >
              🔍
            </button>
          </form>

          {/* Language Selector */}
          <div ref={languageRef} className="relative flex-shrink-0">
            <button
              onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
              className="flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-700 transition text-sm"
            >
              🌐 {language}
            </button>
            {showLanguageDropdown && (
              <div className="absolute right-0 mt-1 bg-white text-gray-800 rounded shadow-lg w-24 z-50">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code);
                      setShowLanguageDropdown(false);
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
                  >
                    {lang.code}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Account Dropdown */}
          <div ref={accountRef} className="relative flex-shrink-0">
            <button
              onClick={() => setShowAccountDropdown(!showAccountDropdown)}
              className="flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-700 transition text-sm"
            >
              <div className="text-left">
                <div className="text-xs text-gray-300">
                  {t('navbar.hello')},{' '}
                  {session ? session.user.email.split('@')[0] : t('navbar.signIn')}
                </div>
                <div className="font-semibold">{t('navbar.accountLists')}</div>
              </div>
              <span className="text-xs">▼</span>
            </button>
            {showAccountDropdown && (
              <div className="absolute right-0 mt-1 bg-white text-gray-800 rounded shadow-lg w-48 z-50">
                {session ? (
                  <>
                    <Link
                      to="/profile"
                      onClick={() => setShowAccountDropdown(false)}
                      className="block px-4 py-2 hover:bg-gray-100 text-sm border-b"
                    >
                      👤 {t('navbar.yourProfile')}
                    </Link>
                    <Link
                      to="/orders"
                      onClick={() => setShowAccountDropdown(false)}
                      className="block px-4 py-2 hover:bg-gray-100 text-sm border-b"
                    >
                      📦 {t('navbar.yourOrders')}
                    </Link>
                    {session.user.isAdmin && (
                      <Link
                        to="/admin/products"
                        onClick={() => setShowAccountDropdown(false)}
                        className="block px-4 py-2 hover:bg-gray-100 text-sm border-b"
                      >
                        ⚙️ {t('navbar.adminPanel')}
                      </Link>
                    )}
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
                    >
                      🚪 {t('navbar.signOut')}
                    </button>
                  </>
                ) : (
                  <Link
                    to="/auth"
                    onClick={() => setShowAccountDropdown(false)}
                    className="block px-4 py-3 hover:bg-gray-100 text-sm text-center font-semibold border-b"
                  >
                    {t('navbar.signIn')}
                  </Link>
                )}
              </div>
            )}
          </div>

          {/* Returns & Orders */}
          <Link
            to={session ? '/orders' : '/auth'}
            className="flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-700 transition text-sm flex-shrink-0"
          >
            <div className="text-left">
              <div className="text-xs text-gray-300">{t('navbar.returns')}</div>
              <div className="font-semibold">{t('navbar.orders')}</div>
            </div>
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative flex items-center gap-1 px-3 py-2 rounded hover:bg-gray-700 transition text-sm flex-shrink-0"
          >
            <span className="text-2xl">🛒</span>
            <div className="flex flex-col">
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-orange-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                  {cartItemCount}
                </span>
              )}
              <span className="text-xs text-gray-300">{t('navbar.cart')}</span>
            </div>
          </Link>
        </div>
      </div>

      {/* Secondary Navigation */}
      <div className="bg-gray-700 px-4 py-2">
        <div className="max-w-7xl mx-auto flex items-center gap-6 text-sm">
          <button 
            onClick={() => navigate('/search')}
            className="flex items-center gap-1 hover:text-yellow-400 transition"
          >
            ☰ {t('navbar.all')}
          </button>
          <button 
            onClick={() => navigate('/search?category=Electronics')}
            className="hover:text-yellow-400 transition"
          >
            {t('navbar.electronics')}
          </button>
          <button 
            onClick={() => navigate('/search?category=Books')}
            className="hover:text-yellow-400 transition"
          >
            {t('navbar.books')}
          </button>
          <button 
            onClick={() => navigate('/search?category=Home & Kitchen')}
            className="hover:text-yellow-400 transition"
          >
            {t('navbar.homeKitchen')}
          </button>
          <button 
            onClick={() => navigate('/search?category=Apparel')}
            className="hover:text-yellow-400 transition"
          >
            {t('navbar.apparel')}
          </button>
          <button 
            onClick={() => navigate('/search?minDiscount=20')}
            className="hover:text-yellow-400 transition ml-auto"
          >
            🎉 {t('navbar.deals')}
          </button>
          {session?.user?.isAdmin && (
            <Link to="/admin/products" className="hover:text-yellow-400 transition font-semibold">{t('navbar.addProducts')}</Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
