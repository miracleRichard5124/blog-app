import Comment from "../models/Comment.js";
import Notification from "../models/Notification.js";
import Post from "../models/Post.js";

//Creating a Comment
export const addComment = async (req, res) => {
  try{
    const {content} = req.body;
    const postId = req.params.postId;

    const post = await Post.findById(postId);
    if(!post) return res.status(404).json({message: "Post not found."});
    
    if(!content) return res.status(400).json({success: false, message: "Comment content is required."})

      const comment = new Comment({
        post: postId,
        user: req.user.id,
        content,
      });

      if(req.user.id !== post.author.toString()){
        await Notification.create({
          user: post.author,
          sender: req.user.id,
          message: `${req.user.name} commented on your post`,
          type: "comment",
        });
      }

      await comment.save();
      res.status(201).json({success: true, message: "Comment added successfully.", comment});
  }catch(error){
    res.status(500).json({success: false, message: "Server error adding comment."});
  }
};

//Fetching Comments for a Particular Post
export const getComments = async (req, res) => {
  try{
    const comments = await Comment.find({post: req.params.postId}).populate("user", "name profileImageUrl").sort({createdAt: -1});

    res.status(200).json({success: true, comments});
  }catch(error){
    res.status(500).json({success: false, message: "Error fetching comments for this post."});
  }
}

//Deleting a comment
export const deleteComment = async (req, next) => {
  try{
    const comment = await Comment.findById(req.params.id);
    if(!comment) return res.status(404).json({success: false, message: "Comment not found."});

    if(comment.user.toString() !== req.user.id && req.user.role !== "admin"){
      return res.status(403).json({success: false, message: "Access denied. You can only delete your own comments."});
    }

    await comment.deleteOne();
    res.status(200).json({success: true, message: "Comment deleted successfully."});
  }catch(error){
    res.status(500).json({success: false, message: "Server error deleting comment."});
  }
}