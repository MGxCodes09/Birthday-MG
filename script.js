/* ================= PERSONAL SETTINGS =================
   Change the birthday below to the real date (YYYY-MM-DD).
   Example: "2005-01-10"
   The date is checked in this browser only; it is not secure authentication.
========================================================= */
const CONFIG = {
  birthday: "2010-12-13"
};

const $ = (id) => document.getElementById(id);
const pages = [...document.querySelectorAll(".page")];
let entered = "";
let stage = 0;
let countdownTimer = null;
let selectedPhotoUrls = [];

function showPage(number) {
  pages.forEach((page, index) => page.classList.toggle("active", index === number - 1));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function dateParts() {
  const [year, month, day] = CONFIG.birthday.split("-");
  return { year, month, day };
}

function updateDateUI() {
  const parts = [entered.slice(0, 4), entered.slice(4, 6), entered.slice(6, 8)];
  const ids = ["yearDisplay", "monthDisplay", "dayDisplay"];
  const placeholders = ["YYYY", "MM", "DD"];
  ids.forEach((id, i) => {
    const el = $(id);
    el.querySelector("span").textContent = parts[i] || placeholders[i];
    el.classList.toggle("done", (i === 0 && entered.length >= 4) || (i === 1 && entered.length >= 6) || (i === 2 && entered.length >= 8));
    el.classList.toggle("current", (i === 0 && entered.length < 4) || (i === 1 && entered.length >= 4 && entered.length < 6) || (i === 2 && entered.length >= 6 && entered.length < 8));
  });
  const labels = ["ENTER BIRTH YEAR", "ENTER BIRTH MONTH", "ENTER BIRTH DAY"];
  const hints = ["Enter 4 digits for the year", "Now enter 2 digits for the month", "Finally, enter 2 digits for the day"];
  stage = entered.length < 4 ? 0 : entered.length < 6 ? 1 : 2;
  $("stageLabel").textContent = labels[stage];
  $("entryHint").textContent = entered.length === 8 ? "Date entered. Ready to unlock!" : hints[stage];
  $("progressBar").style.width = (entered.length / 8 * 100) + "%";
  $("unlockBtn").disabled = entered.length !== 8;
  $("dateError").textContent = "";
}

function resetDate() { entered = ""; updateDateUI(); }
$("keypad").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.digit !== undefined && entered.length < 8) entered += button.dataset.digit;
  if (button.dataset.action === "back") entered = entered.slice(0, -1);
  if (button.dataset.action === "clear") entered = "";
  updateDateUI();
});
$("unlockBtn").addEventListener("click", () => {
  const correct = dateParts();
  if (entered === correct.year + correct.month + correct.day) {
    $("dateError").textContent = "";
    showPage(2);
    startCountdown();
  } else {
    $("dateError").textContent = "Oops! That date doesn't match. Try again ❤️";
    const card = document.querySelector(".date-lock");
    card.animate([{transform:"translateX(-5px)"},{transform:"translateX(5px)"},{transform:"translateX(-4px)"},{transform:"translateX(0)"}],{duration:300});
    resetDate();
  }
});

function startCountdown() {
  clearInterval(countdownTimer);
  $("countdownStage").classList.remove("hidden");
  $("cakeStage").classList.add("hidden");
  $("cakeInstruction").classList.add("hidden");
  $("afterBlow").classList.add("hidden");
  let count = 3;
  $("countNumber").textContent = count;
  $("countCaption").textContent = "GET READY!";
  countdownTimer = setInterval(() => {
    count -= 1;
    if (count > 0) {
      $("countNumber").textContent = count;
      $("countCaption").textContent = count === 2 ? "ALMOST THERE..." : "MAKE A WISH!";
      const balloon = document.querySelector(".balloon");
      balloon.animate([{transform:"scale(1)"},{transform:"scale(1.13)"},{transform:"scale(1)"}],{duration:450});
    } else {
      clearInterval(countdownTimer);
      $("countdownStage").classList.add("hidden");
      $("cakeStage").classList.remove("hidden");
      $("cakeInstruction").classList.remove("hidden");
    }
  }, 1000);
}

