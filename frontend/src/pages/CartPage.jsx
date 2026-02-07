import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateQuantity, removeFromCart, clearCart } from '../redux/slices/cartSlice.js';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

function CartPage() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const { session } = useSelector((state) => state.auth);

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      toast.error('Quantity cannot be less than 1.');
      return;
    }
    dispatch(updateQuantity({ productId, quantity: newQuantity }));
  };

  const handleRemoveFromCart = (productId) => {
    dispatch(removeFromCart(productId));
    toast.info('Item removed from cart.');
  };

  const handleClearCart = () => {
    dispatch(clearCart());
    toast.info('Cart cleared.');
  };

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-8">
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-gray-600">Looks like you have not added anything to your cart yet.</p>
        <Link to="/" className="text-blue-600 hover:underline mt-4 inline-block">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Your Shopping Cart</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white p-6 rounded-lg shadow-md">
          {cartItems.map((item) => (
            <div key={item.id} className="flex items-center justify-between border-b pb-4 mb-4 last:border-b-0 last:pb-0 last:mb-0">
              <div className="flex items-center">
                <img
                  src={item.image_url?.[0] || 'https://via.placeholder.com/80'}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-md mr-4"
                />
                <div>
                  <Link to={`/product/${item.slug}`} className="text-lg font-semibold hover:underline">
                    {item.name}
                  </Link>
                  <p className="text-gray-700">${item.price.toFixed(2)}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center border rounded-md">
                  <button
                    onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                    className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-l-md"
                  >-</button>
                  <span className="px-3">{item.quantity}</span>
                  <button
                    onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                    className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-r-md"
                  >+</button>
                </div>
                <button
                  onClick={() => handleRemoveFromCart(item.id)}
                  className="text-red-600 hover:text-red-800"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <button
            onClick={handleClearCart}
            className="mt-4 text-blue-600 hover:underline"
          >
            Clear Cart
          </button>
        </div>

        <div className="md:col-span-1 bg-white p-6 rounded-lg shadow-md h-fit">
          <h2 className="text-xl font-bold mb-4">Order Summary</h2>
          <div className="flex justify-between mb-2">
            <span>Subtotal ({cartItems.reduce((acc, item) => acc + item.quantity, 0)} items):</span>
            <span className="font-semibold">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between mb-4 text-sm text-gray-600">
            <span>Shipping:</span>
            <span>Calculated at checkout</span>
          </div>
          <Link to={session ? '/checkout' : '/auth'} className="block w-full">
            <button
              className="bg-yellow-400 text-gray-800 py-3 px-6 rounded-md text-lg hover:bg-yellow-500 transition duration-300 w-full"
            >
              {session ? 'Proceed to Checkout' : 'Login to Checkout'}
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
