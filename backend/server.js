import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

// Rutas
import authRoutes from "./routes/auth.js";
import messageRoutes from "./routes/messages.js";
import chatRoutes from "./routes/chats.js";


// Cargar variables de entorno
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors()); // Permite peticiones desde otros dominios
app.use(express.json()); // Permite recibir JSON en las peticiones

// Rutas
app.use("/api", authRoutes); // Login y registro
app.use("/api/messages", messageRoutes); // Guardar y recuperar mensajes
app.use("/api/chats", chatRoutes); // Crear y gestionar sesiones de chat

// Conexión a MongoDB
mongoose
    .connect(process.env.MONGO_URI) // 👈 Eliminamos useUnifiedTopology
    .then(() => {
        console.log("✅ Conectado a MongoDB Atlas");
        app.listen(PORT, () => console.log(`🚀 Backend listo en puerto ${PORT}`));
    })
    .catch((err) => {
        console.error("❌ Error de conexión a MongoDB:", err.message);
    });