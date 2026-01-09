/* ======================
   SEARCH FUNCTION
====================== */
const searchInput = document.getElementById("search");

if (searchInput) {
    searchInput.addEventListener("input", function () {
        const query = this.value.toLowerCase();
        const recipes = document.querySelectorAll(".recipe-preview");

        recipes.forEach(recipe => {
            const title = recipe.getAttribute("data-title").toLowerCase();

            // Grid-friendly hide/show
            if (title.includes(query)) {
                recipe.style.display = "";
            } else {
                recipe.style.display = "none";
            }
        });
    });
}

/* ======================
   DARK MODE FUNCTION
====================== */
const toggleBtn = document.getElementById("themeToggle");

// Load saved theme on page load
document.addEventListener("DOMContentLoaded", () => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark");
        if (toggleBtn) {
            toggleBtn.innerHTML = "<span>☀️</span> Light Mode";
        }
    } else {
        if (toggleBtn) {
            toggleBtn.innerHTML = "<span>🌙</span> Dark Mode";
        }
    }
});

// Toggle theme on click
if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            localStorage.setItem("theme", "dark");
            toggleBtn.innerHTML = "<span>☀️</span> Light Mode";
        } else {
            localStorage.setItem("theme", "light");
            toggleBtn.innerHTML = "<span>🌙</span> Dark Mode";
        }
    });
}