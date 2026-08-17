// server/controllers/commentController.js
import Comment from '../models/Comment.js';

// @desc    Get comments for a blog
// @route   GET /DynamicBlogs/blogs/:id/comments
export const getComments = async (req, res, next) => {
  try {
    const comments = await Comment.find({ blog: req.params.id })
      .populate('author', 'name avatar')
      .sort({ createdAt: -1 }); // Newest first
    res.json(comments);
  } catch (error) { 
    next(error); 
  }
};

// @desc    Add a comment
// @route   POST /DynamicBlogs/blogs/:id/comments
export const addComment = async (req, res, next) => {
  try {
    const { text } = req.body;
    if (!text) {
      res.status(400);
      throw new Error('Comment text is required');
    }

    const comment = await Comment.create({
      blog: req.params.id,
      author: req.user._id,
      text
    });

    const populatedComment = await comment.populate('author', 'name avatar');
    res.status(201).json(populatedComment);
  } catch (error) { 
    next(error); 
  }
};

// @desc    Delete a comment
// @route   DELETE /DynamicBlogs/blogs/:id/comments/:commentId
export const deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.commentId);
    
    if (!comment) {
      res.status(404);
      throw new Error('Comment not found');
    }

    // Ensure the user deleting the comment is the author
    if (comment.author.toString() !== req.user._id.toString()) {
      res.status(401);
      throw new Error('Not authorized to delete this comment');
    }

    await comment.deleteOne();
    res.json({ message: 'Comment removed successfully' });
  } catch (error) { 
    next(error); 
  }
};