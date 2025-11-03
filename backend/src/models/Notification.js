import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema({
  user: {type: mongoose.Schema.Types.ObjectId, ref: "User", required: true},
  sender: {type: mongoose.Schema.Types.ObjectId, ref: "User"},
  message: {type: String, required: true},
  read: {type: Boolean, default: false},
  type: {type: String, enum: ["mention", "like", "comment"], default: "mention"},
},{
  timestamps: true,
})

export default mongoose.model("Notification", notificationSchema);