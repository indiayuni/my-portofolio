document.addEventListener("DOMContentLoaded", () => {
    const dropdownToggle = document.querySelector(".dropdown-toggle");
    const dropdown = document.querySelector(".dropdown");
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");
    const themeToggle = document.getElementById("themeToggle");
    const body = document.body;

    // dropdown toggle
    if (dropdownToggle && dropdown) {
        dropdownToggle.addEventListener("click", (e) => {
            e.preventDefault();
            dropdown.classList.toggle("active");
        });

        document.addEventListener("click", (e) => {
            if (!dropdown.contains(e.target) && !dropdownToggle.contains(e.target)) {
                dropdown.classList.remove("active");
            }
        });
    }

    // hamburger toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener("click", () => {
            navMenu.classList.toggle("show");
        });
    }

    // theme toggle
    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            body.classList.toggle("dark-mode");

            if (body.classList.contains("dark-mode")) {
                themeToggle.textContent = "🌞"; // light mode icon
                localStorage.setItem("theme", "dark");
            } else {
                themeToggle.textContent = "🌙"; // dark mode icon
                localStorage.setItem("theme", "light");
            }
        });

        // cek preferensi user dari localStorage
        if (localStorage.getItem("theme") === "dark") {
            body.classList.add("dark-mode");
            themeToggle.textContent = "🌞";
        }
    }
     // ===== FOOTER YEAR OTOMATIS =====
    const yearSpan = document.getElementById("currentYear");
    if (yearSpan) {
        const currentYear = new Date().getFullYear();
        yearSpan.textContent = currentYear;
    }

});
