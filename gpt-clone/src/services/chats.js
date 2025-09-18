export const createChatSession = async (email) => {
    const res = await fetch("http://localhost:3000/api/chats/new", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userEmail: email })
    });
    const data = await res.json();
    return data.chatId;
};

export const getChatSessions = async (email) => {
    const res = await fetch(`http://localhost:3000/api/chats/${email}`);
    return await res.json();
};

export const deleteChatSession = async (chatId) => {
    await fetch(`http://localhost:3000/api/chats/${chatId}`, {
        method: "DELETE"
    });
};