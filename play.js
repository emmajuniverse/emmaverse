const id = new URLSearchParams(location.search).get("project");
const project = PROJECTS.find((p) => p.id === id);

if (project) {
  document.title = project.title + " · Emmaverse";
  document.getElementById("title").textContent = project.title;
  document.getElementById("description").textContent = project.description || "";

  const player = document.getElementById("player");
  player.src = "projects/" + encodeURIComponent(project.id) + "/index.html";
  player.hidden = false;
  player.addEventListener("load", () => player.focus());
} else {
  document.getElementById("missing").hidden = false;
}
