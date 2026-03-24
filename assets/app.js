const REPOS = [
  {
    fullName: "spec-mate/frontend",
    url: "https://github.com/spec-mate/frontend",
    note: "",
  },
  {
    fullName: "kimse0ngjun/via",
    url: "https://github.com/kimse0ngjun/via",
    note: "",
  },
  {
    fullName: "jeonginh0/daelong-web",
    url: "https://github.com/jeonginh0/daelong-web",
    note: "",
  },
  {
    fullName: "wave-in-deu/WAVE",
    url: "https://github.com/wave-in-deu/WAVE",
    note: "",
  },
  {
    fullName: "kimse0ngjun/walkwalkwalk",
    url: "https://github.com/kimse0ngjun/walkwalkwalk",
    note: "",
  },
];

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") node.className = v;
    else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v);
  }
  for (const child of children) {
    if (child == null) continue;
    node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
  }
  return node;
}

function normalize(s) {
  return (s || "").toLowerCase();
}

function render(list) {
  const grid = document.getElementById("grid");
  grid.innerHTML = "";

  if (!list.length) {
    grid.appendChild(
      el("div", { class: "card" }, [
        el("div", { class: "repo" }, ["No matching repositories"]),
        el("p", { class: "desc" }, ["Try a different search term."])
      ])
    );
    return;
  }

  for (const r of list) {
    const card = el("article", { class: "card" }, [
      el("div", { class: "card-top" }, [
        el("div", {}, [
          el("div", { class: "repo" }, [r.fullName]),
        ]),
        el("span", { class: "badge" }, ["GitHub"]),
      ]),
      el("p", { class: "desc" }, [r.note || "Repository link"]),
      el("div", { class: "card-actions" }, [
        el("a", { class: "btn", href: r.url, target: "_blank", rel: "noreferrer" }, ["Open repo"]),
        el("a", { class: "btn btn-secondary", href: `${r.url}#readme`, target: "_blank", rel: "noreferrer" }, ["README"]),
      ])
    ]);
    grid.appendChild(card);
  }
}

function init() {
  const search = document.getElementById("search");
  render(REPOS);

  search.addEventListener("input", () => {
    const q = normalize(search.value);
    if (!q) return render(REPOS);
    const filtered = REPOS.filter(r => normalize(r.fullName).includes(q) || normalize(r.note).includes(q));
    render(filtered);
  });
}

document.addEventListener("DOMContentLoaded", init);