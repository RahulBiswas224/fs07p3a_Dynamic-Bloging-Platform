// server/controllers/likeController.js
import Blog from '../models/Blog.js';

// @desc    Toggle like on a blog
// @route   POST /DynamicBlogs/blogs/:id/like
export const toggleLike = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);
    
    if (!blog) {
      res.status(404);
      throw new Error('Blog not found');
    }

    // Check if the user has already liked the blog
    const isLiked = blog.likes.includes(req.user._id);

    if (isLiked) {
      // If liked, remove the user's ID from the array (Unlike)
      blog.likes.pull(req.user._id);
    } else {
      // If not liked, add the user's ID to the array (Like)
      blog.likes.push(req.user._id);
    }

    await blog.save();
    res.json({ likesCount: blog.likes.length, isLiked: !isLiked });
  } catch (error) { 
    next(error); 
  }
};