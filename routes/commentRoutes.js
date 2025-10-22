// backend/routes/commentRoutes.js
import express from "express";
import {
  getCommentsByBook,
  addComment,
  deleteComment,
} from "../controllers/commentController.js";

const router = express.Router();

// All routes start with /api/comments in server.js
router.get("/:bookId", getCommentsByBook);  // Get comments for a book
router.post("/", addComment);               // Add a new comment
router.delete("/:id", deleteComment);       // Delete a comment

export default router;
