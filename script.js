console.log("Welcome to my portfolio!");

console.log("Week 2 JavaScript is working!");

const menuToggle = document.querySelector("#menu-toggle");
const navMenu = document.querySelector("#nav-menu");

menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("open");

    const isOpen = navMenu.classList.contains("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// Project Details
const projects = [
    {
        title: "AI Financial Advisor",
        description: "A website that helps users understand their financial activities.",
        tags: ["HTML/CSS"],
        link: "#"
    },
    {
        title: "Career Guidance Chatbot",
        description: "A chatbot that recommends career paths based on skills and interests.",
        tags: ["JavaScript"],
        link: "#"
    },
    {
        title: "Expense Tracker",
        description: "A website to manage and track daily expenses.",
        tags: ["JavaScript", "HTML/CSS"],
        link: "#"
    }
];

// Select Project Container
const projectContainer = document.querySelector("#project-container");

// Function to Display Projects
function renderProjects(projectList) {

    projectContainer.innerHTML = "";

    projectList.forEach(function(project) {

        const projectCard = `
            <div class="project-card">
                <h3>${project.title}</h3>

                <p>${project.description}</p>

                <p class="project-tags">
                    ${project.tags.join(" | ")}
                </p>

                <a href="${project.link}">View Project</a>
            </div>
        `;

        projectContainer.innerHTML += projectCard;

    });
}

// Display All Projects Initially
renderProjects(projects);

// Filter Buttons
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedFilter = button.dataset.filter;

        const filteredProjects = selectedFilter === "All"
            ? projects
            : projects.filter(function(project) {
                return project.tags.includes(selectedFilter);
            });

        renderProjects(filteredProjects);

        // Highlight Active Button
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

    });

});


// =====================================
// WEEK 3 - FETCH GITHUB REPOSITORIES
// =====================================

// Select the GitHub repositories container
const githubReposContainer = document.querySelector(
    "#github-repos-container"
);

// Async function to load GitHub repositories
async function loadRepos() {

    const apiURL =
        "https://api.github.com/users/444jayasree/repos?per_page=100&sort=updated";

    try {

        // Display loading message
        githubReposContainer.textContent = "Loading repositories...";

        // Fetch data from GitHub API
        const response = await fetch(apiURL);

        // Check response status
        if (!response.ok) {
            throw new Error("Unable to fetch repositories");
        }

        // Convert response into JSON
        const repos = await response.json();

        // Sort repositories by recently updated
        repos.sort(function(a, b) {
            return new Date(b.updated_at) - new Date(a.updated_at);
        });

        // Clear loading message
        githubReposContainer.innerHTML = "";

        // Check if repositories are available
        if (repos.length === 0) {
            githubReposContainer.textContent =
                "No public repositories found.";
            return;
        }

        // Create repository cards
        repos.forEach(function(repo) {

            const card = document.createElement("div");
            card.className = "github-repo-card";

            const title = document.createElement("h3");
            title.textContent = repo.name;

            const description = document.createElement("p");
            description.textContent =
                repo.description || "No description yet.";

            const details = document.createElement("p");
            details.className = "github-repo-details";

            const language = repo.language || "Not specified";

            details.textContent =
                "Language: " + language +
                " | ⭐ Stars: " + repo.stargazers_count;

            const link = document.createElement("a");
            link.textContent = "View Repository";
            link.href = repo.html_url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            card.appendChild(title);
            card.appendChild(description);
            card.appendChild(details);
            card.appendChild(link);

            githubReposContainer.appendChild(card);
        });

    } catch (error) {

        console.error("GitHub API Error:", error);

        githubReposContainer.textContent =
            "Sorry! Unable to load repositories. Please try again later.";
    }
}

// Load repositories when the page opens
loadRepos();


// =====================================
// WEEK 3 - DARK MODE TOGGLE
// =====================================

const themeToggle = document.querySelector("#theme-toggle");

// Apply previously saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️ Light Mode";
} else {
    document.body.classList.remove("dark");
    themeToggle.textContent = "🌙 Dark Mode";
}

// Change theme when button is clicked
themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️ Light Mode";
    } else {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙 Dark Mode";
    }

});
