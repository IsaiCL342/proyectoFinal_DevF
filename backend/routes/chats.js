import express from "express";
import ChatSession from "../models/ChatSession.js";
import Message from "../models/Message.js"; // 👈 necesario para eliminar mensajes vinculados

const router = express.Router();

// Crear nueva sesión de chat
router.post("/new", async (req, res) => {
    const { userEmail } = req.body;

    if (!userEmail) {
        return res.status(400).json({ error: "Falta el correo del usuario" });
    }

    try {
        const newSession = new ChatSession({ userEmail });
        await newSession.save();
        res.status(201).json({ chatId: newSession._id });
    } catch (err) {
        console.error("❌ Error al crear sesión:", err.message);
        res.status(500).json({ error: "Error al crear sesión" });
    }
});

// Obtener todas las sesiones de un usuario
router.get("/:email", async (req, res) => {
    try {
        const sessions = await ChatSession.find({ userEmail: req.params.email }).sort({ createdAt: -1 });
        res.status(200).json(sessions);
    } catch (err) {
        console.error("❌ Error al obtener sesiones:", err.message);
        res.status(500).json({ error: "Error al obtener sesiones" });
    }
});

// Eliminar una sesión y sus mensajes
router.delete("/:id", async (req, res) => {
    try {
        await Message.deleteMany({ chatId: req.params.id });
        await ChatSession.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Sesión eliminada correctamente" });
    } catch (err) {
        console.error("❌ Error al eliminar sesión:", err.message);
        res.status(500).json({ error: "Error al eliminar sesión" });
    }
});

export default router;