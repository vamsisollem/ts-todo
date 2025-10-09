import { Request , Response  } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "../models/user";
import dotenv from "dotenv";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET as string;

// Register a new user
export const Signup = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(400).json({ error: 'User already exists' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = new User({ email, password: hashedPassword });
  await newUser.save();
  const user  = { id: newUser._id, email: newUser.email };
  const token = jwt.sign(user, JWT_SECRET, { expiresIn: '1h' });
  
  res.cookie('token', token, { httpOnly: true, sameSite: 'lax', secure: true });
  res.status(201).json({ message: 'User created', user });
};
 
// Login an existing user
export const Login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const user = await User.findOne({ email });
  if (!user || !await bcrypt.compare(password, user.password)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const userPayload = { id: user._id, email: user.email };
  const token = jwt.sign(userPayload, JWT_SECRET, { expiresIn: '1h' });
  
  res.cookie('token', token, { httpOnly: true, sameSite: 'lax', secure: true });
  res.json({ message: 'Login successful', user: userPayload });
};

// Logout a user
export const Logout = (req: Request, res: Response) => {
  res.clearCookie('token');
  res.json({ message: 'Logout successful' });
};