
(() => {
  "use strict";

  const sidebar = document.getElementById("sidebar");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileScrim = document.getElementById("mobileScrim");
  const breadcrumb = document.getElementById("breadcrumbCurrent");
  const userInput = document.getElementById("userInput");
  const messages = document.getElementById("messages");
  const chatForm = document.getElementById("chatForm");
  const themeButton = document.getElementById("themeButton");

  let selectedDepartment = "General";

  function closeMobileMenu() {
    sidebar.classList.remove("open");
    mobileScrim.classList.remove("show");
  }

  mobileMenu.addEventListener("click", () => {
    sidebar.classList.toggle("open");
    mobileScrim.classList.toggle("show");
  });
  mobileScrim.addEventListener("click", closeMobileMenu);

  function showView(viewName, label) {
    document.querySelectorAll(".view-panel").forEach(panel => panel.classList.remove("active"));
    document.querySelectorAll(".simple-view").forEach(panel => panel.classList.remove("active"));

    if (viewName === "overview") {
      document.getElementById("overviewView").classList.add("active");
      document.getElementById("departmentsView").classList.add("active");
      document.getElementById("assistantView").classList.add("active");
    } else if (viewName === "assistant") {
      document.getElementById("assistantView").classList.add("active");
    } else {
      const target = document.getElementById(viewName + "View");
      if (target) target.classList.add("active");
    }

    breadcrumb.textContent = label;
    document.querySelectorAll(".side-nav .nav-link").forEach(link => {
      link.classList.toggle("active", link.dataset.view === viewName);
    });
    closeMobileMenu();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll("[data-view]").forEach(button => {
    button.addEventListener("click", () => showView(button.dataset.view, button.querySelector("span:nth-child(2)")?.textContent || "Overview"));
  });

  function selectDepartment(name) {
    selectedDepartment = name;
    document.querySelectorAll("[data-department]").forEach(button => {
      button.classList.toggle("active", button.dataset.department === name);
    });
    userInput.placeholder = `Ask BLOX DEV about ${name.toLowerCase()}...`;
    showView("assistant", "AI Assistant");
    addMessage(`${name} workspace selected. What would you like to learn or work on?`, "assistant");
    userInput.focus();
  }

  document.querySelectorAll("[data-department]").forEach(button => {
    button.addEventListener("click", () => selectDepartment(button.dataset.department));
  });

  function addMessage(text, sender) {
    const row = document.createElement("div");
    row.className = `message ${sender}`;
    const avatar = document.createElement("span");
    avatar.className = "message-avatar";
    avatar.textContent = sender === "user" ? "YOU" : "BD";
    const body = document.createElement("div");
    const label = document.createElement("strong");
    label.textContent = sender === "user" ? "YOU" : "BLOX DEV";
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    body.append(label, paragraph);
    row.append(avatar, body);
    messages.appendChild(row);
    messages.scrollTop = messages.scrollHeight;
  }

  function sendMessage(text) {
    const message = (text ?? userInput.value).trim();
    if (!message) return;
    addMessage(message, "user");
    userInput.value = "";
    addMessage(
      `Your message is saved in this preview session under ${selectedDepartment}.\n\nThe BLOX DEV AI engine is not connected yet. This interface is ready for the future AI integration.`,
      "assistant"
    );
    userInput.focus();
  }

  chatForm.addEventListener("submit", event => {
    event.preventDefault();
    sendMessage();
  });

  document.querySelectorAll("[data-prompt]").forEach(button => {
    button.addEventListener("click", () => sendMessage(button.dataset.prompt));
  });

  document.getElementById("startLearning").addEventListener("click", () => {
    showView("learning", "Learning hub");
  });

  themeButton.addEventListener("click", () => {
    document.body.classList.toggle("reduce-motion");
    const reduced = document.body.classList.contains("reduce-motion");
    themeButton.textContent = reduced ? "▶" : "◐";
    themeButton.setAttribute("aria-label", reduced ? "Enable animations" : "Reduce animations");
    themeButton.title = reduced ? "Enable animations" : "Reduce animations";
  });

  document.getElementById("profileButton").addEventListener("click", () => {
    addMessage("You're using the BLOX DEV free preview workspace. Profile features will arrive in a later update.", "assistant");
    showView("assistant", "AI Assistant");
  });

  // Start with the complete dashboard visible.
  document.getElementById("overviewView").classList.add("active");
  document.getElementById("departmentsView").classList.add("active");
  document.getElementById("assistantView").classList.add("active");
  console.log("BLOX DEV V0.2 interface initialized.");
})();
