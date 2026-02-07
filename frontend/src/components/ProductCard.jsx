import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice.js';
import { toast } from 'react-toastify';

function ProductCard({ product }) {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    toast.success(`${product.name} added to cart!`);
  };

  const imageUrl = product.image || product.image_url?.[0] || 'https://via.placeholder.com/300x300?text=No+Image';
  const originalPrice = product.discount ? (product.price / (1 - product.discount / 100)).toFixed(2) : product.price;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col justify-between hover:shadow-lg transition-shadow duration-300 border border-gray-200">
      <Link to={`/product/${product.slug}`} className="flex-shrink-0">
        <div className="relative bg-gray-100 aspect-square overflow-hidden group">
          <img
            src={imageUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/300x300?text=No+Image';
            }}
          />
          {product.discount > 0 && (
            <div className="absolute top-2 right-2 bg-red-600 text-white px-2 py-1 rounded text-xs font-bold">
              -{product.discount}%
            </div>
          )}
        </div>
      </Link>

      <div className="p-4 flex flex-col flex-grow">
        <Link to={`/product/${product.slug}`} className="flex-grow">
          <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
        </Link>

        <div className="mt-3 mb-3">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-gray-900">${product.price.toFixed(2)}</span>
            {product.discount > 0 && (
              <span className="text-sm text-gray-500 line-through">${originalPrice}</span>
            )}
          </div>
          {product.discount > 0 && (
            <p className="text-xs text-orange-600 font-semibold mt-1">
              {product.discount}% off
            </p>
          )}
        </div>

        {product.stock > 0 ? (
          <>
            <p className="text-xs text-gray-600 mb-3">
              {product.stock > 10 ? (
                <span className="text-green-600 font-semibold">In stock • Free shipping</span>
              ) : (
                <span className="text-orange-600 font-semibold">Only {product.stock} left</span>
              )}
            </p>
            <button
              onClick={handleAddToCart}
              className="bg-yellow-400 text-gray-900 py-2 px-4 rounded-md hover:bg-yellow-500 transition duration-300 font-semibold text-sm w-full"
            >
              Add to Cart
            </button>
          </>
        ) : (
          <span className="text-red-500 font-semibold text-sm py-2">Out of Stock</span>
        )}
      </div>
    </div>
  );
}

export default ProductCard;
