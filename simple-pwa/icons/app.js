document.getElementById("button").addEventListener("click", () => {
    document.getElementById("output").textContent = "button clicked!";
});

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker
        .register("service-worker.js")
        .then(() => console.log("Service Worker Registered"))
        .catch(err=> console.log("Service Worker Failed to Register", err));
    })
}