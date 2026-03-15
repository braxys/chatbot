const form = document.getElementById("chat-form");
const input = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");

document.addEventListener("DOMContentLoaded", () => {
  appendMessage("bot", "Halo! Saya Learn with Vibe. Ada topik edukasi yang ingin kamu diskusikan?");
});

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  appendMessage("user", userMessage);
  input.value = "";

  const botMessageElement = appendMessage("bot", "Thinking...");

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        conversation: [{ role: "user", text: userMessage }],
      }),
    });

    const data = await response.json();

    if (response.ok && data && data.result) {
      botMessageElement.textContent = data.result;
    } else {
      botMessageElement.textContent = "Sorry, no response received.";
    }
  } catch (error) {
    console.error("Error fetching chat response:", error);
    botMessageElement.textContent = "Failed to get response from server.";
  }

  chatBox.scrollTop = chatBox.scrollHeight;
});

function appendMessage(sender, text) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
  return msg;
}
