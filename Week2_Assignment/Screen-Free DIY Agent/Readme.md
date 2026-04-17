# ✂️ Magic Craft Box (Screen-Free DIY Agent)

An intelligent Chrome Extension designed to help parents quickly turn random household items into fun, 100% screen-free DIY crafts for toddlers. By leveraging Google's Gemini LLM, this tool acts as an expert preschool teacher, generating safe, creative, and printable instructions on the fly.

---

## ✨ Features
- **Dynamic Prompting:** Takes whatever random materials you have lying around (e.g., "cardboard, string, tape") and invents a unique craft.
- **Screen-Free Focus:** Automatically formats the instructions into a clean, kid-friendly layout and triggers a "Save to PDF" dialog so parents can print it and step away from the computer.
- **Smart Resource Links:** Algorithmically generates a relevant YouTube search URL based on the craft it invented, allowing parents to quickly see visual examples before building.
- **Manifest V3 Compliant:** Built using modern Chrome Extension standards, including strict Content Security Policy (CSP) separation of HTML and JavaScript.

---

## 🧠 Agent Architecture

1. **Perception (Input):** The user interacts with the extension popup, entering available household materials.
2. **Cognition (Brain):** The agent sends the materials to the **Gemini 3 Flash Preview** model. The model is given a strict persona ("expert preschool teacher") and formatting rules (output only inline-styled HTML, include Mess Level and Time Required).
3. **Action (Actuators):** The extension saves the LLM's output to Chrome's local storage, opens a new dedicated tab, renders the HTML, and automatically fires the `window.print()` actuator to prompt PDF generation.

---

## 🛠️ File Structure

    magic-craft-box/
    ├── manifest.json       # Extension config, permissions (storage)
    ├── popup.html          # The UI: API key input and materials text area
    ├── popup.js            # The Core Logic: Calls Gemini and opens the craft page
    ├── craft.html          # The Output UI: Target for the generated craft
    └── craft.js            # The Print Logic: Fetches data and triggers PDF save

---

## 🚀 Setup & Usage

1. **Get an API Key:** Get a free Gemini API key from Google AI Studio.
2. **Load Extension:**
   - Open Chrome and go to `chrome://extensions/`.
   - Enable **Developer mode**.
   - Click **Load unpacked** and select the `magic-craft-box` folder.
3. **Use the Agent:**
   - Click the extension icon.
   - Enter your Gemini API key.
   - Type in your materials (e.g., "empty paper towel rolls, markers, rubber bands").
   - Click **🪄 Invent a Craft**. A new tab will open, and a printable PDF dialog will appear instantly!