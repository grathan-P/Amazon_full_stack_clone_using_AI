import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../redux/slices/authSlice.js';
import { clearCart } from '../redux/slices/cartSlice.js';
import { toast } from 'react-toastify';
import api from '../services/api.js';

function ProfilePage() {
  const { session } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    full_name: '',
    email: ''
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);

  useEffect(() => {
    if (!session) {
      navigate('/auth');
      return;
    }

    setFormData({
      full_name: session.user.full_name || '',
      email: session.user.email || ''
    });

    async function fetchRecentOrders() {
      try {
        const response = await api.get(`/orders?user_id=${session.user.id}`);
        const sorted = [...(response.data || [])].sort(
          (a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0)
        );
        setRecentOrders(sorted.slice(0, 3));
      } catch (error) {
        console.error('Error fetching recent orders:', error);
      } finally {
        setOrdersLoading(false);
      }
    }

    fetchRecentOrders();
  }, [session, navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = () => {
    // For now, just toggle edit mode
    // In a real app, you would send this to the backend
    toast.success('Profile updated!');
    setEditMode(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('session');
    dispatch(logout());
    dispatch(clearCart());
    toast.success('Logged out successfully!');
    navigate('/');
  };

  return (
    <div className="py-8 max-w-2xl">
      <h1 className="text-3xl font-bold mb-8">Your Profile</h1>

      <div className="bg-white p-8 rounded-lg shadow-md">
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-4">Account Information</h2>

          {editMode ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleInputChange}
                  className="w-full shadow border rounded py-2 px-3 text-gray-700 focus:outline-none focus:shadow-outline"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full shadow border rounded py-2 px-3 text-gray-700 focus:outline-none focus:shadow-outline"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  onClick={handleSave}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded font-semibold transition"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setEditMode(false)}
                  className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-6 py-2 rounded font-semibold transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <p>
                <span className="font-semibold">Full Name:</span> {formData.full_name || 'Not provided'}
              </p>
              <p>
                <span className="font-semibold">Email:</span> {formData.email}
              </p>
              {session.user.is_admin && (
                <p>
                  <span className="font-semibold text-green-600">Admin Account</span>
                </p>
              )}

              <button
                onClick={() => setEditMode(true)}
                className="mt-4 bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-6 py-2 rounded font-semibold transition"
              >
                Edit Profile
              </button>
            </div>
          )}
        </div>

        <hr className="my-6" />

        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Recent Checkouts</h2>
            <a href="/orders" className="text-blue-600 hover:underline text-sm">
              View all
            </a>
          </div>

          {ordersLoading ? (
            <div className="text-sm text-gray-600">Loading recent orders...</div>
          ) : recentOrders.length === 0 ? (
            <div className="text-sm text-gray-600">No completed checkouts yet.</div>
          ) : (
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <div key={order.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">Order #{order.id}</p>
                      <p className="text-sm text-gray-600">
                        {new Date(order.created_at || Date.now()).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-900">
                        ${(order.total_amount ?? order.total ?? 0).toFixed(2)}
                      </p>
                      <p className="text-xs text-gray-600">
                        {order.status || 'Processing'}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-4">
          {session.user.is_admin && (
            <a
              href="/admin/upload"
              className="block bg-blue-600 hover:bg-blue-700 text-white text-center px-6 py-2 rounded font-semibold transition"
            >
              Manage Products
            </a>
          )}

          <button
            onClick={handleLogout}
            className="w-full bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded font-semibold transition"
          >
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
