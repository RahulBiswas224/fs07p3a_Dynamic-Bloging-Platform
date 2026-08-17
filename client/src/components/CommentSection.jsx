// client/src/components/CommentSection.jsx
import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import toast from 'react-hot-toast';

const CommentSection = ({ blogId }) => {
  const { user } = useContext(AuthContext);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const { data } = await api.get(`/blogs/${blogId}/comments`);
        setComments(data);
      } catch (error) {
        toast.error('Failed to load comments');
      } finally {
        setLoading(false);
      }
    };
    fetchComments();
  }, [blogId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      const { data } = await api.post(`/blogs/${blogId}/comments`, { text: newComment });
      setComments([data, ...comments]); // Add new comment to the top of the list
      setNewComment('');
      toast.success('Comment added!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to post comment');
    }
  };

  const handleDelete = async (commentId) => {
    if (window.confirm('Delete this comment?')) {
      try {
        await api.delete(`/blogs/${blogId}/comments/${commentId}`);
        setComments(comments.filter(c => c._id !== commentId));
        toast.success('Comment deleted');
      } catch (error) {
        toast.error('Failed to delete comment');
      }
    }
  };

  if (loading) return <div className="text-gray-500 mt-8">Loading comments...</div>;

  return (
    <div className="mt-12 pt-8 border-t border-gray-200">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">Responses ({comments.length})</h3>

      {user ? (
        <form onSubmit={handleSubmit} className="mb-10">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
            rows="3"
            placeholder="What are your thoughts?"
            required
          ></textarea>
          <div className="flex justify-end mt-2">
            <button
              type="submit"
              className="bg-indigo-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
            >
              Respond
            </button>
          </div>
        </form>
      ) : (
        <div className="bg-gray-50 p-4 rounded-lg mb-10 text-center text-gray-600 border border-gray-200">
          Please <a href="/login" className="text-indigo-600 hover:underline font-medium">log in</a> to share your thoughts.
        </div>
      )}

      <div className="space-y-6">
        {comments.map((comment) => (
          <div key={comment._id} className="bg-gray-50 p-5 rounded-xl border border-gray-100">
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center space-x-3">
                <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-sm">
                  {comment.author?.name?.charAt(0) || 'U'}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{comment.author?.name}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(comment.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
              {user && user._id === comment.author?._id && (
                <button 
                  onClick={() => handleDelete(comment._id)}
                  className="text-red-500 hover:text-red-700 text-sm font-medium"
                >
                  Delete
                </button>
              )}
            </div>
            <p className="text-gray-700 text-sm leading-relaxed">{comment.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommentSection;