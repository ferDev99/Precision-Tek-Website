/******/ (() => { // webpackBootstrap
/*!********************************************!*\
  !*** ./resources/js/layouts/navigation.js ***!
  \********************************************/
// =========================================
// OFFCANVAS
// =========================================
document.addEventListener("DOMContentLoaded", function () {
  var offcanvas = document.querySelector(".s88-offcanvas");
  if (offcanvas) {
    var openBtn = document.getElementById("openBtn");
    var closeBtn = document.getElementById("closeBtn");
    if (openBtn && offcanvas) {
      openBtn.addEventListener("click", function () {
        offcanvas.classList.add("s88-is-active");
        document.body.style.overflow = "hidden";
      });
    }
    if (closeBtn && offcanvas) {
      closeBtn.addEventListener("click", function () {
        offcanvas.classList.remove("s88-is-active");
        document.body.style.overflow = "auto";
      });
    }
  }
});

// =========================================
// DROPDOWN
// =========================================
document.addEventListener("DOMContentLoaded", function () {
  var vehicleTypeBtn = document.getElementById("vehicleTypeBtn");
  if (vehicleTypeBtn) {
    var parentLi = vehicleTypeBtn.parentElement;
    var icon = vehicleTypeBtn.querySelector("i");
    vehicleTypeBtn.addEventListener("click", function (e) {
      e.preventDefault(); // Stop the <a> from reloading/jumping

      // 1. Toggle the active class for the dropdown slide
      parentLi.classList.toggle("active");

      // 2. Toggle the icon between plus and minus
      if (parentLi.classList.contains("active")) {
        icon.classList.replace("bx-plus", "bx-minus");
      } else {
        icon.classList.replace("bx-minus", "bx-plus");
      }
    });
  }
});
document.addEventListener("DOMContentLoaded", function () {
  var tireSizeBtn = document.getElementById("tireSizeBtn");
  if (tireSizeBtn) {
    var parentLi = tireSizeBtn.parentElement; // The .tire-mega li
    var icon = tireSizeBtn.querySelector("i");
    tireSizeBtn.addEventListener("click", function (e) {
      e.preventDefault(); // Stop the <a> from reloading/jumping

      // 1. Toggle the active class for the dropdown slide
      parentLi.classList.toggle("active");

      // 2. Toggle the icon between plus and minus
      if (parentLi.classList.contains("active")) {
        icon.classList.replace("bx-plus", "bx-minus");
      } else {
        icon.classList.replace("bx-minus", "bx-plus");
      }
    });
  }
});
document.addEventListener("DOMContentLoaded", function () {
  var tiresOffcanvasBtn = document.getElementById("tiresOffcanvasBtn");
  if (tiresOffcanvasBtn) {
    var parentLi = tiresOffcanvasBtn.parentElement;
    var icon = tiresOffcanvasBtn.querySelector("i");
    tiresOffcanvasBtn.addEventListener("click", function (e) {
      e.preventDefault();
      parentLi.classList.toggle("active");
      if (parentLi.classList.contains("active")) {
        icon.classList.replace("bx-plus", "bx-minus");
      } else {
        icon.classList.replace("bx-minus", "bx-plus");
      }
    });
  }
});
document.addEventListener("DOMContentLoaded", function () {
  var servicesOffcanvasBtn = document.getElementById("servicesOffcanvasBtn");
  if (servicesOffcanvasBtn) {
    var parentLi = servicesOffcanvasBtn.parentElement;
    var icon = servicesOffcanvasBtn.querySelector("i");
    servicesOffcanvasBtn.addEventListener("click", function (e) {
      e.preventDefault();
      parentLi.classList.toggle("active");
      if (parentLi.classList.contains("active")) {
        icon.classList.replace("bx-plus", "bx-minus");
      } else {
        icon.classList.replace("bx-minus", "bx-plus");
      }
    });
  }
});
/******/ })()
;