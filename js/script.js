const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeText = document.getElementById("themeText");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// โหลดธีมที่เคยเลือกไว้ หากยังไม่เคยเลือกจะเริ่มด้วย Light mode
const savedTheme = localStorage.getItem("thai-kitchen-theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark");
}
updateThemeButton();

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const currentTheme = document.body.classList.contains("dark") ? "dark" : "light";
  localStorage.setItem("thai-kitchen-theme", currentTheme);
  updateThemeButton();
});

function updateThemeButton() {
  const isDark = document.body.classList.contains("dark");
  themeIcon.textContent = isDark ? "☀️" : "🌙";
  themeText.textContent = isDark ? "Light mode" : "Dark mode";
  themeToggle.setAttribute("aria-label", isDark ? "เปลี่ยนเป็น Light mode" : "เปลี่ยนเป็น Dark mode");
}

// เมนูนำทางสำหรับหน้าจอขนาดเล็ก
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// เปิดรายละเอียดสูตรอาหารที่ตรงกับปุ่มที่กด
document.querySelectorAll(".detail-button").forEach((button) => {
  button.addEventListener("click", () => {
    const targetId = button.dataset.target;
    const targetPanel = document.getElementById(targetId);
    const isExpanded = button.getAttribute("aria-expanded") === "true";

    document.querySelectorAll(".recipe-panel").forEach((panel) => {
      panel.classList.remove("active-panel");
    });
    document.querySelectorAll(".detail-button").forEach((item) => {
      item.setAttribute("aria-expanded", "false");
      item.querySelector("span").textContent = "＋";
    });

    if (!isExpanded) {
      targetPanel.classList.add("active-panel");
      button.setAttribute("aria-expanded", "true");
      button.querySelector("span").textContent = "−";
      targetPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// ค้นหาเมนูจากชื่ออาหาร
const recipeSearch = document.getElementById("recipeSearch");
const recipeCards = document.querySelectorAll(".recipe-card");
const noResults = document.getElementById("noResults");

recipeSearch.addEventListener("input", () => {
  const keyword = recipeSearch.value.trim().toLowerCase();
  let visibleCount = 0;

  recipeCards.forEach((card) => {
    const name = card.dataset.name.toLowerCase();
    const isMatch = name.includes(keyword);
    card.hidden = !isMatch;
    if (isMatch) visibleCount++;
  });

  noResults.hidden = visibleCount !== 0;
});
