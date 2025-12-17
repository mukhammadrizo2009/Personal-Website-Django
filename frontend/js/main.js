const API_BASE = "http://127.0.0.1:8000/api";

// About
fetch(`${API_BASE}/about/`)
  .then(res => res.json())
  .then(data => {
    if (data.length > 0) {
      document.getElementById("name").innerText = data[0].full_name;
      document.getElementById("bio").innerText = data[0].bio;
    }
  });

// Skills
fetch(`${API_BASE}/skills/`)
  .then(res => res.json())
  .then(data => {
    const skills = document.getElementById("skills");
    data.forEach(skill => {
      const li = document.createElement("li");
      li.innerText = `${skill.name} - ${skill.level}%`;
      skills.appendChild(li);
    });
  });

// Projects
fetch(`${API_BASE}/projects/`)
  .then(res => res.json())
  .then(data => {
    const projects = document.getElementById("projects");
    data.forEach(project => {
      const div = document.createElement("div");
      div.className = "project";
      div.innerHTML = `
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <a href="${project.github_url}" target="_blank">GitHub</a>
      `;
      projects.appendChild(div);
    });
  });

// Blogs
fetch(`${API_BASE}/blogs/`)
  .then(res => res.json())
  .then(data => {
    const blogs = document.getElementById("blogs");
    data.forEach(blog => {
      const div = document.createElement("div");
      div.className = "blog";
      div.innerHTML = `
        <h3>${blog.title}</h3>
        <p>${blog.content.slice(0, 100)}...</p>
      `;
      blogs.appendChild(div);
    });
  });

// Contact
document.getElementById("contact-form").addEventListener("submit", e => {
  e.preventDefault();

  fetch(`${API_BASE}/contact/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name: document.getElementById("contact-name").value,
      email: document.getElementById("contact-email").value,
      message: document.getElementById("contact-message").value
    })
  }).then(() => {
    alert("Message sent!");
    e.target.reset();
  });
});
