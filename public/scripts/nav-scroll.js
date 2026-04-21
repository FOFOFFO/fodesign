export function initNavScroll() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > window.innerHeight * 0.05) {
      header.classList.add("fixed");
    } else {
      header.classList.remove("fixed");
    }
  });
}