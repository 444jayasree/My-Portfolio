
console.log("Welcome to my portfolio!");
console.log("Week 2 JavaScript is working!");

// =====================================
// 1. MOBILE NAVIGATION
// =====================================

const menuToggle = document.querySelector("#menu-toggle");
const navMenu = document.querySelector("#nav-menu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function () {
        navMenu.classList.toggle("open");

        const isOpen = navMenu.classList.contains("open");
        menuToggle.setAttribute("aria-expanded", isOpen);
    });
}

// =====================================
// 2. PROJECT DETAILS
// =====================================

const projects = [
    {
        title: "AI Financial Advisor",
        description:
            "A financial advisor website built using React.js, Spring Boot and MySQL.",
        tags: ["HTML/CSS", "JavaScript"],
        link: "https://github.com/444jayasree/AI-Financial-Advisor"
    },
    {
        title: "CareerCompass",
        description:
            "An AI Career Guidance Chatbot developed using Base44 AI to recommend career paths based on skills and interests.",
        tags: ["JavaScript"],
        link: "https://github.com/444jayasree/CareerCompass"
    },
    {
        title: "Expense Tracker",
        description:
            "A web application developed to manage, edit and track daily expenses.",
        tags: ["JavaScript", "HTML/CSS"],
        link: null
    }
];

// =====================================
// 3. DISPLAY PROJECTS
// =====================================

const projectContainer = document.querySelector("#project-container");

function renderProjects(projectList) {

    if (!projectContainer) return;

    projectContainer.innerHTML = "";

    projectList.forEach(function (project) {

        const projectCard = document.createElement("div");
        projectCard.className = "project-card";

        const title = document.createElement("h3");
        title.textContent = project.title;

        const description = document.createElement("p");
        description.textContent = project.description;

        const tags = document.createElement("p");
        tags.className = "project-tags";
        tags.textContent = project.tags.join(" | ");

        projectCard.appendChild(title);
        projectCard.appendChild(description);
        projectCard.appendChild(tags);

        if (project.link) {

            const link = document.createElement("a");

            link.textContent = "View Project";
            link.href = project.link;
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            projectCard.appendChild(link);

        } else {

            const unavailable = document.createElement("p");

            unavailable.textContent =
                "Source code currently unavailable.";

            unavailable.className = "project-unavailable";

            projectCard.appendChild(unavailable);
        }

        projectContainer.appendChild(projectCard);

    });
}

// Display all projects initially
renderProjects(projects);

// =====================================
// 4. PROJECT FILTER BUTTONS
// =====================================

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const selectedFilter = button.dataset.filter;

        const filteredProjects =
            selectedFilter === "All"
                ? projects
                : projects.filter(function (project) {
                    return project.tags.includes(selectedFilter);
                });

        renderProjects(filteredProjects);

        // Remove active class from all buttons
        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        // Highlight selected button
        button.classList.add("active");

    });

});

// =====================================
// 5. WEEK 3 - FETCH GITHUB REPOSITORIES
// =====================================

const githubReposContainer = document.querySelector(
    "#github-repos-container"
);

async function loadRepos() {

    const apiURL =
        "https://api.github.com/users/444jayasree/repos?per_page=100&sort=updated";

    try {

        // Show loading message
        githubReposContainer.textContent =
            "Loading repositories...";

        // Fetch GitHub repository data
        const response = await fetch(apiURL);

        // Check API response
        if (!response.ok) {
            throw new Error("Unable to fetch repositories");
        }

        // Convert response into JSON
        const repos = await response.json();

        // Sort repositories by recently updated
        repos.sort(function (a, b) {
            return new Date(b.updated_at) -
                new Date(a.updated_at);
        });

        // Clear loading message
        githubReposContainer.innerHTML = "";

        // Check if repositories are available
        if (repos.length === 0) {

            githubReposContainer.textContent =
                "No public repositories found.";

            return;
        }

        // Display repository cards
        repos.forEach(function (repo) {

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

// Load repositories when page opens
if (githubReposContainer) {
    loadRepos();
}

// =====================================
// 6. WEEK 3 - DARK MODE
// =====================================

const themeToggle = document.querySelector("#theme-toggle");

// Get saved theme
const savedTheme = localStorage.getItem("theme");

// Apply saved theme
if (savedTheme === "dark") {

    document.body.classList.add("dark");

} else {

    document.body.classList.remove("dark");

}

// Update button text
function updateThemeButton() {

    if (!themeToggle) return;

    if (document.body.classList.contains("dark")) {

        themeToggle.textContent = "☀️ Light Mode";

    } else {

        themeToggle.textContent = "🌙 Dark Mode";

    }
}

updateThemeButton();

// Toggle theme when clicked
if (themeToggle) {

    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("dark");

        // Save selected theme
        if (document.body.classList.contains("dark")) {

            localStorage.setItem("theme", "dark");

        } else {

            localStorage.setItem("theme", "light");

        }

        updateThemeButton();

    });

}

console.log("Portfolio JavaScript loaded successfully!");


// =====================================
// WEEK 4 - CONTACT FORM VALIDATION
// =====================================

const contactForm = document.querySelector("#contact-form");

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const messageError = document.querySelector("#message-error");

const formStatus = document.querySelector("#form-status");

contactForm.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Clear previous error messages
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    formStatus.textContent = "";

    let isValid = true;

    // Validate name
    if (nameInput.value.trim() === "") {
        nameError.textContent = "Please enter your name.";
        isValid = false;
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailInput.value.trim() === "") {
        emailError.textContent = "Please enter your email.";
        isValid = false;
    } else if (!emailPattern.test(emailInput.value.trim())) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
    }

    // Validate message
    if (messageInput.value.trim() === "") {
        messageError.textContent = "Please enter your message.";
        isValid = false;
    } else if (messageInput.value.trim().length < 20) {
        messageError.textContent =
            "Message must contain at least 20 characters.";
        isValid = false;
    }

    // Stop if any field is invalid
    if (!isValid) {
        formStatus.textContent =
            "Please correct the errors and try again.";
        formStatus.style.color = "#dc2626";
        return;
    }

    // Success message
    formStatus.textContent =
        "Thank you! Your message has been submitted successfully.";

    formStatus.style.color = "#16a34a";

    // Reset the form after successful validation
    contactForm.reset();

});
