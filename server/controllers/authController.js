import User from '../models/User.js';
import generateTokens from '../utils/generateToken.js';

// @desc    Auth user & get token
// @route   POST /DynamicBlogs/auth/login
export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      generateTokens(res, user._id);
      res.json({ _id: user._id, name: user.name, email: user.email, role: user.role });
    } else {
      res.status(401);
      throw new Error('Invalid email or password');
    }
  } catch (error) { 
    console.error("LOGIN ERROR:", error);
    next(error); 
  }
};

// @desc    Register a new user
// @route   POST /DynamicBlogs/auth/signup
export const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const userExists = await User.findOne({ email });

    if (userExists) {
      res.status(400);
      throw new Error('User already exists');
    }

    const user = await User.create({ name, email, password });
    if (user) {
      generateTokens(res, user._id);
      res.status(201).json({ _id: user._id, name: user.name, email: user.email, role: user.role });
    } else {
      res.status(400);
      throw new Error('Invalid user data');
    }
  } catch (error) { 
    console.error("REGISTER ERROR:", error);
    next(error); 
  }
};

// @desc    Logout user / clear cookie
// @route   POST /DynamicBlogs/auth/logout
export const logoutUser = (req, res, next) => {
  try {
    res.cookie('jwt', '', { httpOnly: true, expires: new Date(0) });
    res.status(200).json({ message: 'Logged out successfully' });
  } catch (error) {
    console.error("LOGOUT ERROR:", error);
    next(error);
  }
};