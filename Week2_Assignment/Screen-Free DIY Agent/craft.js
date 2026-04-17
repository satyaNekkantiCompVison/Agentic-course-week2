document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Securely attach the click listener to the print button
    const printBtn = document.getElementById('printBtn');
    if (printBtn) {
        printBtn.addEventListener('click', () => {
            window.print();
        });
    }

    // 2. Fetch the generated craft from Chrome's local storage
    chrome.storage.local.get(['craftReport'], (data) => {
        const contentDiv = document.getElementById('craftContent');
        
        if (data.craftReport) {
            contentDiv.innerHTML = data.craftReport;
            
            // Automatically trigger the print dialog after 1 second
            setTimeout(() => {
                window.print();
            }, 1000);
        } else {
            contentDiv.innerHTML = "<p style='color:red;'>No craft found. Please try generating one from the extension menu again.</p>";
        }
    });
});