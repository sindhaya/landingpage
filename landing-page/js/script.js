const exhibitionSlides = document.querySelector(".exhibition__slides");
const exhibitionCards = document.querySelectorAll(".exhibition__card");
let exhibitionIndex = 0;

function showExhibitionSlide(index) {
  const cardWidth = exhibitionCards[0].offsetWidth + 16; // account for margin
  exhibitionSlides.style.transform = `translateX(-${index * cardWidth}px)`;
}

// Next Button
document
  .querySelector(".exhibition__control--next")
  .addEventListener("click", () => {
    exhibitionIndex = (exhibitionIndex + 1) % exhibitionCards.length;
    showExhibitionSlide(exhibitionIndex);
  });

// Prev Button
document
  .querySelector(".exhibition__control--prev")
  .addEventListener("click", () => {
    exhibitionIndex =
      (exhibitionIndex - 1 + exhibitionCards.length) % exhibitionCards.length;
    showExhibitionSlide(exhibitionIndex);
  });

// Form Submit
document.querySelector(".hero__form").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thank you! We’ll contact you soon.");
});
