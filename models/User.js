// backend/models/User.js
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, index: true },
  passwordHash: { type: String, required: true },  // store hashed password (bcrypt)
  preferredGenres: [{ type: String }],
  favoriteBooks: [{ type: mongoose.Schema.Types.ObjectId, ref: "Book" }],
  createdAt: { type: Date, default: Date.now }
}, {
  timestamps: true
});

const User = mongoose.model("User", userSchema);
export default User;
