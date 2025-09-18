import express from "express";
import bcrypt from "bcrypt";
import User from "../models/User.js";

const router = express.Router();

router.post("/register", async (req, res) => {
    const { email, password } = req.body;
    try {
        const hashed = await bcrypt.hash(password, 10);
        const user = new User({ email, password: hashed });
        await user.save();
        res.status(201).json({ message: "Usuario registrado" });
    } catch (err) {
        res.status(400).json({ error: "Error al registrar" });
    }
});

router.post("/login", async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ error: "Usuario no encontrado" });

        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.status(401).json({ error: "Contraseña incorrecta" });

        res.status(200).json({ message: "Login exitoso", user: { email: user.email } });
    } catch (err) {
        res.status(500).json({ error: "Error al iniciar sesión" });
    }
});

export default router;