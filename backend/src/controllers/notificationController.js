import Notification from "../models/Notification.js";

//Fetching All Notifications
export const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ user: req.user.id })
      .populate("sender", "name profileImageUrl")
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, notifications });
  } catch (error) {
    res
      .status(500)
      .json({
        success: false,
        message: "Server Error, error Fetching Notification.",
      });
  }
};

//Marking a Notification as READ
export const markAsRead = async (req, res) => {
  try {
    const updatedNotification = await Notification.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { read: true },
      { new: true }
    );

    if (!updatedNotification) {
      return res
        .status(404)
        .json({
          success: false,
          message: "Notification not found or access denied.",
        });
    }

    res
      .status(200)
      .json({ success: true, message: "Notification marked as read." });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Error updating notification." });
  }
};

//Deleting a Notification
export const deleteNotification = async (req, res) => {
  try {
        const notification = await Notification.findById(req.params.id);
        if (!notification) return res.status(404).json({ success: false, message: "Notification not found" });

        // Access Control check remains necessary here because you need the role
        if (notification.user.toString() !== req.user.id && req.user.role !== "admin") {
            return res.status(403).json({ success: false, message: "Access denied." });
        }
        
        await notification.deleteOne(); 
        
        res.status(200).json({ success: true, message: "Notification deleted successfully." });
    } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server error deleting notification." });
  }
};
