document.addEventListener("DOMContentLoaded", () => {
    const themeToggle = document.querySelector(".theme-toggle");
    const body = document.body;
    const backToTop = document.getElementById("back-to-top");

    themeToggle.addEventListener("click", () => {
        body.classList.toggle("dark");
        themeToggle.textContent = body.classList.contains("dark") ? "☀️" : "🌙";
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0, behavior: "smooth"
        });
    });

    document.getElementById("contact-form").addEventListener("submit", (e) => {
        e.preventDefault();
        alert("Message sent! We'll get back to you soon.");
    });
});