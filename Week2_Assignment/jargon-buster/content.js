// Listen for the message from background.js
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "explainText") {
        createSidebar();
        fetchExplanation(request.text);
    }
});

function createSidebar() {
    // If it already exists, remove it
    if (document.getElementById('jargon-sidebar')) {
        document.getElementById('jargon-sidebar').remove();
    }

    // Create the sliding panel
    const sidebar = document.createElement('div');
    sidebar.id = 'jargon-sidebar';
    sidebar.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #eee; padding-bottom: 10px; margin-bottom: 15px;">
            <h2 style="margin: 0; font-size: 18px; color: #0078D7; font-family: Arial;">🧠 Jargon Buster</h2>
            <button id="jargon-close" style="background: none; border: none; font-size: 20px; cursor: pointer;">✖</button>
        </div>
        <div id="jargon-content" style="font-family: Arial; font-size: 15px; line-height: 1.5; color: #333;">
            <p>⏳ Analyzing text...</p>
        </div>
    `;

    // Add CSS styling dynamically
    Object.assign(sidebar.style, {
        position: 'fixed',
        top: '0',
        right: '-400px', // Start off-screen
        width: '350px',
        height: '100vh',
        backgroundColor: '#ffffff',
        boxShadow: '-4px 0 15px rgba(0,0,0,0.2)',
        zIndex: '999999',
        padding: '20px',
        boxSizing: 'border-box',
        transition: 'right 0.4s ease-in-out',
        overflowY: 'auto'
    });

    document.body.appendChild(sidebar);

    // Slide it in
    setTimeout(() => { sidebar.style.right = '0'; }, 50);

    // Close button logic
    document.getElementById('jargon-close').addEventListener('click', () => {
        sidebar.style.right = '-400px';
        setTimeout(() => sidebar.remove(), 400);
    });
}

async function fetchExplanation(text) {
    const contentDiv = document.getElementById('jargon-content');
    
    // Get the API key
    chrome.storage.local.get(['geminiApiKey'], async (data) => {
        const apiKey = data.geminiApiKey;
        if (!apiKey) {
            contentDiv.innerHTML = `<p style="color:red;">⚠️ Please set your Gemini API Key in the extension popup first!</p>`;
            return;
        }

        const prompt = `
        You are an expert teacher. Take the following complex text and explain it to me like I am a 10-year-old. 
        Use simple words, an analogy if helpful, and keep it brief.
        Format the output in simple HTML (using <b>, <p>, <ul>). Do not use markdown like \`\`\`html.
        
        TEXT TO EXPLAIN: "${text}"
        `;

        try {
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ contents:[{ parts: [{ text: prompt }] }] })
            });

            const result = await response.json();
            if (result.error) throw new Error(result.error.message);

            let htmlOutput = result.candidates[0].content.parts[0].text;
            contentDiv.innerHTML = htmlOutput.replace(/```html/g, '').replace(/```/g, '');
            
        } catch (error) {
            contentDiv.innerHTML = `<p style="color:red;">❌ Error: ${error.message}</p>`;
        }
    });
}