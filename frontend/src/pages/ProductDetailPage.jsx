import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api.js';
import { addToCart } from '../redux/slices/cartSlice.js';
import { toast } from 'react-toastify';

function ProductDetailPage() {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchProduct() {
      setLoading(true);
      setError(null);
      try {
        const response = await api.get(`/products?slug=${slug}`);
        const item = response.data[0];
        if (!item) {
          setError('Product not found.');
        } else {
          setProduct(item);
        }
      } catch (err) {
        setError('Failed to load product.');
        toast.error('Error fetching product.');
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [slug]);

  const handleAddToCart = () => {
    if (product) {
      dispatch(addToCart(product));
      toast.success(`${product.name} added to cart!`);
    }
  };

  if (loading) return <div className="text-center text-lg mt-8">Loading product details...</div>;
  if (error) return <div className="text-center text-red-600 text-lg mt-8">Error: {error}</div>;
  if (!product) return <div className="text-center text-lg mt-8">Product not found.</div>;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md flex flex-col md:flex-row gap-8">
      <div className="md:w-1/2">
        <img
          src={product.image_url?.[0] || 'https://via.placeholder.com/400'}
          alt={product.name}
          className="w-full h-96 object-contain rounded-md"
        />
      </div>
      <div className="md:w-1/2">
        <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
        <p className="text-gray-600 text-lg mb-4">{product.description}</p>
        <p className="text-2xl font-bold text-gray-800 mb-4">${product.price.toFixed(2)}</p>
        <p className="text-gray-700 mb-4">
          Status: {product.stock > 0 ? (
            <span className="text-green-600">In Stock ({product.stock} available)</span>
          ) : (
            <span className="text-red-600">Out of Stock</span>
          )}
        </p>
        {product.stock > 0 ? (
          <button
            onClick={handleAddToCart}
            className="bg-yellow-400 text-gray-800 py-3 px-6 rounded-md text-lg hover:bg-yellow-500 transition duration-300"
          >
            Add to Cart
          </button>
        ) : (
          <button
            disabled
            className="bg-gray-300 text-gray-600 py-3 px-6 rounded-md text-lg cursor-not-allowed"
          >
            Out of Stock
          </button>
        )}
      </div>
    </div>
  );
}

export default ProductDetailPage;
