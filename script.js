const sidebar = document.querySelector(".sidebar");
const hamburger = document.querySelector(".hanburger");
const ham = document.querySelector(".ham");
const cross = document.querySelector(".cross");

function setMenu(open) {
  if (window.innerWidth > 900) {
    sidebar.classList.remove("sidebarGo");
    ham.style.display = "none";
    cross.style.display = "none";
    return;
  }
  sidebar.classList.toggle("sidebarGo", !open);

  ham.style.display = open ? "none" : "inline";
  cross.style.display = open ? "inline" : "none";
}
// Initial menu setting
setMenu(window.innerWidth > 900);
// Open and close menu
hamburger.addEventListener("click", () => {
  const isClosed = sidebar.classList.contains("sidebarGo");
  setMenu(isClosed);
});
// Adjust menu when screen changes
window.addEventListener("resize", () => {
  setMenu(window.innerWidth > 900);
});
