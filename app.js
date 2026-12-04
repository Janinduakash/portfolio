
// 1. Mobile Menu

let menuBtn = document.getElementById("menuBtn");

let navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("show");

});


// 2. Light and Dark Theme

let themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {

        themeBtn.textContent = "Dark Mode";

    } else {

        themeBtn.textContent = "Light Mode";

    }

});


// 3. Load GitHub Projects

let projectList = document.getElementById("projectList");

fetch("https://api.github.com/users/Janinduakash/repos")

    .then(function (response) {

        return response.json();

    })

    .then(function (projects) {

        projectList.innerHTML = "";

        projects.slice(0, 6).forEach(function (project) {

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
