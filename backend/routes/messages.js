import express from "express";
import Message from "../models/Message.js";

const router = express.Router();

// Guardar mensaje
router.post("/save", async (req, res) => {
    const { email, content, role, chatId } = req.body;

    console.log("📩 Mensaje recibido:", { email, content, role, chatId });

  // Validación básica
    if (!email?.trim() || !content?.trim() || !role?.trim() || !chatId?.trim()) {
        return res.status(400).json({ error: "Faltan campos requeridos" });
    }

    try {
        const msg = new Message({ email, content, role, chatId });
        await msg.save();
        res.status(201).json({ message: "Mensaje guardado" });
    } catch (err) {
        console.error("❌ Error al guardar mensaje:", err.message);
        res.status(500).json({ error: "Error al guardar mensaje" });
    }
});

// Obtener historial por chatId
router.get("/history/:chatId", async (req, res) => {
    try {
        const messages = await Message.find({ chatId: req.params.chatId }).sort({ timestamp: 1 });
        res.status(200).json(messages);
    } catch (err) {
        console.error("❌ Error al obtener historial:", err.message);
        res.status(500).json({ error: "Error al obtener historial" });
    }
});

// (Opcional) Obtener todos los mensajes por email
router.get("/user/:email", async (req, res) => {
    try {
        const messages = await Message.find({ email: req.params.email }).sort({ timestamp: 1 });
        res.status(200).json(messages);
    } catch (err) {
        console.error("❌ Error al obtener historial por email:", err.message);
        res.status(500).json({ error: "Error al obtener historial" });
    }
});

export default router;