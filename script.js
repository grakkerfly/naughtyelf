function editLinks() {
  return {
    twitter: "https://x.com/the_naughtyelf",
    pumpfun: "https://pump.fun/coin/7JJ8LQt5efNmR7tgMX2BWr1LzjF2YXSjYfdwd6DYpump"
  };
}

const links = editLinks();

document.querySelectorAll("[data-social]").forEach((link) => {
  link.href = links[link.dataset.social];
});

const snow = document.querySelector(".snow");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reducedMotion) {
  for (let index = 0; index < 24; index += 1) {
    const flake = document.createElement("span");
    flake.className = "flake";
    flake.textContent = index % 6 === 0 ? "$" : "❄";
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.fontSize = `${12 + Math.random() * 12}px`;
    flake.style.animationDuration = `${9 + Math.random() * 14}s`;
    flake.style.animationDelay = `${-Math.random() * 23}s`;
    flake.style.opacity = `${0.3 + Math.random() * 0.5}`;
    snow.appendChild(flake);
  }
}

const messages = [
  "Santa found your browser history. The reindeer are crying.",
  "ERROR 420: the nice list could not be found.",
  "Your stocking contains one unpaid invoice.",
  "The elf has opened 47 leveraged positions on your family computer.",
  "Christmas has been moved to an undisclosed offshore location."
];

const elfAlert = document.querySelector("#elf-alert");
const naughtyButton = document.querySelector("#naughty-button");
let lastFocus;
let messageIndex = 0;

naughtyButton.addEventListener("click", () => {
  lastFocus = document.activeElement;
  document.querySelector("#alert-message").textContent = messages[messageIndex % messages.length];
  messageIndex += 1;
  elfAlert.hidden = false;
  document.querySelector("#accept-alert").focus();
});

function closeAlert() {
  elfAlert.hidden = true;
  lastFocus?.focus();
}

document.querySelector("#close-alert").addEventListener("click", closeAlert);
document.querySelector("#accept-alert").addEventListener("click", closeAlert);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !elfAlert.hidden) {
    closeAlert();
  }
});

const soundButton = document.querySelector("#sound-button");
let audioContext;
let musicTimer;
let noteIndex = 0;
const notes = [659, 659, 659, 0, 659, 659, 659, 0, 659, 784, 523, 587, 659, 0, 0, 0, 698, 698, 698, 698, 698, 659, 659, 659, 659, 587, 587, 659, 587, 784, 0, 0];

function playNote() {
  const frequency = notes[noteIndex % notes.length];
  noteIndex += 1;

  if (!frequency) {
    return;
  }

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = "square";
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0.018, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.17);
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.19);
}

soundButton.addEventListener("click", async () => {
  if (musicTimer) {
    clearInterval(musicTimer);
    musicTimer = undefined;
    soundButton.textContent = "SOUND: OFF";
    soundButton.setAttribute("aria-pressed", "false");
    return;
  }

  try {
    audioContext ??= new (window.AudioContext || window.webkitAudioContext)();
    await audioContext.resume();
    playNote();
    musicTimer = setInterval(playNote, 210);
    soundButton.textContent = "SOUND: ON";
    soundButton.setAttribute("aria-pressed", "true");
  } catch {
    soundButton.textContent = "SOUND: UNAVAILABLE";
  }
});

document.querySelectorAll("video").forEach((video) => {
  video.addEventListener("play", () => {
    document.querySelectorAll("video").forEach((other) => {
      if (other !== video) {
        other.pause();
      }
    });

    if (musicTimer) {
      soundButton.click();
    }
  });
});

try {
  const visits = Number(localStorage.getItem("naughty-elf-visits") || 0) + 1;
  localStorage.setItem("naughty-elf-visits", String(visits));
  document.querySelector("#visitor-counter").textContent = String(69420 + visits).padStart(9, "0");
} catch {
  document.querySelector("#visitor-counter").textContent = "000069420";
}
