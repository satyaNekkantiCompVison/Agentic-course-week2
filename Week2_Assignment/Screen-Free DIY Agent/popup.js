
document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generateBtn');
    const statusArea = document.getElementById('statusArea');
    const apiKeyInput = document.getElementById('apiKey');
    const materialsInput = document.getElementById('materials');

    chrome.storage.local.get(['geminiApiKey'], (data) => {
        if (data.geminiApiKey) apiKeyInput.value = data.geminiApiKey;
    });

    apiKeyInput.addEventListener('change', () => {
        chrome.storage.local.set({ geminiApiKey: apiKeyInput.value });
    });

    generateBtn.addEventListener('click', async () => {
        const apiKey = apiKeyInput.value.trim();
        const materials = materialsInput.value.trim();

        if (!apiKey || !materials) {
            statusArea.innerText = "⚠️ Please enter your API Key and materials!";
            return;
        }

        generateBtn.disabled = true;
        statusArea.innerText = "🧠 Thinking of a fun craft...";

        try {
            const prompt = `
            Act as an expert preschool teacher. I have the following materials: ${materials}.
            Create a fun, safe, 100% screen-free DIY craft project for a 3-year-old.
            
            RULES:
            1. Output ONLY valid HTML inside a main <div> tag. No markdown like \`\`\`html.
            2. Use inline CSS to make it look incredibly fun, colorful, and suitable for a parent to read.
            3. Include: Title, Mess Level (Low/Medium/High), Time Required, and Step-by-Step Instructions.
            4. At the very bottom, generate a YouTube Search link formatted exactly like this:
               <a href="https://www.youtube.com/results?search_query=[YOUR+SEARCH+QUERY+HERE]" target="_blank" style="display:inline-block; margin-top:20px; padding:10px 15px; background-color:#ff0000; color:white; text-decoration:none; border-radius:5px;">📺 Watch similar tutorials on YouTube</a>
            `;

            const aiResponse = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
            });

            const result = await aiResponse.json();
            
            if (result.error) throw new Error(result.error.message);

            let htmlOutput = result.candidates[0].content.parts[0].text;
            htmlOutput = htmlOutput.replace(/```html/g, '').replace(/```/g, '');

            chrome.storage.local.set({ craftReport: htmlOutput }, () => {
                chrome.tabs.create({ url: 'craft.html' });
                statusArea.innerText = "Done! 🎉";
                generateBtn.disabled = false;
            });

        } catch (error) {
            statusArea.innerHTML = `<span style="color: red;">❌ Error: ${error.message}</span>`;
            generateBtn.disabled = false;
        }
    });
});