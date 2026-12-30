const cover = document.getElementById("cover"),
  inside = document.getElementById("inside"),
  reduced = matchMedia("(prefers-reduced-motion: reduce)");
const stars = document.getElementById("sparkles");
for (let i = 0; i < 38; i++) {
  const s = document.createElement("span");
  s.className = "star";
  s.textContent = i % 4 === 0 ? "✦" : "·";
  s.style.left = ((i * 43.91 + 8) % 100) + "%";
  s.style.top = ((i * 29.31 + 12) % 100) + "%";
  s.style.fontSize = 8 + (i % 6) * 4 + "px";
  s.style.animationDelay = -(i % 10) / 2 + "s";
  stars.append(s);
}
function openGift() {
  cover.classList.add("opened");
  inside.hidden = false;
  document.getElementById("open").setAttribute("aria-expanded", "true");
  document.getElementById("envelope").setAttribute("aria-expanded", "true");
  setTimeout(
    () => inside.scrollIntoView({ behavior: reduced.matches ? "auto" : "smooth" }),
    reduced.matches ? 0 : 600,
  );
}
document.getElementById("open").addEventListener("click", openGift);
document.getElementById("envelope").addEventListener("click", openGift);
const letterButton = document.getElementById("letterButton"),
  letter = document.getElementById("letterContent");
letterButton.addEventListener("click", () => {
  const show = letter.hidden;
  letter.hidden = !show;
  letterButton.setAttribute("aria-expanded", String(show));
  letterButton.textContent = show ? "Затвори писмото" : "Отвори писмото";
  if (show) letter.scrollIntoView({ behavior: reduced.matches ? "auto" : "smooth", block: "start" });
});
document.getElementById("celebrate").addEventListener("click", () => {
  if (reduced.matches) {
    document.getElementById("hug").textContent = "Прегръщаме те силно! ♥";
    return;
  }
  for (let i = 0; i < 50; i++) {
    const p = document.createElement("span");
    p.className = "confetti";
    p.textContent = ["♥", "✧", "✦"][i % 3];
    p.setAttribute("aria-hidden", "true");
    p.style.left = Math.random() * 100 + "vw";
    p.style.animationDelay = Math.random() * 0.7 + "s";
    p.style.color = ["#bb6a7e", "#d0a45f", "#e4abae"][i % 3];
    document.body.append(p);
    setTimeout(() => p.remove(), 3300);
  }
});
// Only one video plays at a time.
const clips = document.querySelectorAll(".clip video");
clips.forEach((v) =>
  v.addEventListener("play", () => clips.forEach((other) => other !== v && other.pause())),
);
