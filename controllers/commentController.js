// backend/controllers/commentController.js
import Comment from "../models/Comment.js";

// ➤ GET comments for a specific book
export const getCommentsByBook = async (req, res) => {
  try {
    const comments = await Comment.find({ book: req.params.bookId }).populate("user", "name");
    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: "Error fetching comments", error });
  }
};

// ➤ POST add a new comment
export const addComment = async (req, res) => {
  try {
    const newComment = new Comment(req.body);
    const savedComment = await newComment.save();
    res.status(201).json(savedComment);
  } catch (error) {
    res.status(400).json({ message: "Error adding comment", error });
  }
};

// ➤ DELETE a comment
export const deleteComment = async (req, res) => {
  try {
    const deletedComment = await Comment.findByIdAndDelete(req.params.id);
    if (!deletedComment)
      return res.status(404).json({ message: "Comment not found" });
    res.json({ message: "Comment deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting comment", error });
  }
};
