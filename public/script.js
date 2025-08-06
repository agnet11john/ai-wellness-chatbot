const chatBox = document.getElementById("chat-box");

async function sendMessage() {
    const userInput = document.getElementById("user-input").value;
    if (userInput.trim() === "") return;

    addMessage(userInput, "user-message");
    document.getElementById("user-input").value = "";

    // Show typing indicator
    const typingIndicator = addMessage("...", "bot-message");

    try {
        const res = await fetch("/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: userInput })
        });

        const data = await res.json();
        typingIndicator.remove(); // Remove "..."
        addMessage(data.reply, "bot-message");
    } catch (error) {
        typingIndicator.remove();
        addMessage("⚠️ Error connecting to AI. Please try again.", "bot-message");
    }
}

function addMessage(text, className) {
    const message = document.createElement("div");
    message.classList.add("message", className);
    message.innerHTML = text;
    chatBox.appendChild(message);
    chatBox.scrollTop = chatBox.scrollHeight;
    return message;
}