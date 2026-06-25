import mongoose from "mongoose";

export const ReviewSchema = new mongoose.Schema({
    rating: { type: String, required: true },
    content: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
});

export const ReviewModel = mongoose.model('Review', ReviewSchema);