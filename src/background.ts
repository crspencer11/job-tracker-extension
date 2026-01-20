chrome.runtime.onMessage.addListener((message) => {
  if (message.type === "APPLICATION_SUBMITTED") {
    chrome.storage.local.get(
      { applications: [] as Application[] },
      (result) => {
        const applications = result.applications as Application[];
        const updated = [...applications, message.payload];
        chrome.storage.local.set({ applications: updated });
      }
    );
  }
});
