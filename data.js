console.log("자료실 시작!");


/* ───────── 지난주 복습 : 수업안 드롭다운 (미리 넣어 둠) ───────── */

const menuBtn = document.querySelector("#menuBtn");
const dropdown = document.querySelector("#dropdown");

menuBtn.addEventListener("click", () => {
  dropdown.classList.toggle("show");
});


/* ───────── 햄버거 메뉴 (홈의 script.js와 같은 코드, 미리 넣어 둠) ───────── */

const hamburger = document.querySelector("#hamburger");
const menu = document.querySelector(".menu");

hamburger.addEventListener("click", () => {
  menu.classList.toggle("open");
});


/* ───────── 사진 갤러리 (완성, 코드 읽기용) ───────── */

const bigPhoto = document.querySelector("#bigPhoto");
const thumbs = document.querySelectorAll(".thumb");

thumbs.forEach(thumb => {
  thumb.addEventListener("click", () => {
    bigPhoto.src = thumb.src;
  });
});
