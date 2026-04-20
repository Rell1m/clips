const clips = [
  {
    title: "Naruto",
    desc: "Экшен сцены",
    image: "https://i.imgur.com/3ZQ3Z6v.jpg",
    link: "LINK",
    tags: ["action", "shonen"]
  },
  {
    title: "Death Note",
    desc: "Тёмная атмосфера",
    image: "https://i.imgur.com/2yaf2wb.jpg",
    link: "LINK",
    tags: ["dark", "psychological"]
  }
];

let activeTags = [];

const grid = document.getElementById("grid");
const tagContainer = document.getElementById("tags");
const count = document.getElementById("count");

function renderTags() {
  const allTags = [...new Set(clips.flatMap(c => c.tags))];

  tagContainer.innerHTML = "";
  allTags.forEach(tag => {
    const el = document.createElement("div");
    el.className = "tag";
    el.innerText = "#" + tag;

    el.onclick = () => {
      if (activeTags.includes(tag)) {
        activeTags = activeTags.filter(t => t !== tag);
      } else {
        activeTags.push(tag);
      }
      render();
      renderTags();
    };

    if (activeTags.includes(tag)) el.classList.add("active");
    tagContainer.appendChild(el);
  });
}

function render() {
  const search = document.getElementById("search").value.toLowerCase();

  let filtered = clips.filter(c =>
    c.title.toLowerCase().includes(search)
  );

  if (activeTags.length) {
    filtered = filtered.filter(c =>
      activeTags.every(t => c.tags.includes(t))
    );
  }

  grid.innerHTML = "";
  count.innerText = `Найдено: ${filtered.length}`;

  filtered.forEach(c => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <img src="${c.image}">
      <div class="card-content">
        <h3>${c.title}</h3>
        <p>${c.desc}</p>

        <div class="tags">
          ${c.tags.map(t => `<span>#${t}</span>`).join("")}
        </div>

        <div class="actions">
          <a href="${c.link}" target="_blank">Открыть</a>
          <a href="${c.link}" download>Скачать</a>
        </div>
      </div>
    `;

    grid.appendChild(div);
  });
}

function resetSearch() {
  document.getElementById("search").value = "";
  activeTags = [];
  render();
  renderTags();
}

render();
renderTags();