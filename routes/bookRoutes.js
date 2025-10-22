// backend/routes/bookRoutes.js
import express from "express";
import {
  getBooks,
  getBookById,
  addBook,
  updateBook,
  deleteBook,
} from "../controllers/bookController.js";

const router = express.Router();

// All routes start with /api/books in server.js
router.get("/", getBooks);             // GET all books
router.get("/:id", getBookById);       // GET single book by ID
router.post("/", addBook);             // POST add a new book
router.put("/:id", updateBook);        // PUT update a book
router.delete("/:id", deleteBook);     // DELETE a book

export default router;
