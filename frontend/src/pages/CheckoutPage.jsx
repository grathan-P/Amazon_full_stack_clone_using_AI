import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../services/api.js';
import { clearCart } from '../redux/slices/cartSlice.js';

function CheckoutPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { session } = useSelector((state) => state.auth);
  const cartItems = useSelector((state) => state.cart.items);
  const [loading, setLoading] = useState(false);
  const [orderTotal, setOrderTotal] = useState(0);
  const [shippingAddress, setShippingAddress] = useState({
    street: '',
    city: '',
    state: '',
    zip: '',
    country: ''
  });

  useEffect(() => {
    if (!cartItems.length) {
      toast.warn('Your cart is empty. Please add items before checking out.');
      navigate('/cart');
      return;
    }

    const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    setOrderTotal(total);
  }, [cartItems, navigate]);

  const handleAddressChange = (e) => {
    setShippingAddress({ ...shippingAddress, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (!session) {
        toast.error('You must be logged in to place an order.');
        navigate('/auth');
        return;
      }

      const orderResponse = await api.post('/orders', {
        user_id: session.user.id,
        user_email: session.user.email,
        total_amount: parseFloat(orderTotal.toFixed(2)),
        status: 'processing',
        shipping_address: shippingAddress,
        created_at: new Date().toISOString()
      });

      const orderId = orderResponse.data.id;

      const orderItems = cartItems.map((item) => ({
        order_id: orderId,
        product_id: item.id,
        product_name: item.name,
        product_price: item.price,
        quantity: item.quantity,
        created_at: new Date().toISOString()
      }));

      await Promise.all(orderItems.map((item) => api.post('/order_items', item)));

      await api.post('/transactions', {
        order_id: orderId,
        user_id: session.user.id,
        amount: parseFloat(orderTotal.toFixed(2)),
        currency: 'USD',
        status: 'succeeded',
        payment_method: 'mock_card',
        transaction_ref: `mock_success_${Date.now()}`,
        created_at: new Date().toISOString()
      });

      dispatch(clearCart());
      toast.success('Order placed successfully! Redirecting...');
      navigate(`/order-success/${orderId}`);
    } catch (error) {
      toast.error('Failed to complete order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!orderTotal) return null;

  return (
    <div className="py-8 max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Checkout</h1>

      <form onSubmit={handlePlaceOrder}>
        <h2 className="text-xl font-semibold mb-4">Shipping Address</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label htmlFor="street" className="block text-sm font-medium text-gray-700">Street</label>
            <input type="text" id="street" name="street" value={shippingAddress.street} onChange={handleAddressChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
          </div>
          <div>
            <label htmlFor="city" className="block text-sm font-medium text-gray-700">City</label>
            <input type="text" id="city" name="city" value={shippingAddress.city} onChange={handleAddressChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
          </div>
          <div>
            <label htmlFor="state" className="block text-sm font-medium text-gray-700">State</label>
            <input type="text" id="state" name="state" value={shippingAddress.state} onChange={handleAddressChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
          </div>
          <div>
            <label htmlFor="zip" className="block text-sm font-medium text-gray-700">Zip Code</label>
            <input type="text" id="zip" name="zip" value={shippingAddress.zip} onChange={handleAddressChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="country" className="block text-sm font-medium text-gray-700">Country</label>
            <input type="text" id="country" name="country" value={shippingAddress.country} onChange={handleAddressChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
          </div>
        </div>

        <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
        <div className="flex justify-between items-center border-t border-b py-4 mb-6">
          <span className="text-lg font-bold">Total:</span>
          <span className="text-2xl font-bold">${orderTotal.toFixed(2)}</span>
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 px-6 rounded-md text-lg transition duration-300 ${
            loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-500 text-white hover:bg-green-600'
          }`}
        >
          {loading ? 'Processing...' : 'Place Order & Pay (Mock)'}
        </button>
      </form>
    </div>
  );
}

export default CheckoutPage;
