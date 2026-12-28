const grid = document.getElementById("projects");

const empty = document.getElementById("empty");
// PROJECTS doesn't exist if projects.js has a typo in it.
const loaded = typeof PROJECTS !== "undefined";
if (!loaded) empty.textContent = "Oops! There's a typo in projects.js.";

for (const project of loaded ? PROJECTS : []) {
  const card = document.createElement("a");
  card.className = "card";
  if (project.imageOnly) card.classList.add("image-only");
  card.href = "play.html?project=" + encodeURIComponent(project.id);

  const add = (tag, className, text) => {
    const el = document.createElement(tag);
    el.className = className;
    el.textContent = text;
    card.append(el);
  };
  if (project.thumbnail) {
    const image = document.createElement("img");
    image.className = "thumbnail";
    image.src = project.thumbnail;
    image.alt = project.title + " thumbnail";
    card.append(image);
  } else {
    add("span", "emoji", project.emoji || "🎮");
  }
  if (!project.imageOnly) {
    add("h2", "", project.title);
    add("p", "", project.description || "");
  }

  grid.append(card);
}

empty.hidden = loaded && PROJECTS.length > 0;
