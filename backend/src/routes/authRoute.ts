import { Router } from "express";
import { Signup, Login, Logout } from "../controllers/authController";

const router = Router();

// Signup route
router.post('/signup', Signup);

// Login route
router.post('/login', Login);

// Logout route
router.post('/logout', Logout);

export default router;