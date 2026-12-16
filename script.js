
/* =================================
   BLOX DEV - APPLICATION ENGINE
   Version 0.1
================================= */

const userInput = document.getElementById("userInput");
const sendButton = document.getElementById("sendButton");
const menuButton = document.getElementById("menuButton");

const departments = document.querySelectorAll(".department");

let selectedDepartment = "General";

// Create message display
const chatSection = document.querySelector(".chat-section");

const messageContainer = document.createElement("div");
messageContainer.id = "messages";

messageContainer.style.cssText = `
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 20px;
`;

chatSection.insertBefore(
    messageContainer,
    chatSection.querySelector(".chat-box")
);

// Display messages
function displayMessage(message, sender) {

    const messageElement = document.createElement("div");

    messageElement.style.cssText = `
        background: ${sender === "user" ? "#302A1C" : "#1B1E26"};
        border: 1px solid ${sender === "user" ? "#806021" : "#303540"};
        padding: 15px;
        border-radius: 12px;
        color: white;
        line-height: 1.6;
        overflow-wrap: anywhere;
    `;

    const senderLabel = document.createElement("strong");

    senderLabel.textContent =
        sender === "user" ? "You" : "BLOX DEV";

    senderLabel.style.display = "block";
    senderLabel.style.color =
        sender === "user" ? "#F5B927" : "#FFFFFF";

    senderLabel.style.marginBottom = "7px";

    const messageText = document.createElement("div");

    messageText.textContent = message;

    messageElement.appendChild(senderLabel);
    messageElement.appendChild(messageText);

    messageContainer.appendChild(messageElement);
}

// Select department
departments.forEach(button => {

    button.addEventListener("click", () => {

        selectedDepartment = button.dataset.department;

        userInput.placeholder =
            `Ask BLOX DEV about ${selectedDepartment}...`;

        userInput.focus();

        departments.forEach(item => {
            item.style.borderColor = "#303540";
        });

        button.style.borderColor = "#F5B927";

        displayMessage(
            `${selectedDepartment} department selected. What would you like to learn?`,
            "assistant"
        );

    });

});

// Send message
function sendMessage() {

    const message = userInput.value.trim();

    if (!message) return;

    displayMessage(message, "user");

    userInput.value = "";

    displayMessage(
        `Your question has been received under the ${selectedDepartment} department.

BLOX DEV's AI engine is not connected yet. We're currently building its intelligence system.

Your question will be ready for the AI integration stage!`,
        "assistant"
    );

}

// Button interaction
sendButton.addEventListener("click", sendMessage);

// Enter to send, Shift + Enter for new line
userInput.addEventListener("keydown", event => {

    if (event.key === "Enter" && !event.shiftKey) {

        event.preventDefault();

        sendMessage();

    }

});

// Menu interaction
menuButton.addEventListener("click", () => {

    const existingMenu = document.getElementById("bloxMenu");

    if (existingMenu) {
        existingMenu.remove();
        return;
    }

    const menu = document.createElement("div");

    menu.id = "bloxMenu";

    menu.style.cssText = `
        position: absolute;
        right: 24px;
        top: 85px;
        background: #1B1E26;
        border: 1px solid #F5B927;
        border-radius: 12px;
        padding: 18px;
        z-index: 10;
        color: white;
        min-width: 190px;
    `;

    menu.innerHTML = `
        <strong style="color:#F5B927">BLOX DEV</strong>
        <p style="margin-top:12px;font-size:13px">
            Version 0.1
        </p>
        <p style="margin-top:8px;font-size:13px;color:#A3A8B3">
            AI engine: In development
        </p>
    `;

    document.querySelector(".header").appendChild(menu);

});

console.log("BLOX DEV application initialized.");
