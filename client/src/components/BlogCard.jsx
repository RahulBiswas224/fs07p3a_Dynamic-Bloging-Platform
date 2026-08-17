import { Link } from 'react-router-dom';

const BlogCard = ({ blog }) => {
  // Helper function to strip HTML tags and get plain text for the preview
  const stripHtml = (html) => {
    if (!html) return '';
    const doc = new DOMParser().parseFromString(html, 'text/html');
    return doc.body.textContent || "";
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-300">
      <div className="p-6">
        <div className="flex items-center space-x-2 mb-4">
          <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider">
            {blog.tags?.[0] || 'Article'}
          </span>
          <span className="text-gray-400 text-xs">•</span>
          <span className="text-gray-500 text-xs">
            {new Date(blog.createdAt).toLocaleDateString('en-US', {
              month: 'short', day: 'numeric', year: 'numeric'
            })}
          </span>
        </div>
        
        <Link to={`/blog/${blog.slug || blog._id}`}>
          <h3 className="text-xl font-bold text-gray-900 mb-2 hover:text-indigo-600 transition-colors line-clamp-2">
            {blog.title}
          </h3>
        </Link>
        
        {/* Updated section: Strip HTML before slicing the text */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {blog.content 
            ? stripHtml(blog.content).substring(0, 150) + '...' 
            : blog.excerpt}
        </p>
        
        <div className="flex items-center mt-4">
          <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">
            {blog.author?.name?.charAt(0) || 'A'}
          </div>
          <span className="ml-3 text-sm font-medium text-gray-900">
            {blog.author?.name || 'Anonymous User'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;