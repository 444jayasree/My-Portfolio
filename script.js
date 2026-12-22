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
