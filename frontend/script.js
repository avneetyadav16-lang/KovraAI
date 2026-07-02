async function sendMessage() {

    const input = document.getElementById("message");
    const chatBox = document.getElementById("chatBox");

    if(input.value.trim() === "") return;

    // User Message
    chatBox.innerHTML += `
        <div style="text-align:right;margin:15px 0;">
            <div style="
                display:inline-block;
                background:#8b5cf6;
                padding:12px;
                border-radius:12px;
                max-width:80%;">
                ${input.value}
            </div>
        </div>
    `;

    // Bot Message
    chatBox.innerHTML += `
        <div style="margin:15px 0;">
            <div style="
                display:inline-block;
                background:#1e293b;
                padding:12px;
                border-radius:12px;
                max-width:80%;">
                🤖 Thinking...
            </div>
        </div>
    `;

    chatBox.scrollTop = chatBox.scrollHeight;

    input.value = "";
}