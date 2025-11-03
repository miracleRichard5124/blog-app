import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import multer from "multer";
import path from "path";
import fs from "fs/promises";

const profileStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/profiles");
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `user-${req.user.id}--${Date.now()}${ext}`);
  },
});

const profileUpload = multer({ storage: profileStorage });

export const uploadProfileImage = profileUpload.single("profileImage");

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required." });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({
          success: false,
          message: "Email already registered. Please use another email.",
        });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = new User({
      name,
      email,
      password: hashedPassword,
    });

    const newUser = await user.save();

    // Return success response
    return res.status(201).json({
      success: true,
      message: "User registered successfully.",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error creating user.",
      error: error.message,
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required." });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: "User doesn't exist." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid credentials." });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role, name: user.name },
      process.env.JWT_SECRET,
      { expiresIn: "30d" }
    );

    res.json({
      success: true,
      message: "Login Successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        country: user.country,
        profileImageUrl: user.profileImageUrl,
      },
    });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server Error logging in user." });
  }
};

export const updateProfile = async (req, res) => {
  const profileImagePath = req.file ? req.file.path : null;
  const userId = req.user.id;

  try {
    const updateFields = {};

    if (profileImagePath) {
      updateFields.profileImageUrl = profileImagePath;
    }

    const { name, country } = req.body;
    if (name) updateFields.name = name;
    if (country) updateFields.country = country;

    const user = await User.findById(userId);
    if (!user) {
      if (profileImagePath) await fs.unlink(profileImagePath);
      return res
        .status(404)
        .json({ success: false, message: "User not found." });
    }

    const oldImagePath = user.profileImageUrl;

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: updateFields },
      { new: true, runValidators: true }
    ).select("-password");

    if (updatedUser && profileImagePath && oldImagePath) {
      try {
        await fs.unlink(oldImagePath);
      } catch (error) {
        console.error(`Error deleting old profile image: ${oldImagePath}`, error);
      }
    }

    return res.json({success: true, message: "Profile updated successfully.", user: updatedUser})
  } catch (error) {
    if(profileImagePath){
      try{
        await fs.unlink(profileImagePath);
        console.log(`Successfully deleted orphan profile image: ${profileImagePath}`);
      }catch(fsErr){
        console.error(`Failed to delete orphan profile image: ${profileImagePath}`, fsErr);
      }
    } res.status(500).json({success: false, message: "Server error updating profile. ", error: error.message});
  }
};
