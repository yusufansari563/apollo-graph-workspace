import mongoose from "mongoose";

export const GameSchema = new mongoose.Schema({
  title: { type: String, required: true },
  platform: { type: [String], required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

GameSchema.index({ title: 1, platform: 1 }, { unique: true });

export const GameModel = mongoose.model("Game", GameSchema);
