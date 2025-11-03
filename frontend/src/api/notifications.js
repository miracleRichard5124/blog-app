import axiosInstance from "./axiosInstance";

export const getNotifications = () => axiosInstance.get("api/notifications");
export const markAsRead = (id) => axiosInstance.put(`/api/notifications/${id}`);