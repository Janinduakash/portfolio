
//  Mobile Menu

let menuBtn = document.getElementById("menuBtn");

let navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("show");

});


//   Light and Dark Theme

let themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {

        themeBtn.textContent = "Dark Mode";

    } else {

        themeBtn.textContent = "Light Mode";

    }

});



// Load Selected GitHub Projects

let projectList = document.getElementById("projectList");

// Selected project names
let selectedProjects = [
    "WeatherX",
    "GrillMaster POS",
    "MyPortfolio",
    "chatBot",
    "Daniel-Osei-Photography Public",
    "Automotive-Motor-cycle-showroom"
];

// Get GitHub repositories
fetch("https://api.github.com/users/Janinduakash/repos")

    .then(function (response) {

        return response.json();

    })

    .then(function (projects) {

        projectList.innerHTML = "";

        // Filter selected projects
        let filteredProjects = projects.filter(function (project) {

            return selectedProjects.includes(project.name);

        });

        // Display selected projects
        filteredProjects.forEach(function (project) {

            projectList.innerHTML += `

                <div class="project-card">

                    <h3>${project.name}</h3>

                    <p>
                        ${project.description || "No description available"}
                    </p>

                    <a href="${project.html_url}" target="_blank">
                        View Project
                    </a>

                </div>

            `;

        });

    })


    .catch(function (error) {

        projectList.innerHTML = "Unable to load projects.";

        console.log(error);

    });
