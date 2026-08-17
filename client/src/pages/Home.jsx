// client/src/pages/Home.jsx
import { useState, useEffect } from 'react';
import BlogCard from '../components/BlogCard';
import api from '../services/api';
import toast from 'react-hot-toast';
import usePageTitle from '../hooks/usePageTitle';


const Home = () => {
  usePageTitle('Home');
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSearch, setActiveSearch] = useState('');

  const fetchBlogs = async (keyword = '') => {
    setLoading(true);
    try {
      const { data } = await api.get(`/blogs?keyword=${keyword}`);
      setBlogs(data.blogs || []);
    } catch (error) {
      toast.error('Failed to load blogs');
      setBlogs([]);
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchBlogs();
  }, []);

  // Handle Search Submission
  const handleSearch = (e) => {
    e.preventDefault();
    setActiveSearch(searchQuery);
    fetchBlogs(searchQuery);
  };

  const clearSearch = () => {
    setSearchQuery('');
    setActiveSearch('');
    fetchBlogs('');
  };

  return (
    <div className="max-w-6xl mx-auto">
      <section className="py-20 text-center bg-white rounded-2xl shadow-sm border border-gray-100 mb-12 px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
          Write, Read, and Connect.
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
          Discover stories, thinking, and expertise from writers on any topic. A dynamic platform built for modern creators.
        </p>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="max-w-xl mx-auto relative flex items-center">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for articles, topics, or tags..."
            className="w-full pl-5 pr-32 py-4 rounded-full border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none shadow-sm transition-all"
          />
          <button 
            type="submit"
            className="absolute right-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-full transition-colors"
          >
            Search
          </button>
        </form>
      </section>

      <section>
        <div className="flex justify-between items-end mb-8 border-b pb-2">
          <h2 className="text-2xl font-bold text-gray-900">
            {activeSearch ? `Search Results for "${activeSearch}"` : 'Latest Publications'}
          </h2>
          {activeSearch && (
            <button onClick={clearSearch} className="text-sm text-indigo-600 hover:underline mb-1">
              Clear search &times;
            </button>
          )}
        </div>

        {loading ? (
          <div className="flex justify-center py-10">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          </div>
        ) : blogs.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-gray-100">
            <p className="text-xl text-gray-500">No stories found matching your criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <BlogCard key={blog._id} blog={blog} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;