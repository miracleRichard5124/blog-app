import express from "express";
import {createPost, getPosts, likePost, deletePost, upload} from "../controllers/postController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", verifyToken, upload.single('image'), createPost);
router.get("/", getPosts);
router.put("/like/:id", verifyToken, likePost);
router.delete("/:id", verifyToken, deletePost);

export default router;