// server/routes/blogRoutes.js
import express from 'express';
import { getBlogs, createBlog, getUserBlogs, deleteBlog } from '../controllers/blogController.js';
import { toggleLike } from '../controllers/likeController.js';
import { getComments, addComment, deleteComment } from '../controllers/commentController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .get(getBlogs)
  .post(protect, createBlog);

router.route('/my-blogs')
  .get(protect, getUserBlogs);

router.route('/:id')
  .delete(protect, deleteBlog);

// --- NEW ENGAGEMENT ROUTES ---

// Likes
router.route('/:id/like').post(protect, toggleLike);

// Comments
router.route('/:id/comments')
  .get(getComments)
  .post(protect, addComment);

router.route('/:id/comments/:commentId')
  .delete(protect, deleteComment);

export default router;