/******/ (() => { // webpackBootstrap
/*!******************************************!*\
  !*** ./resources/js/library/carousel.js ***!
  \******************************************/
var crslTrck = document.getElementById("relatedTire");
var crslPrvBtn = document.getElementById("carouselPrevButton");
var crslNxtBtn = document.getElementById("carouselNextButton");
if (crslTrck && crslPrvBtn && crslNxtBtn) {
  var updateMainCarousel = function updateMainCarousel() {
    var offset = -currentIndex * (cardWidth + gap);
    crslTrck.style.transform = "translateX(".concat(offset, "px)");
  };
  var currentIndex = 0;
  var cardWidth = 345;
  var gap = 20;
  var cardsToShow = 4;
  crslPrvBtn.addEventListener("click", function () {
    if (currentIndex > 0) {
      currentIndex--;
    } else {
      currentIndex = maxIndex;
    }
    updateMainCarousel();
  });
  crslNxtBtn.addEventListener("click", function () {
    var totalCards = crslTrck.children.length;
    var maxIndex = Math.max(0, totalCards - cardsToShow);
    if (currentIndex < maxIndex) {
      currentIndex++;
    } else {
      currentIndex = 0;
    }
    updateMainCarousel();
  });
  updateMainCarousel();
}
/******/ })()
;