import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import api from '../services/api.js';

function AdminProductUploadPage() {
  const navigate = useNavigate();
  const { session } = useSelector((state) => state.auth);
  const [productData, setProductData] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    category_id: '',
    image_urls: ''
  });
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (!session) {
      navigate('/auth');
      toast.warn('You need to be logged in to access admin pages.');
      return;
    }

    if (!session.user.is_admin) {
      toast.error('Access Denied: You are not an administrator.');
      navigate('/');
      return;
    }

    setIsAdmin(true);

    async function fetchCategories() {
      try {
        const response = await api.get('/categories');
        setCategories(response.data);
        if (response.data.length > 0) {
          setProductData((prev) => ({ ...prev, category_id: response.data[0].id }));
        }
      } catch (err) {
        toast.error('Error fetching categories.');
      }
    }

    fetchCategories();
  }, [session, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProductData({ ...productData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isAdmin) {
      toast.error('Access Denied: You are not an administrator.');
      return;
    }
    setLoading(true);

    try {
      const imageUrls = productData.image_urls
        .split(',')
        .map((url) => url.trim())
        .filter(Boolean);

      const slug = productData.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-*|-*$/g, '');

      await api.post('/products', {
        name: productData.name,
        slug: slug,
        description: productData.description,
        price: parseFloat(productData.price),
        stock: parseInt(productData.stock, 10),
        category_id: parseInt(productData.category_id, 10),
        image_url: imageUrls
      });

      toast.success('Product uploaded successfully!');
      setProductData({
        name: '',
        description: '',
        price: '',
        stock: '',
        category_id: categories[0]?.id || '',
        image_urls: ''
      });
    } catch (error) {
      toast.error('Product creation failed.');
    } finally {
      setLoading(false);
    }
  };

  if (!isAdmin) return <div className="text-center text-lg mt-8">Checking admin status...</div>;

  return (
    <div className="py-8 max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md">
      <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">Upload New Product</h1>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">Product Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={productData.name}
            onChange={handleChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="description" className="block text-gray-700 text-sm font-bold mb-2">Product Description</label>
          <textarea
            id="description"
            name="description"
            value={productData.description}
            onChange={handleChange}
            rows="4"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            required
          ></textarea>
        </div>
        <div className="mb-4">
          <label htmlFor="price" className="block text-gray-700 text-sm font-bold mb-2">Price</label>
          <input
            type="number"
            id="price"
            name="price"
            value={productData.price}
            onChange={handleChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            step="0.01"
            min="0"
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="stock" className="block text-gray-700 text-sm font-bold mb-2">Stock Quantity</label>
          <input
            type="number"
            id="stock"
            name="stock"
            value={productData.stock}
            onChange={handleChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            min="0"
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="category_id" className="block text-gray-700 text-sm font-bold mb-2">Category</label>
          <select
            id="category_id"
            name="category_id"
            value={productData.category_id}
            onChange={handleChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            required
          >
            <option value="">Select a Category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>
        <div className="mb-6">
          <label htmlFor="image_urls" className="block text-gray-700 text-sm font-bold mb-2">Image URLs (comma-separated)</label>
          <input
            type="text"
            id="image_urls"
            name="image_urls"
            value={productData.image_urls}
            onChange={handleChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            placeholder="https://example.com/1.jpg, https://example.com/2.jpg"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 px-6 rounded-md text-lg transition duration-300 ${
            loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-500 text-white hover:bg-blue-600'
          }`}
        >
          {loading ? 'Uploading Product...' : 'Upload Product'}
        </button>
      </form>
    </div>
  );
}

export default AdminProductUploadPage;
