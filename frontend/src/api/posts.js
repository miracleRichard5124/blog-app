import axiosInstance from "./axiosInstance";

export const getPosts = () => axiosInstance.get("/api/pposts");
export const createPost = (data) => axiosInstance.post("/api/posts", data);
export const likePost = (postId) => axiosInstance.put(`/api/posts/like/${postId}`);
export const deletePost = (postId) => axiosInstance.delete(`/api/posts/${postId}`);