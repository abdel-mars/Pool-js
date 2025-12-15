import { places } from "./where-do-we-go.data.js";

export function explore() {
  const getDegree = (coordinates) => {
    const north = coordinates.includes("N");
    const degree = coordinates.split("'")[0].replace("°", ".");
    return north ? Number(degree) : -Number(degree);
  };

  const fileBase = (name) =>
    name.split(",")[0].toLowerCase().split(" ").join("-");

  const sorted = [...places].sort(
    (a, b) => getDegree(b.coordinates) - getDegree(a.coordinates)
  );

  sorted.forEach((p) => {
    const sec = document.createElement("section");
    const img = `./where-do-we-go_images/${fileBase(p.name)}.jpg`;
    sec.style.background = `url(${img}) center / cover no-repeat`;
    document.body.appendChild(sec);
  });

  const loc = document.createElement("a");
  loc.className = "location";
  loc.target = "_blank";
  document.body.appendChild(loc);

  const dir = document.createElement("div");
  dir.className = "direction";
  dir.textContent = "N";
  document.body.appendChild(dir);

  let lastY = window.pageYOffset || window.scrollY || 0;

  const setUI = (idx) => {
    const i = Math.max(0, Math.min(sorted.length - 1, idx));
    const p = sorted[i];
    loc.style.color = p.color;
    loc.textContent = `${p.name}\n${p.coordinates}`;
    const jsHref = `javascript:/* ${p.coordinates} */ void 0; //google.com/maps?q=${p.coordinates}`;
    loc.setAttribute("href", jsHref);
  };

  const onScroll = () => {
    const y = window.pageYOffset || window.scrollY || 0;
    dir.textContent = y < lastY ? "N" : "S";
    lastY = y;
    setUI(Math.round(y / window.innerHeight));
  };

  setUI(0);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
}
