const slides = [
  "/images/home_Carousel_Pic1.webp",
  "/images/home_Carousel_Pic2.webp",
  "/images/home_Carousel_Pic3.webp",
  "/images/home_Carousel_Pic4.webp",
  "/images/home_Carousel_Pic5.webp"
];

const bg1 = document.querySelector(".bg1");
const bg2 = document.querySelector(".bg2");

if (bg1 && bg2) {
  let current = 0;
  let active = bg1;
  let inactive = bg2;

  active.style.backgroundImage = `url(${slides[0]})`;
  active.style.opacity = 1;

  setInterval(() => {
    current = (current + 1) % slides.length;

    inactive.style.backgroundImage = `url(${slides[current]})`;
    inactive.style.opacity = 1;
    active.style.opacity = 0;

    [active, inactive] = [inactive, active];
  }, 5000);
}