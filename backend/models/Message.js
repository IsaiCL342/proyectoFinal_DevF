import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
    email: { type: String, required: true, trim: true, lowercase: true },
    content: { type: String, required: true, trim: true },
    role: { type: String, enum: ["user", "bot"], required: true, lowercase: true },
    chatId: { type: mongoose.Schema.Types.ObjectId, ref: "ChatSession", required: true }, // 👈 Nuevo campo
    timestamp: { type: Date, default: Date.now }
});

export default mongoose.model("Message", messageSchema);