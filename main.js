const grid = document.getElementById("projects");

const empty = document.getElementById("empty");
// PROJECTS doesn't exist if projects.js has a typo in it.
const loaded = typeof PROJECTS !== "undefined";
if (!loaded) empty.textContent = "Oops! There's a typo in projects.js.";

for (const project of loaded ? PROJECTS : []) {
  const card = document.createElement("a");
  card.className = "card";
  card.href = "play.html?project=" + encodeURIComponent(project.id);

  const add = (tag, className, text) => {
    const el = document.createElement(tag);
    el.className = className;
    el.textContent = text;
    card.append(el);
  };
  add("span", "emoji", project.emoji || "🎮");
  add("h2", "", project.title);
  add("p", "", project.description || "");

  grid.append(card);
}

empty.hidden = loaded && PROJECTS.length > 0;
