import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import api from '../services/api.js';

function OrdersPage() {
  const { session } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session) {
      navigate('/auth');
      return;
    }

    async function fetchOrders() {
      try {
        const response = await api.get(`/orders?user_id=${session.user.id}`);
        setOrders(response.data || []);
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, [session, navigate]);

  if (loading) {
    return <div className="text-center py-12">Loading orders...</div>;
  }

  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold mb-6">Your Orders</h1>

      {orders.length === 0 ? (
        <div className="bg-white p-8 rounded-lg shadow text-center">
          <p className="text-gray-600 mb-4">You haven't placed any orders yet.</p>
          <a href="/" className="text-blue-600 hover:underline">
            Continue Shopping
          </a>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold">Order #{order.id}</h3>
                  <p className="text-sm text-gray-600">{new Date(order.created_at || Date.now()).toLocaleDateString()}</p>
                </div>
                <span className={`px-4 py-2 rounded text-sm font-semibold ${
                  order.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {order.status || 'Pending'}
                </span>
              </div>
              <p className="text-xl font-bold text-gray-900 mb-2">
                ${(order.total_amount ?? order.total ?? 0).toFixed(2)}
              </p>
              <a
                href={`/order-success/${order.id}`}
                className="text-blue-600 hover:underline text-sm"
              >
                View Order Details
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrdersPage;
