export function initScrollReveal() {
  const blocks = document.querySelectorAll(".block");
  if (!blocks.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      }
    });
  });

  blocks.forEach(b => observer.observe(b));
}