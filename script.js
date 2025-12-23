const startBtn = document.getElementById("startBtn");
const poem = document.getElementById("poem");
const video = document.getElementById("bgVideo");
const finalMessage = document.getElementById("finalMessage");

let fallInterval;

startBtn.addEventListener("click", () => {
  startBtn.style.display = "none";
  poem.classList.remove("hidden");

  // ▶️ Play video WITH audio after click
  video.volume = 0.7;
  video.play();

  // Fade video in
  video.classList.add("playing");

  // Snow + roses
  fallInterval = setInterval(createFall, 300);
});

// Yes buttons
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("yesBtn")) {
    poem.classList.add("hidden");
    finalMessage.classList.remove("hidden");

    for (let i = 0; i < 35; i++) {
      createHeart();
    }
  }
});

function createFall() {
  const item = document.createElement("div");
  item.classList.add("fall");

  const symbols = ["❄️", "🌹"];
  item.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];

  item.style.left = Math.random() * window.innerWidth + "px";
  item.style.fontSize = Math.random() * 14 + 14 + "px";
  item.style.animationDuration = Math.random() * 4 + 6 + "s";

  document.body.appendChild(item);
  setTimeout(() => item.remove(), 10000);
}

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "❤️";

  heart.style.left = Math.random() * window.innerWidth + "px";
  heart.style.fontSize = Math.random() * 10 + 20 + "px";

  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 3000);
}
