import Post from "../models/Post.js";
import Notification from "../models/Notification.js";
import multer from "multer";
import path from "path";
import fs from "fs/promises";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/posts/');
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + ext);
  }
});

export const upload = multer({storage: storage});

//Create A Post
export const createPost = async (req, res) => {
  try{
    const  imageUrl = req.file?req.file.path : "";
    const {title, content, tags, mentions} = req.body;

    if(!title){
      return res.status(400).json({success: false, message: "Title is required."});
    }

    if(!content){
      return res.status(400).json({success: false, message: "Content is required."});
    }

    const post = new Post({
      author: req.user.id,
      title,
      content,
      imageUrl: imageUrl || "",
      tags: tags ? JSON.parse(tags) : [],
      mentions: mentions || [],
    });


    if(mentions && mentions.length > 0){
      for(const userId of mentions){
        await Notification.create({
          user: userId,
          sender: req.user.id,
          message: `${req.user.name} mentioned you in a post.`,
          type: "mention",
        })
      }
    }

    const newPost = await post.save();
    return res.status(201).json({success: true, message: "Post created successfully.", post: newPost});
  }catch(error){
    if(imageUrl){
      try{
        await fs.unlink(imageUrl);
        console.log(`Successfully deleted orphan file: ${imageUrl}`);
      }catch(fsErr){
        console.error(`Failed to delete orphan file: ${imageUrl}`, fsErr);
      }
    }
    res.status(500).json({success: false, message: "Error creating post: " + error.message});
  }
};

//Fetch All Posts
export const getPosts = async (req, res) => {
  try{
    const posts = await Post.find().populate("author", "name profileImageUrl").sort({createdAt: -1});
    res.status(200).json({success: true, posts});
  }catch(error){
    res.status(500).json({success: false, message: "Error fetching posts: " + error.message});
  }
};

//Like A Post
export const likePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found." });

    const userId = req.user.id;
    const hasLiked = post.likes.includes(userId);

    if (hasLiked) {
      // Unlike
      post.likes.pull(userId);
    } else {
      // Like
      post.likes.push(userId);

      // Create a notification for the post author (if not liking own post)
      if (userId !== post.author.toString()) {
        await Notification.create({
          user: post.author,
          sender: userId,
          message: `${req.user.name} liked your post.`,
          type: "like",
        });
      }
    }

    await post.save();
    res.status(200).json({ success: true, likes: post.likes.length });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error liking post: " + error.message});
  }
}

export const deletePost = async (req, res) => {
  try{
    const post = await Post.findById(req.params.id);
    if(!post) return res.status(404).json({success: false, message: "Post not found."});

    if(post.author.toString() !== req.user.id && req.user.role !== "admin"){
      return res.status(403).json({success: false, message: "Not Authorized to delete post."});
    }

    await post.deleteOne();
    res.status(200).json({success: true, message: "Post deleted successfully."});
  }catch(error){
    res.status(500).json({success: false, message: "Error deleting Post: " + error.message})
  }
}