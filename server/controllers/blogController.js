// server/controllers/blogController.js
import Blog from '../models/Blog.js';

// @desc    Get all blogs (with pagination & search)
// @route   GET /DynamicBlogs/blogs
export const getBlogs = async (req, res, next) => {
  try {
    const pageSize = 10;
    const page = Number(req.query.pageNumber) || 1;
    const keyword = req.query.keyword
      ? { $text: { $search: req.query.keyword } }
      : {};

    const count = await Blog.countDocuments({ ...keyword, status: 'published' });
    const blogs = await Blog.find({ ...keyword, status: 'published' })
      .populate('author', 'name avatar')
      .sort({ createdAt: -1 })
      .limit(pageSize)
      .skip(pageSize * (page - 1));

    res.json({ blogs, page, pages: Math.ceil(count / pageSize) });
  } catch (error) { 
    next(error); 
  }
};

// @desc    Create a blog
// @route   POST /DynamicBlogs/blogs
export const createBlog = async (req, res, next) => {
  try {
    const { title, content, coverImage, tags, status } = req.body;
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now();

    const blog = new Blog({
      title, 
      slug, 
      content, 
      coverImage, 
      tags, 
      status,
      author: req.user._id, // Assumes auth middleware is attaching user to req
    });

    const createdBlog = await blog.save();
    res.status(201).json(createdBlog);
  } catch (error) { 
    next(error); 
  }
};


// @desc    Get logged in user's blogs
// @route   GET /DynamicBlogs/blogs/my-blogs
export const getUserBlogs = async (req, res, next) => {
  try {
    const blogs = await Blog.find({ author: req.user._id }).sort({ createdAt: -1 });
    res.json(blogs);
  } catch (error) { 
    next(error); 
  }
};

// @desc    Delete a blog
// @route   DELETE /DynamicBlogs/blogs/:id
export const deleteBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);
    
    if (!blog) {
      res.status(404);
      throw new Error('Blog not found');
    }

    // Security check: Make sure the logged-in user actually owns this blog
    if (blog.author.toString() !== req.user._id.toString()) {
      res.status(401);
      throw new Error('Not authorized to delete this blog');
    }

    await blog.deleteOne();
    res.json({ message: 'Blog removed successfully' });
  } catch (error) { 
    next(error); 
  }
};