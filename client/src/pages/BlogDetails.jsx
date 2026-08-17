// client/src/pages/BlogDetails.jsx
import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import CommentSection from '../components/CommentSection';
import api from '../services/api';
import toast from 'react-hot-toast';
import usePageTitle from '../hooks/usePageTitle';

const BlogDetails = () => {
  usePageTitle('BlogDetails');
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [likesCount, setLikesCount] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const { data } = await api.get('/blogs');
        const foundBlog = data.blogs.find(b => b._id === id || b.slug === id);
        
        if (foundBlog) {
          setBlog(foundBlog);
          setLikesCount(foundBlog.likes?.length || 0);
          // Check if the current logged-in user's ID is in the likes array
          if (user) {
            setIsLiked(foundBlog.likes?.includes(user._id));
          }
        } else {
          toast.error('Blog not found');
        }
      } catch (error) {
        toast.error('Failed to load blog details');
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [id, user]);

  const handleLike = async () => {
    if (!user) {
      return toast.error('You must be logged in to like a post');
    }
    
    // Optimistic UI update (makes the heart change instantly before server responds)
    setIsLiked(!isLiked);
    setLikesCount(isLiked ? likesCount - 1 : likesCount + 1);

    try {
      const { data } = await api.post(`/blogs/${blog._id}/like`);
      // Sync with actual server data just in case
      setLikesCount(data.likesCount);
      setIsLiked(data.isLiked);
    } catch (error) {
      // Revert if request fails
      setIsLiked(!isLiked);
      setLikesCount(isLiked ? likesCount + 1 : likesCount - 1);
      toast.error('Failed to like post');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!blog) return <div className="text-center py-20 text-2xl font-bold text-gray-700">Blog not found.</div>;

  return (
    <article className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100 mt-6">
      <header className="mb-10 text-center">
        <div className="flex justify-center items-center space-x-2 mb-6 text-sm font-medium text-indigo-600 uppercase tracking-widest">
          {blog.tags?.map((tag, index) => (
            <span key={index} className="bg-indigo-50 px-3 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
          {blog.title}
        </h1>
        <div className="flex items-center justify-center text-gray-600">
          <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold mr-3">
            {blog.author?.name?.charAt(0) || 'A'}
          </div>
          <div className="text-left">
            <p className="font-semibold text-gray-900">{blog.author?.name || 'Anonymous'}</p>
            <p className="text-sm text-gray-500">
              {new Date(blog.createdAt).toLocaleDateString('en-US', {
                month: 'long', day: 'numeric', year: 'numeric'
              })} • {Math.ceil(blog.content.length / 1000)} min read
            </p>
          </div>
        </div>
      </header>

      <div 
        className="prose prose-lg max-w-none text-gray-800 leading-relaxed mb-12"
        dangerouslySetInnerHTML={{ __html: blog.content }}
      />

      <div className="border-t border-gray-200 pt-8 mt-12 flex justify-between items-center">
        <button 
          onClick={handleLike}
          className={`flex items-center space-x-2 transition-colors ${isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'}`}
        >
          <span className="text-2xl">{isLiked ? '❤️' : '🤍'}</span>
          <span className="font-medium">{likesCount} Likes</span>
        </button>
        <Link to="/" className="text-indigo-600 font-medium hover:underline">
          &larr; Back to Home
        </Link>
      </div>

      {/* Render the new Comment Section here */}
      <CommentSection blogId={blog._id} />
    </article>
  );
};

export default BlogDetails;