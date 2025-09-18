import mongoose from "mongoose";

const chatSessionSchema = new mongoose.Schema({
    userEmail: { type: String, required: true },
    title: { type: String, default: "Nuevo chat" },
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("ChatSession", chatSessionSchema);