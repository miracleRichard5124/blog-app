import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {type: String, required: true, trim: true},
  email: {type: String, required: true, unique: true, lowercase: true},
  password: {type: String, required: true},
  role: {type: String, enum: ["admin", "user", "guest"], default: "user"},
  country: {type: String, default: "Unknown"},
  profileImageUrl: {type: String, default: ""},
  isBlocked: {type: Boolean, default: false},
},{
  timestamps: true
});

export default mongoose.model("User", userSchema);