function blowCandles() {
  $("candles").classList.add("out");
  $("cakeInstruction").classList.add("hidden");
  $("afterBlow").classList.remove("hidden");
  launchConfetti(65);
}
$("blowBtn").addEventListener("click", blowCandles);
$("blowAltBtn").addEventListener("click", blowCandles);
$("toWishBtn").addEventListener("click", () => { showPage(3); launchConfetti(55); });
$("toGiftBtn").addEventListener("click", () => showPage(4));
$("toFinalBtn").addEventListener("click", () => { showPage(5); launchConfetti(45); });
$("replayBtn").addEventListener("click", () => {
  resetDate();
  $("candles").classList.remove("out");
  showPage(1);
});

function launchConfetti(amount = 35) {
  const colors = ["#f4a9c8","#f4d7a0","#ffffff","#c99bdf"];
  for (let i=0;i<amount;i++) {
    const piece = document.createElement("span");
    piece.textContent = Math.random() > .5 ? "✦" : "♥";
    piece.style.cssText = `position:fixed;z-index:15;left:${Math.random()*100}vw;top:-20px;color:${colors[i%colors.length]};font-size:${10+Math.random()*13}px;pointer-events:none;transition:transform ${2+Math.random()*2}s linear,opacity 3s;opacity:.95`;
    document.body.appendChild(piece);
    requestAnimationFrame(() => { piece.style.transform = `translate(${(Math.random()-.5)*150}px,110vh) rotate(${Math.random()*600}deg)`; piece.style.opacity = "0"; });
    setTimeout(() => piece.remove(), 4200);
  }
}

function setupSparkles() {
  const layer = $("sparkleLayer");
  for (let i=0;i<24;i++) {
    const star = document.createElement("span");
    star.className = "sparkle";
    star.textContent = i%3===0 ? "✦" : "·";
    star.style.left = Math.random()*100+"%";
    star.style.top = Math.random()*100+"%";
    star.style.fontSize = (7+Math.random()*12)+"px";
    star.style.animationDelay = Math.random()*4+"s";
    layer.appendChild(star);
  }
}

$("photoInput").addEventListener("change", (event) => {
  const files = [...event.target.files].filter(file => file.type.startsWith("image/")).slice(0,5);
  selectedPhotoUrls.forEach(URL.revokeObjectURL);
  selectedPhotoUrls = files.map(file => URL.createObjectURL(file));
  const collage = $("photoCollage");
  const slots = [...collage.querySelectorAll(".photo-slot")];
  slots.forEach((slot, index) => {
    slot.querySelector("img")?.remove();
    slot.classList.add("placeholder");
    if (selectedPhotoUrls[index]) {
      const img = document.createElement("img");
      img.src = selectedPhotoUrls[index];
      img.alt = "Friendship memory " + (index+1);
      slot.appendChild(img);
      slot.classList.remove("placeholder");
      slot.onclick = () => openPhoto(selectedPhotoUrls[index]);
    } else {
      slot.onclick = null;
    }
  });
  if (files.length) {
    $("photoInput").setAttribute("aria-label", files.length + " photos selected");
  }
});

function openPhoto(src) {
  $("modalImage").src = src;
  $("photoModal").classList.add("open");
}
function closePhoto() {
  $("photoModal").classList.remove("open");
  $("modalImage").src = "";
}
$("modalClose").addEventListener("click", closePhoto);
$("photoModal").addEventListener("click", (event) => { if (event.target === $("photoModal")) closePhoto(); });
document.addEventListener("keydown", (event) => { if (event.key === "Escape") closePhoto(); });

setupSparkles();
updateDateUI();


// Raj Birthday Song Player
(() => {
  const audio = document.getElementById("rajBirthdayAudio");
  const button = document.getElementById("rajMusicBtn");
  const icon = document.getElementById("rajMusicIcon");
  const label = document.getElementById("rajMusicLabel");

  if (!audio || !button || !icon || !label) return;

  button.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        await audio.play();
        icon.textContent = "Ⅱ";
        label.textContent = "Pause Song";
        button.setAttribute("aria-label", "Pause birthday song");
        button.setAttribute("aria-pressed", "true");
      } catch (error) {
        label.textContent = "Tap to Retry";
        console.error("Birthday song playback failed:", error);
      }
    } else {
      audio.pause();
      icon.textContent = "▶";
      label.textContent = "Play Song";
      button.setAttribute("aria-label", "Play birthday song");
      button.setAttribute("aria-pressed", "false");
    }
  });

  audio.addEventListener("ended", () => {
    icon.textContent = "▶";
    label.textContent = "Play Again";
    button.setAttribute("aria-label", "Play birthday song again");
    button.setAttribute("aria-pressed", "false");
  });
})();
