// Portfolio website JavaScript

document.addEventListener("DOMContentLoaded", () => {
    console.log("Musthaffa's Portfolio Loaded Successfully!");

    const year = new Date().getFullYear();
    const footer = document.querySelector("footer p");

    if (footer) {
        footer.textContent = `© ${year} Mohammed Musthaffa KN`;
    }
});
