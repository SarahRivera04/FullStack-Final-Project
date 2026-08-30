console.log("Polaris.js loaded");

// ELEMENTS
const sendBtn = document.getElementById("send-btn");
const messageInput = document.getElementById("message-input");
const chatContainer = document.getElementById("chat-container")

// SEND BUTTON
sendBtn.addEventListener("click", sendMessage);

// ENTER KEY 
messageInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter"){
        sendMessage();
    }
});

// MAIN FUNCTION
async function sendMessage() {
    console.log("Send button clicked");
    const message = messageInput.value.trim();

    if(!message) return;

    //Display user message 
    addMessage("You", message);

    //Clear input
    messageInput.value = "";

    //Loading message 
    const loadingDiv = document.createElement("div");
    loadingDiv.innerHTML = "<strong>Polaris:</strong> Thinking...";
    chatContainer.appendChild(loadingDiv);

    try {
        const response = await fetch(
            "http://localhost:3000/api/ai/chat", 
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    message: message
                })
            }
        );

        const data = await response.json();

        //Remove loading message
        loadingDiv.remove();

        //Display Polaris response
        addMessage("Polaris", data.reply);

    } catch (error) {
        console.error(error);
        loadingDiv.remove();

        addMessage(
            "Polaris", "Sorry, something went wrong."
        );
    }
}

// ADD MESAGE TO CHAT
function addMessage(sender, text) {
    const messageDiv = document.createElement("div");

    messageDiv.innerHTML = `<strong>${sender}:</strong> ${text}`;

    chatContainer.appendChild(messageDiv);

    //Auto-scroll 
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

