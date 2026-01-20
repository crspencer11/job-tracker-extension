const SUCCESS_KEYWORDS = [
    "thank you for applying",
    "application submitted",
    "application received"
];
let alreadyLogged = false;
const observer = new MutationObserver(() => {
    if (alreadyLogged)
        return;
    const bodyText = document.body.innerText.toLowerCase();
    if (SUCCESS_KEYWORDS.some(k => bodyText.includes(k))) {
        alreadyLogged = true;
        const data = {
            url: location.href,
            timestamp: new Date().toISOString(),
            title: document.title,
            fields: document.body
        };
    }
});
