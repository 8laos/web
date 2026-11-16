console.log("11주차 시작!");


const menuBtn = document.querySelector("#menuBtn");
const dropdown = document.querySelector("#dropdown");

menuBtn.addEventListener("click", () => {
  dropdown.classList.toggle("show");
});


const likeBtn = document.querySelector("#likeBtn");
const likeCount = document.querySelector("#likeCount");
let likes = 0;

likeBtn.addEventListener("click", () => {
  likes = likes + 1;
  likeCount.textContent = likes;
  if (likes >= 10) {
    likeCount.textContent = "인기폭발!"
  }
});


/* ───────── 오늘 코드는 아래에 추가 ───────── */

const guestName = document.querySelector("#guestName");
const preview = document.querySelector("#preview");

guestName.addEventListener("input", () => {
  preview.textContent = guestName.value + "님, 반갑습니다!"
}
)

const cards = document.querySelectorAll(".card");

cards.forEach(card => {
  card.addEventListener("click", () =>{
    card.classList.toggle("selected");
  });
});