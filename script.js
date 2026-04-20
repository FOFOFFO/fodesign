// 轮播图片数组 —— 后期只维护这里！
const slides = [
  "images/home_Carousel_Pic1.webp",
  "images/home_Carousel_Pic2.webp",
  "images/home_Carousel_Pic3.webp",
  "images/home_Carousel_Pic4.webp",
  "images/home_Carousel_Pic5.webp"
];

// 读取两层背景
const bg1 = document.querySelector(".bg1");
const bg2 = document.querySelector(".bg2");

let currentIndex = 0;
let active = bg1;
let inactive = bg2;

// 初始化第一张
active.style.backgroundImage = `url(${slides[currentIndex]})`;
active.style.opacity = 1;

// 轮播主逻辑：交叉叠化
setInterval(() => {
  currentIndex = (currentIndex + 1) % slides.length;
  
  inactive.style.backgroundImage = `url(${slides[currentIndex]})`;
  inactive.style.opacity = 1;
  active.style.opacity = 0;
  
  // 交换层级
  [active, inactive] = [inactive, active];
}, 5000); // 每张 5 秒