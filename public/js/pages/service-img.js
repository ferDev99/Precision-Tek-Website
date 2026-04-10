/******/ (() => { // webpackBootstrap
/*!*******************************************!*\
  !*** ./resources/js/pages/service-img.js ***!
  \*******************************************/
document.addEventListener('DOMContentLoaded', function () {
  var links = document.querySelectorAll('.s88-autoservice__link');
  var mainImg = document.getElementById('main-service-img');
  var serviceSection = document.getElementById('service');
  links.forEach(function (link) {
    link.addEventListener('click', function () {
      links.forEach(function (l) {
        return l.classList.remove('active');
      });
      this.classList.add('active');
      var newSrc = this.getAttribute('data-image');
      mainImg.style.opacity = '0.5';
      setTimeout(function () {
        mainImg.src = newSrc;
        serviceSection.style.backgroundImage = "linear-gradient(0deg,#12121212, #12121212), linear-gradient(180deg,#00000000, #000000), url('".concat(newSrc, "')");
        mainImg.style.opacity = '1';
      }, 300);
    });
  });
});
/******/ })()
;