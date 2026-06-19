/*Geçiş yumuşatma */
const rows = document.querySelectorAll('.service-row');

window.addEventListener('scroll', () => {
  rows.forEach(row => {
    const top = row.getBoundingClientRect().top;

    if(top < window.innerHeight - 100){
      row.classList.add('show');
    }
  });
});

/* Yukarı kaydır */

/* sayaç */
document.addEventListener("DOMContentLoaded", () => {
  const counter = document.querySelector(".counter");

  let count = 0;
  const target = 11;

  const updateCounter = () => {
    if (count < target) {
      count++;
      counter.textContent = count;
      setTimeout(updateCounter, 120);
    }
  };

  updateCounter();
});

/*navbar */
const current = location.pathname.split("/").pop();

document.querySelectorAll("nav a").forEach(link=>{
  if(link.getAttribute("href") === current){
    link.classList.add("active");
  }
});