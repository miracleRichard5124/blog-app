import express from "express";
import { register, login, updateProfile, uploadProfileImage } from "../controllers/authController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.put("/profile", verifyToken, uploadProfileImage, updateProfile);

export default router;