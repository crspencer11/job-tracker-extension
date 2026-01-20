chrome.runtime.onMessage.addListener((message) => {
    if (message.type === "APPLICATION_SUBMITTED") {
        chrome.storage.local.get({ applications: [] }, (result) => {
            const applications = result.applications;
            const updated = [...applications, message.payload];
            chrome.storage.local.set({ applications: updated });
        });
    }
});
