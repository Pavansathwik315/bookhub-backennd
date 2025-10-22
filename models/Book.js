// backend/models/Book.js
import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, index: true },
  authors: [{ type: String, trim: true }],       // array of author names
  description: { type: String },
  genres: [{ type: String, index: true }],       // e.g., ["Fantasy","YA"]
  publishedDate: { type: Date },
  pages: { type: Number },
  averageRating: { type: Number, default: 0 },
  ratingsCount: { type: Number, default: 0 },
  tags: [{ type: String }],                      // extra labels for recommendations
  coverImageUrl: { type: String },
  language: { type: String },
  isbn: { type: String, index: true, sparse: true },
  createdAt: { type: Date, default: Date.now },
}, {
  timestamps: true
});

// text index for search across title, authors and description
bookSchema.index({ title: "text", authors: "text", description: "text", tags: "text" });

const Book = mongoose.model("Book", bookSchema);
export default Book;
