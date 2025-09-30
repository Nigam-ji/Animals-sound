// script.js (fixed with single sound control)

const imgs = document.querySelectorAll(".img");
const imgLength = imgs.length;
let currentAudio = null; // global audio holder

for (let i = 0; i < imgLength; i++) {
  imgs[i].addEventListener("click", () => {
    const classes = Array.from(imgs[i].classList);
    const animal = classes.find(c => c !== "img");
    if (!animal) return;
    playImg(animal);
    buttonAnimation(animal);
  });
}

document.addEventListener("keydown", (event) => {
  playImg(event.key);
  buttonAnimation(event.key);
});

function playImg(name) {
  if (!name) return;

  // Stop any sound currently playing
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }

  switch (name) {
    case "lion":
      currentAudio = new Audio("sounds/lion.mp3");
      break;
    case "tiger":
      currentAudio = new Audio("sounds/tiger.mp3");
      break;
    case "elephant":
      currentAudio = new Audio("sounds/elephant.mp3");
      break;
    case "monkey":
      currentAudio = new Audio("sounds/monkey.mp3");
      break;
    case "wolf":
      currentAudio = new Audio("sounds/wolf.mp3");
      break;
    case "horse":
      currentAudio = new Audio("sounds/horse.mp3");
      break;
    case "cat":
      currentAudio = new Audio("sounds/cat.mp3");
      break;
    case "dog":
      currentAudio = new Audio("sounds/dog.mp3");
      break;
    case "parrot":
      currentAudio = new Audio("sounds/parrot.mp3");
      break;
    case "bear":
      currentAudio = new Audio("sounds/bear.mp3");
      break;
    case "rhinoceros":
      currentAudio = new Audio("sounds/rhinoceros.mp3");
      break;
    case "cock":
      currentAudio = new Audio("sounds/cock.mp3");
      break;
    case "crow":
      currentAudio = new Audio("sounds/crow.mp3");
      break;
    case "zebra":
      currentAudio = new Audio("sounds/zebra.mp3");
      break;
    case "eagle":
      currentAudio = new Audio("sounds/eagle.mp3");
      break;
    default:
      currentAudio = null;
      return;
  }

  currentAudio.play();
}

function buttonAnimation(currentKey) {
  if (!currentKey) return;
  const activeButton = document.querySelector("." + CSS.escape(currentKey));
  if (!activeButton) return;
  activeButton.classList.add("clicked");

  setTimeout(() => {
    activeButton.classList.remove("clicked");
  }, 100);
}
