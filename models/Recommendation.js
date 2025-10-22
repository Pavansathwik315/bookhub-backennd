// backend/models/Recommendation.js
import mongoose from "mongoose";

const recommendationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: false }, // null for global recommendations
  type: { type: String, enum: ["collaborative", "content-based", "popularity", "hybrid"], default: "content-based" },
  books: [{
    book: { type: mongoose.Schema.Types.ObjectId, ref: "Book" },
    score: { type: Number }   // optional ranking score
  }],
  meta: { type: Object },    // e.g., { generatedAt, seedGenres, algorithmVersion }
  createdAt: { type: Date, default: Date.now }
}, {
  timestamps: true
});

const Recommendation = mongoose.model("Recommendation", recommendationSchema);
export default Recommendation;
