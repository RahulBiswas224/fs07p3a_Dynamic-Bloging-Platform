// client/src/pages/Dashboard.jsx
import { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';
import usePageTitle from '../hooks/usePageTitle';

const Dashboard = () => {
  usePageTitle('Dashboard');
  const { user } = useContext(AuthContext);
  const [myBlogs, setMyBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch the user's blogs when the dashboard loads
  useEffect(() => {
    const fetchMyBlogs = async () => {
      try {
        const { data } = await api.get('/blogs/my-blogs');
        setMyBlogs(data);
      } catch (error) {
        toast.error('Failed to load your stories');
      } finally {
        setLoading(false);
      }
    };
    fetchMyBlogs();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this story? This cannot be undone.')) {
      try {
        await api.delete(`/blogs/${id}`);
        // Remove the deleted blog from the UI without reloading the page
        setMyBlogs(myBlogs.filter((blog) => blog._id !== id));
        toast.success('Story deleted');
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to delete story');
      }
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back, {user?.name || 'Creator'}</p>
        </div>
        <Link 
          to="/editor" 
          className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-sm"
        >
          + Write New Story
        </Link>
      </header>

      {loading ? (
        <div className="flex justify-center py-10">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
        </div>
      ) : myBlogs.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
          <div className="text-gray-400 mb-4 text-5xl">📄</div>
          <h3 className="text-lg font-medium text-gray-900">No stories yet</h3>
          <p className="text-gray-500 mt-1 mb-6">You haven't written any blogs yet. Start writing to share your thoughts.</p>
          <Link to="/editor" className="text-indigo-600 font-medium hover:underline">
            Create your first post &rarr;
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <ul className="divide-y divide-gray-200">
            {myBlogs.map((blog) => (
              <li key={blog._id} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div>
                  <Link to={`/blog/${blog.slug || blog._id}`} className="text-lg font-semibold text-gray-900 hover:text-indigo-600">
                    {blog.title}
                  </Link>
                  <div className="flex text-sm text-gray-500 mt-1 space-x-4">
                    <span>Published: {new Date(blog.createdAt).toLocaleDateString()}</span>
                    <span>{blog.views || 0} Views</span>
                  </div>
                </div>
                <div className="flex space-x-3">
                  <Link 
                    to={`/blog/${blog.slug || blog._id}`}
                    className="text-gray-600 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-md text-sm font-medium transition-colors"
                  >
                    View
                  </Link>
                  <button 
                    onClick={() => handleDelete(blog._id)}
                    className="text-red-600 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-md text-sm font-medium transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Dashboard;