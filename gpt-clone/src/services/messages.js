// Guardar mensaje con chatId
export const saveMessage = async (email, content, role, chatId) => {
  console.log("Enviando mensaje:", { email, content, role, chatId }); // 👀 Para depurar

    const res = await fetch("http://localhost:3000/api/messages/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, content, role, chatId }) // 👈 Incluye chatId
    });

    if (!res.ok) {
        const error = await res.json();
        console.error("Error al guardar mensaje:", error);
        throw new Error(error.error || "Error al guardar mensaje");
    }
};

// Cargar historial por chatId
export const loadHistory = async (chatId) => {
    const res = await fetch(`http://localhost:3000/api/messages/history/${chatId}`);
    if (!res.ok) {
        throw new Error("Error al cargar historial");
    }
    return await res.json();
};

// (Opcional) Cargar todos los mensajes por email
export const loadUserMessages = async (email) => {
    const res = await fetch(`http://localhost:3000/api/messages/user/${email}`);
    if (!res.ok) {
        throw new Error("Error al cargar mensajes del usuario");
    }
    return await res.json();
};
