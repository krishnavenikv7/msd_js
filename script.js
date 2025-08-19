document.addEventListener("DOMContentLoaded", () => {
  // Dynamic greeting
  const profileName = document.getElementById("profileName");
  const logoutBtn = document.getElementById("logoutBtn");
  const loginLink = document.getElementById("loginLink");
  const registerLink = document.getElementById("registerLink");

  const storedName = localStorage.getItem("username");
  if (storedName && profileName) {
    profileName.textContent = storedName;
    if (logoutBtn) logoutBtn.style.display = "inline";
    if (loginLink) loginLink.style.display = "none";
    if (registerLink) registerLink.style.display = "none";
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("username");
      window.location.href = "login.html";
    });
  }

  // Login form
  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = loginForm.email.value;
      const username = email.split("@")[0];
      localStorage.setItem("username", username);
      window.location.href = "index.html";
    });
  }

  // Register form
  const registerForm = document.getElementById("register-form");
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = registerForm.name.value;
      localStorage.setItem("username", name);
      window.location.href = "index.html";
    });
  }

  // Job listings
  const jobs = [
    { title: "Frontend Developer", company: "TechNova", location: "Remote" },
    { title: "UI/UX Designer", company: "Designify", location: "Bangalore" },
    { title: "Backend Engineer", company: "CodeWorks", location: "Hyderabad" },
    { title: "Full Stack Developer", company: "DevHub", location: "Mumbai" },
    { title: "QA Tester", company: "BugSquashers", location: "Remote" },
    { title: "Marketing Executive", company: "BrandNest", location: "Mumbai" },
    { title: "Cloud Engineer", company: "SkyNet", location: "Chennai" },
    { title: "Product Manager", company: "InnovateHub", location: "Remote" },
    { title: "Cybersecurity Analyst", company: "SecureSphere", location: "Noida" },
    { title: "HR Coordinator", company: "PeopleFirst", location: "Jaipur" },
    { title: "Mobile App Developer", company: "Appify", location: "Kochi" },
    { title: "DevOps Engineer", company: "BuildFlow", location: "Gurugram" },
    { title: "Content Writer", company: "WordCraft", location: "Remote" },
    { title: "Graphic Designer", company: "CreativeCore", location: "Kolkata" },
    { title: "AI Research Intern", company: "NeuralNet Labs", location: "Delhi" }
  ];

  const jobsContainer = document.getElementById("jobs-container");
  if (jobsContainer) {
    renderJobs(jobs);
  }

  function renderJobs(jobList) {
    jobsContainer.innerHTML = "";
    jobList.forEach(job => {
      const jobCard = document.createElement("div");
      jobCard.className = "job-card";
      jobCard.innerHTML = `
        <h3>${job.title}</h3>
        <p><strong>Company:</strong> ${job.company}</p>
        <p><strong>Location:</strong> ${job.location}</p>
        <button onclick="applyNow('${job.title}')">Apply Now</button>
      `;
      jobsContainer.appendChild(jobCard);
    });
  }

  window.applyNow = function(title) {
    alert(`You applied for the ${title} position!`);
  };

  // Job search
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const query = searchInput.value.toLowerCase();
      const filteredJobs = jobs.filter(job =>
        job.title.toLowerCase().includes(query) ||
        job.company.toLowerCase().includes(query)
      );
      if (jobsContainer) renderJobs(filteredJobs);
    });
  }
});
