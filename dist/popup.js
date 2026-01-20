const list = document.getElementById("list");
chrome.storage.local.get({ applications: [] }, (result) => {
    const applications = result.applications;
    applications.forEach((app) => {
        const li = document.createElement("li");
        li.textContent = `${app.title} – ${new Date(app.timestamp).toLocaleDateString()}`;
        list?.appendChild(li);
    });
});
