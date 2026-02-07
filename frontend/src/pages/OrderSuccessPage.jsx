import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useDispatch } from 'react-redux';
import { clearCart } from '../redux/slices/cartSlice.js';
import api from '../services/api.js';

function OrderSuccessPage() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    async function fetchOrderDetails() {
      setLoading(true);
      setError(null);
      try {
        const [orderResponse, itemsResponse] = await Promise.all([
          api.get(`/orders/${orderId}`),
          api.get(`/order_items?order_id=${orderId}`)
        ]);

        setOrder(orderResponse.data);
        setItems(itemsResponse.data);
        dispatch(clearCart());
      } catch (err) {
        setError('Failed to load order details.');
        toast.error('Error fetching order details.');
      } finally {
        setLoading(false);
      }
    }

    if (orderId) {
      fetchOrderDetails();
    }
  }, [orderId, dispatch]);

  if (loading) return <div className="text-center text-lg mt-8">Loading order details...</div>;
  if (error) return <div className="text-center text-red-600 text-lg mt-8">Error: {error}</div>;
  if (!order) return <div className="text-center text-lg mt-8">Order not found.</div>;

  return (
    <div className="py-8 max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md text-center">
      <h1 className="text-4xl font-bold text-green-600 mb-4">Order Placed Successfully!</h1>
      <p className="text-xl text-gray-700 mb-6">Thank you for your purchase!</p>

      <div className="text-left border-t border-b py-6 mb-6">
        <h2 className="text-2xl font-semibold mb-4">Order Summary</h2>
        <p className="mb-2"><strong>Order ID:</strong> {order.id}</p>
        <p className="mb-2"><strong>Total Amount:</strong> ${order.total_amount.toFixed(2)}</p>
        <p className="mb-2"><strong>Status:</strong> {order.status}</p>
        <p className="mb-4"><strong>Order Date:</strong> {new Date(order.created_at).toLocaleDateString()}</p>

        <h3 className="text-xl font-semibold mb-3">Items:</h3>
        {items.map((item, index) => (
          <div key={index} className="flex justify-between items-center mb-2 text-gray-700">
            <span>{item.product_name} x {item.quantity}</span>
            <span>${(item.product_price * item.quantity).toFixed(2)}</span>
          </div>
        ))}

        <h3 className="text-xl font-semibold mt-4 mb-3">Shipping Address:</h3>
        {order.shipping_address && (
          <div className="text-gray-700">
            <p>{order.shipping_address.street}</p>
            <p>{order.shipping_address.city}, {order.shipping_address.state} {order.shipping_address.zip}</p>
            <p>{order.shipping_address.country}</p>
          </div>
        )}
      </div>

      <Link to="/" className="inline-block bg-blue-600 text-white py-3 px-6 rounded-md text-lg hover:bg-blue-700 transition duration-300">
        Continue Shopping
      </Link>
    </div>
  );
}

export default OrderSuccessPage;
