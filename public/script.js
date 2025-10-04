async function sendMessage() {
  const input = document.getElementById("user-input");
  const message = input.value.trim();
  if (!message) return;

  appendMessage("user", message);
  input.value = "";

  try {
    // Send request to backend
    const response = await fetch("/chat", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ message }),
});

if (!response.ok) {
  throw new Error(`Server error: ${response.status}`);
}

const data = await response.json();
appendMessage("bot", data.reply);

  } catch (err) {
    appendMessage("bot", "⚠️ Error: Could not reach server");
    console.error("Chat error:", err);
  }
}

function appendMessage(sender, text) {
  const chatBox = document.getElementById("chat-box");
  const msg = document.createElement("div");
  msg.classList.add(sender);
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}
