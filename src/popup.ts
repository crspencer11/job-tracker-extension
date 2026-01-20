const list = document.getElementById("list");

chrome.storage.local.get(
  { applications: [] as Application[] },
  (result) => {
    const applications = result.applications as Application[];

    applications.forEach((app) => {
      const li = document.createElement("li");
      li.textContent = `${app.title} – ${new Date(app.timestamp).toLocaleDateString()}`;
      list?.appendChild(li);
    });
  }
);

