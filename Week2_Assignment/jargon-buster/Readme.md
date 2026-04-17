# 🧠 Jargon Buster (ELI5 Context Agent)

A powerful, context-aware Chrome Extension that acts as an "Explain Like I'm 5" (ELI5) reading assistant. Whenever you encounter dense legal jargon, medical terminology, or complex technical concepts on the web, simply highlight the text, right-click, and have an AI agent explain it to you in simple terms via a beautiful sliding sidebar.

---

## ✨ Features
- **Context Menu Integration:** Seamlessly integrates into Chrome's native right-click menu.
- **In-Page UI Injection:** Instead of opening new tabs or popups, the agent injects a sleek, sliding sidebar directly into the active webpage using Content Scripts.
- **Asynchronous AI Processing:** Uses the Gemini LLM to break down complex text into simple analogies and easy-to-understand bullet points.
- **Secure Storage:** Safely saves the user's API key in Chrome's local storage.

---

## 🧠 Agent Architecture

This project perfectly demonstrates how an Agent interacts with its immediate environment (the DOM):

1. **Perception (Sensors):** The agent runs a Background Service Worker (`background.js`) that constantly listens for the user to highlight text and trigger the specific "Jargon Buster" right-click context menu.
2. **Cognition (Brain):** Once triggered, the selected text is passed to the **Gemini 3 Flash Preview** API. The LLM is prompted to act as an expert teacher, simplifying the text and outputting clean HTML formatting.
3. **Action (Actuators):** The agent uses Chrome's `scripting` API to message a Content Script (`content.js`). The Content Script manipulates the webpage's DOM, creating a sliding sidebar, injecting the simplified HTML, and providing a clean UI for the user to read and close.

---

## 🛠️ File Structure

    jargon-buster/
    ├── manifest.json       # Extension config, permissions (contextMenus, scripting, activeTab)
    ├── popup.html          # The UI: Used solely for saving the API key securely
    ├── popup.js            # The Logic: Handles saving the key to chrome.storage
    ├── background.js       # The Sensor: Creates context menus and listens for right-clicks
    └── content.js          # The Actuator: Injects the sliding sidebar UI and calls Gemini

---

## 🚀 Setup & Usage

1. **Get an API Key:** Get a free Gemini API key from Google AI Studio.
2. **Load Extension:**
   - Open Chrome and go to `chrome://extensions/`.
   - Enable **Developer mode**.
   - Click **Load unpacked** and select the `jargon-buster` folder.
3. **Setup the Key:**
   - Click the extension icon in your toolbar.
   - Paste your Gemini API key and click **Save Key**.
4. **Use the Agent:**
   - Go to a webpage with complex text (like Wikipedia or a legal terms page).
   - Highlight a complex paragraph.
   - **Right-click** the highlighted text.
   - Select **"Explain this simply (Jargon Buster)"**.
   - Watch the sidebar slide in and simplify the text!