
// Mobile Menu

let menuBtn = document.getElementById("menuBtn");
let navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("show");

});


// Light and Dark Theme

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

let selectedProjects = [
    "WeatherX-",
    "GrillMaster-POS-Burger-Shop-",
    "ChatBot-",
    "Daniel-Osei-Photography",
    "Automotive-Motor-cycle-showroom"
];

fetch("https://api.github.com/users/Janinduakash/repos")

    .then(function (response) {

        return response.json();

    })

    .then(function (projects) {

        projectList.innerHTML = "";

        selectedProjects.forEach(function (name) {

            let project = projects.find(function (item) {

                return item.name.toLowerCase() === name.toLowerCase();

            });

            if (project) {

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

            }

        });

        if (projectList.innerHTML === "") {

            projectList.innerHTML = "No selected projects found.";

        }

    })

    .catch(function (error) {

        projectList.innerHTML = "Unable to load projects.";

        console.log(error);

    });
