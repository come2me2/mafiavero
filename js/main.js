const nav = document.getElementById("nav");
const menuBtn = document.getElementById("menuBtn");
const modal = document.getElementById("videoModal");
const yt = document.getElementById("yt");
const packField = document.getElementById("packField");

menuBtn.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => nav.classList.remove("open"));
});

document.getElementById("openVideo").addEventListener("click", () => {
  yt.src = "https://www.youtube.com/embed/YMUi2GlIfbw?autoplay=1";
  modal.classList.add("open");
});

document.getElementById("closeVideo").addEventListener("click", closeVideo);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeVideo();
});

function closeVideo() {
  modal.classList.remove("open");
  yt.src = "";
}

document.querySelectorAll("[data-pack]").forEach((el) => {
  el.addEventListener("click", () => {
    packField.value = el.dataset.pack;
  });
});

document.getElementById("leadForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.target;
  const date = form.date.value;
  const guests = form.guests.value;
  const phone = form.phone.value.trim();
  const pack = packField.value;
  const err = document.getElementById("formErr");
  err.textContent = "";

  if (!date || !guests || guests < 7 || phone.length < 7) {
    err.textContent = "Нужны дата, от 7 гостей и телефон.";
    return;
  }

  const text = [
    "Здравствуйте. Нужны сценарий и смета на мафию.",
    pack ? `Пакет: ${pack}.` : "",
    `Дата: ${date}.`,
    `Гостей: ${guests}.`,
    `Телефон: ${phone}.`,
  ]
    .filter(Boolean)
    .join(" ");

  document.getElementById("formOk").classList.add("show");
  window.open(`https://wa.me/375295413413?text=${encodeURIComponent(text)}`, "_blank");
});
