// Create the right-click menu item
chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.create({
        id: "bust-jargon",
        title: "Explain this simply (Jargon Buster)",
        contexts: ["selection"] // Only shows up when text is highlighted
    });
});

// Listen for the right-click
chrome.contextMenus.onClicked.addListener((info, tab) => {
    if (info.menuItemId === "bust-jargon") {
        const selectedText = info.selectionText;
        
        // Inject our content script into the page to show the UI
        chrome.scripting.executeScript({
            target: { tabId: tab.id },
            files: ["content.js"]
        }, () => {
            // Send the highlighted text to the injected script
            chrome.tabs.sendMessage(tab.id, { action: "explainText", text: selectedText });
        });
    }
});