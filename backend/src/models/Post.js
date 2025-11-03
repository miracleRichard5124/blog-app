import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
  author: {type: mongoose.Schema.Types.ObjectId, ref: "User", required: true},
  title: {type: String, required: true},
  content: {type: String, required: true},
  imageUrl: {type: String, default: ""},
  tags: {type: [String], default: []},
  mentions: [{type: mongoose.Schema.Types.ObjectId, ref: "User"}],
  likes: [{type: mongoose.Schema.Types.ObjectId, ref: "User"}],
},{
  timestamps: true,
});

export default mongoose.model("Post", postSchema);