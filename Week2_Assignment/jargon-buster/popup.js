document.addEventListener('DOMContentLoaded', () => {
    const saveBtn = document.getElementById('saveBtn');
    const apiKeyInput = document.getElementById('apiKey');
    const statusDiv = document.getElementById('status');

    // 1. Load the existing key when the popup opens
    chrome.storage.local.get(['geminiApiKey'], (data) => {
        if (data.geminiApiKey) {
            apiKeyInput.value = data.geminiApiKey;
        }
    });

    // 2. Save the key when the button is clicked
    saveBtn.addEventListener('click', () => {
        const key = apiKeyInput.value.trim();
        
        if (!key) {
            statusDiv.style.color = "red";
            statusDiv.innerText = "Please enter a valid key.";
            return;
        }

        chrome.storage.local.set({ geminiApiKey: key }, () => {
            statusDiv.style.color = "green";
            statusDiv.innerText = "✅ Key Saved! Try right-clicking text now.";
            
            // Clear the success message after 3 seconds
            setTimeout(() => {
                statusDiv.innerText = "";
            }, 3000);
        });
    });
});