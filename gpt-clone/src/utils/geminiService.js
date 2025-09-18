// src/utils/geminiService.js
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export const generateContent = async (prompt) => {
    if (!API_KEY) throw new Error("API Key no definida");

    try {
        const res = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent",
        {
            method: "POST",
            headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": API_KEY,
            },
            body: JSON.stringify({
            contents: [
                {
                parts: [{ text: prompt }],
                },
            ],
            }),
        }
        );

        const data = await res.json();

        // ✅ Extrae solo el texto generado
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        return text || "Sin respuesta generada.";
    } catch (err) {
        console.error("Error al generar contenido:", err);
        return "Hubo un error al conectar con Gemini.";
    }
};