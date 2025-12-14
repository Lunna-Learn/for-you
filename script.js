const steps = {
  1: document.getElementById("step-1"),
  2: document.getElementById("step-2"),
  3: document.getElementById("step-3"),
};

const btnHai = document.getElementById("btnHai");
const btnMau = document.getElementById("btnMau");
const btnTidak = document.getElementById("btnTidak");

const photo = document.getElementById("photo");
const indicator = document.getElementById("page-indicator");
const caption = document.createElement("p");

const bgMusic = document.getElementById("bgMusic");

bgMusic.volume = 0.3;

document.addEventListener("DOMContentLoaded", () => {
  bgMusic.play().catch(() => {});
  createFloatingHearts();
  createStarfield();
});

caption.className = "caption";
document.getElementById("step-3").appendChild(caption);

const pages = [
  { img: "1.jpg", text: "anjink, cakep cook" },
  { img: "2.jpg", text: "aakhhh, cakep jink" },
  { img: "3.jpg", text: "oomagaaaaa ♥️" },
  { img: "4.jpg", text: "cakep amat neng" },
  { img: "5.jpg", text: "sksksksksksdbswn" },
  { img: "6.jpg", text: "ndoro ayu ♥️" },
  { img: "7.jpg", text: "inikan my ..." },
  { img: "8.jpg", text: "my fair lady inimah" },
  { img: "9.jpg", text: "♥️♥️♥️" },
];

let currentPage = 0;

function showStep(number) {
  Object.values(steps).forEach((step) => step.classList.remove("active"));
  steps[number].classList.add("active");
}

btnHai.onclick = () => {
  showStep(2);
};

btnTidak.onclick = () => {
  btnTidak.remove();
  btnMau.textContent = "harus mw 😌";
};

btnMau.onclick = () => {
  showLoadingAnimation();
  setTimeout(() => {
    showStep(3);
  }, 2000);
};

function updatePhoto() {
  photo.style.opacity = "0";
  photo.style.transform = "scale(0.95) rotateY(-10deg)";
  caption.style.opacity = "0";

  setTimeout(() => {
    photo.src = `img/${pages[currentPage].img}`;
    caption.textContent = pages[currentPage].text;
    indicator.textContent = `${currentPage + 1} / ${pages.length}`;

    photo.style.opacity = "1";
    photo.style.transform = "scale(1) rotateY(0deg)";

    typeWriterEffect(caption);
  }, 200);
}

function typeWriterEffect(element) {
  const text = element.textContent;
  element.textContent = "";
  element.style.opacity = "1";
  let index = 0;

  const type = () => {
    if (index < text.length) {
      element.textContent += text.charAt(index);
      index++;
      setTimeout(type, 30);
    }
  };
  type();
}

const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

if (prevBtn) {
  prevBtn.onclick = () => {
    if (currentPage > 0) {
      currentPage--;
      updatePhoto();
    }
  };
}

if (nextBtn) {
  nextBtn.onclick = () => {
    if (currentPage < pages.length - 1) {
      currentPage++;
      updatePhoto();
    } else {
      showEndMessage();
    }
  };
}

function showEndMessage() {
  const modal = document.createElement("div");
  modal.className = "love-modal";
  modal.innerHTML = `
    <div class="love-content">
      <h2>lop yuuu 💗</h2>
      <p>terima kasih udah mw liat yaa 🥺💕</p>
      <button onclick="location.reload()">start ulang</button>
    </div>
  `;
  document.body.appendChild(modal);

  createConfetti();
}

function createConfetti() {
  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement("div");
    confetti.className = "confetti";
    confetti.style.left = Math.random() * 100 + "%";
    confetti.style.delay = Math.random() * 0.5 + "s";
    document.body.appendChild(confetti);

    setTimeout(() => confetti.remove(), 3000);
  }
}

function showLoadingAnimation() {
  const overlay = document.createElement("div");
  overlay.className = "loading-overlay";
  overlay.innerHTML = `
    <div class="loading-container">
      <div class="heart heart1">♥️</div>
      <div class="heart heart2">💕</div>
      <div class="heart heart3">💗</div>
      <p class="loading-text">siap-siap...</p>
    </div>
  `;
  document.body.appendChild(overlay);

  setTimeout(() => {
    overlay.style.opacity = "0";
    setTimeout(() => overlay.remove(), 500);
  }, 1500);
}

function createFloatingHearts() {
  setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "floating-heart";
    heart.textContent = ["♥️", "💕", "💗", "💖"][Math.floor(Math.random() * 4)];
    heart.style.left = Math.random() * 100 + "%";
    heart.style.bottom = "-50px";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 3000);
  }, 800);
}

function createStarfield() {
  const starsContainer = document.createElement("div");
  starsContainer.className = "starfield";
  document.body.insertBefore(starsContainer, document.body.firstChild);

  for (let i = 0; i < 50; i++) {
    const star = document.createElement("div");
    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";
    starsContainer.appendChild(star);
  }
}

updatePhoto();
