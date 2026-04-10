/******/ (() => { // webpackBootstrap
/*!**********************************************!*\
  !*** ./resources/js/library/dropdown-btn.js ***!
  \**********************************************/
document.addEventListener("DOMContentLoaded", function () {
  var vehicleTypeBtn = document.getElementById("vehicleTypeBtn");
  if (vehicleTypeBtn) {
    var parentLi = vehicleTypeBtn.parentElement; // The .tire-mega li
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
  var tiresFamilyBtn = document.getElementById("tiresFamilyBtn");
  if (tiresFamilyBtn) {
    var parentLi = tiresFamilyBtn.parentElement;
    var icon = tiresFamilyBtn.querySelector("i");
    tiresFamilyBtn.addEventListener("click", function (e) {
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
  var vehicleTypeBtn = document.getElementById("vehicleTypeBtn");
  if (vehicleTypeBtn) {
    var parentLi = vehicleTypeBtn.parentElement;
    var icon = vehicleTypeBtn.querySelector("i");
    vehicleTypeBtn.addEventListener("click", function (e) {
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
  var tiresSizeBtn = document.getElementById("tiresSizeBtn");
  if (tiresSizeBtn) {
    var parentLi = tiresSizeBtn.parentElement;
    var icon = tiresSizeBtn.querySelector("i");
    tiresSizeBtn.addEventListener("click", function (e) {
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

// ====== FINDER TIRE =====
document.addEventListener("DOMContentLoaded", function () {
  var dropdownLinks = document.querySelectorAll(".s88-catalogue__finder-link");
  dropdownLinks.forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      var parentLi = this.parentElement;
      var icon = this.querySelector("i");
      parentLi.classList.toggle("active");
      if (icon.classList.contains("bx-chevron-down")) {
        icon.classList.replace("bx-chevron-down", "bx-chevron-up");
      } else {
        icon.classList.replace("bx-chevron-up", "bx-chevron-down");
      }
      dropdownLinks.forEach(function (otherLink) {
        var otherParent = otherLink.parentElement;
        var otherIcon = otherLink.querySelector("i");
        if (otherParent !== parentLi) {
          otherParent.classList.remove("active");
          otherIcon.classList.replace("bx-chevron-up", "bx-chevron-down");
        }
      });
    });
  });
  document.addEventListener("click", function (e) {
    dropdownLinks.forEach(function (link) {
      var parentLi = link.parentElement;
      var icon = link.querySelector("i");
      if (!parentLi.contains(e.target)) {
        parentLi.classList.remove("active");
        if (icon.classList.contains("bx-chevron-up")) {
          icon.classList.replace("bx-chevron-up", "bx-chevron-down");
        }
      }
    });
  });
});
document.addEventListener("DOMContentLoaded", function () {
  var dropdownLinks = document.querySelectorAll(".s88-catalogue__dropdown-link");
  dropdownLinks.forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      var parentLi = this.parentElement;
      var icon = this.querySelector("i");
      parentLi.classList.toggle("active");
      if (icon.classList.contains("bx-chevron-down")) {
        icon.classList.replace("bx-chevron-down", "bx-chevron-up");
      } else {
        icon.classList.replace("bx-chevron-up", "bx-chevron-down");
      }
      dropdownLinks.forEach(function (otherLink) {
        var otherParent = otherLink.parentElement;
        var otherIcon = otherLink.querySelector("i");
        if (otherParent !== parentLi) {
          otherParent.classList.remove("active");
          otherIcon.classList.replace("bx-chevron-up", "bx-chevron-down");
        }
      });
    });
  });
  document.addEventListener("click", function (e) {
    dropdownLinks.forEach(function (link) {
      var parentLi = link.parentElement;
      var icon = link.querySelector("i");
      if (!parentLi.contains(e.target)) {
        parentLi.classList.remove("active");
        if (icon.classList.contains("bx-chevron-up")) {
          icon.classList.replace("bx-chevron-up", "bx-chevron-down");
        }
      }
    });
  });
});

// FOR OFFCANVAS UNDER TIRES PAGES
document.addEventListener("DOMContentLoaded", function () {
  var offcanvasTireFamily = document.getElementById("offcanvasTireFamily");
  if (offcanvasTireFamily) {
    var parentLi = offcanvasTireFamily.parentElement;
    var icon = offcanvasTireFamily.querySelector("i");
    offcanvasTireFamily.addEventListener("click", function (e) {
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
  var offcanvasVehicle = document.getElementById("offcanvasVehicle");
  if (offcanvasVehicle) {
    var parentLi = offcanvasVehicle.parentElement;
    var icon = offcanvasVehicle.querySelector("i");
    offcanvasVehicle.addEventListener("click", function (e) {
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
  var offcanvasTireSize = document.getElementById("offcanvasTireSize");
  if (offcanvasTireSize) {
    var parentLi = offcanvasTireSize.parentElement;
    var icon = offcanvasTireSize.querySelector("i");
    offcanvasTireSize.addEventListener("click", function (e) {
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