// server/routes/authRoutes.js
import express from 'express';
import { loginUser, registerUser, logoutUser } from '../controllers/authController.js';
import rateLimit from 'express-rate-limit';

const router = express.Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // Limit each IP to 10 requests per windowMs
  message: 'Too many login attempts, please try again after 15 minutes'
});

router.post('/signup', registerUser);
router.post('/login', authLimiter, loginUser);
router.post('/logout', logoutUser);

export default router;