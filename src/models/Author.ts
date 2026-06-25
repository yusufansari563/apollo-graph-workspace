import mongoose from "mongoose";

export const AuthorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  verified: { type: Boolean, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

AuthorSchema.index({ name: 1 }, { unique: true });
export const AuthorModel = mongoose.model("Author", AuthorSchema);
