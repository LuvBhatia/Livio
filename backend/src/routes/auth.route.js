import express from 'express';
import { login, logout, signup, onboard, forgotPassword, resetPassword } from '../controller/auth.controller.js';
import { protectRoute } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post("/signup",signup);

router.post("/login", login);

router.post("/logout", logout);// we use post t ologout as post is use to change server state and logout does that

router.post("/onboarding",protectRoute, onboard);

router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);

//checks if user is logged in
router.get("/me", protectRoute, (req, res) => {
    res.status(200).json({ success: true, user: req.user });
});

export default router;