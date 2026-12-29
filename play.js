const id = new URLSearchParams(location.search).get("project");
const project = PROJECTS.find((p) => p.id === id);

if (project) {
  document.title = project.title + " · Batfish Empire";
  if (project.background) {
    document.body.style.backgroundImage = `url("${project.background}")`;
  }
  const title = document.getElementById("title");
  const titleImage = document.getElementById("title-image");
  if (project.titleImage) {
    titleImage.src = project.titleImage;
    titleImage.alt = project.title;
    titleImage.hidden = false;
  } else {
    title.textContent = project.title;
  }

  const player = document.getElementById("player");
  // Big games have a scratchId and are loaded from Scratch by TurboWarp.
  // The others are files in the projects folder.
  if (project.scratchId) {
    player.src = "https://turbowarp.org/" + encodeURIComponent(project.scratchId) + "/embed";
    player.classList.add("embed");
  } else {
    player.src = "projects/" + encodeURIComponent(project.id) + "/index.html";
  }
  player.hidden = false;
  player.addEventListener("load", () => player.focus());
} else {
  document.getElementById("missing").hidden = false;
}
