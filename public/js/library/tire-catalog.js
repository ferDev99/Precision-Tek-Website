/******/ (() => { // webpackBootstrap
/*!**********************************************!*\
  !*** ./resources/js/library/tire-catalog.js ***!
  \**********************************************/
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
var items = [];

// IF NO ITEM SELECTED THE OTHER DROPDOWN LIST WILL BE DISABLED
var vehicleBtnLink = document.getElementById("vehicleTypeBtn");
var tireSizeBtnLink = document.getElementById("tiresSizeBtn");
var offcanvasVehicleBtn = document.getElementById("offcanvasVehicle");
var offcanvvasTireSizeBtn = document.getElementById("offcanvasTireSize");
var btnSearchTire = document.getElementById("buttonSearchTire");
if (btnSearchTire) {
  btnSearchTire.classList.add("is-disabled");
  btnSearchTire.style.backgroundColor = "var(--s88-color-gray-600)";
}
var disableFilter = function disableFilter() {
  vehicleBtnLink.style.pointerEvents = "none";
  vehicleBtnLink.style.color = "var(--s88-color-gray-500)";
  tireSizeBtnLink.style.pointerEvents = "none";
  tireSizeBtnLink.style.color = "var(--s88-color-gray-500)";
  offcanvasVehicleBtn.style.pointerEvents = "none";
  offcanvasVehicleBtn.style.color = "var(--s88-color-gray-500)";
  offcanvvasTireSizeBtn.style.pointerEvents = "none";
  offcanvvasTireSizeBtn.style.color = "var(--s88-color-gray-500)";
};
var enableFilter = function enableFilter() {
  vehicleBtnLink.style.pointerEvents = "auto";
  vehicleBtnLink.style.color = "";
  tireSizeBtnLink.style.pointerEvents = "auto";
  tireSizeBtnLink.style.color = "";
  offcanvasVehicleBtn.style.pointerEvents = "auto";
  offcanvasVehicleBtn.style.color = "";
  offcanvvasTireSizeBtn.style.pointerEvents = "auto";
  offcanvvasTireSizeBtn.style.color = "";
};
var yearBtn = document.getElementById("yearBtnLink");
if (yearBtn) {
  yearBtn.classList.add("is-disabled");
}

// TO DISPLAY THE LIST OF TIRES
function renderTiresList(tiresToDisplay) {
  var tires = document.getElementById("tires");
  if (!tiresToDisplay || tiresToDisplay.length === 0) {
    tires.innerHTML = '<p class="u-paragraph-text u-text-center">No Data Found.</p>';
    return;
  }
  tires.innerHTML = '';
  tiresToDisplay.forEach(function (item) {
    var stockStatus = item.stock ? "In Stock" : "Out of Stock";
    var stockClass = item.stock ? "u-text-success" : "u-text-warning";
    var article = document.createElement('article');
    article.classList.add('s88-c-card');
    var modelName = item.models[0].name || "Unknown Model";

    /* 1. TRUNCATION LOGIC */
    var CHARACTER_LIMIT = 20; // Adjust this based on your 345px width

    var displayTitle = modelName.length > CHARACTER_LIMIT ? modelName.substring(0, CHARACTER_LIMIT).trim() + "..." : modelName;
    var slug = "".concat(modelName).toLowerCase().replace(/\s+/g, '-');
    var url = "/tires/".concat(item.id, "/").concat(slug);

    /* 2. INJECTING DATA */
    article.innerHTML = "\n            <a href=\"".concat(url, "\">\n                <figure class=\"s88-c-card__figure\">\n                    <img\n                        src=\"").concat(item.photos[0].main_photo, "\"\n                        alt=\"").concat(modelName, "\"\n                        class=\"s88-c-card__image\">\n                </figure>\n                <div class=\"s88-tires__info s88-u-margin--md-top\">\n                    <h3 class=\"s88-u-info-title\" title=\"").concat(modelName, "\">").concat(displayTitle, "</h3>\n                    <p class=\"s88-u-body-text\">").concat(item.brands[0].name, "</p>\n                    <span class=\"").concat(stockClass, "\">").concat(stockStatus, "</span>\n                </div>\n            </a>\n        ");
    tires.appendChild(article);
  });
}
function dropdownTireFamily(tireFamilyDisplay) {
  var tireFamily = document.getElementById("tireFamily");
  var offcanvasTireFamilyList = document.getElementById("offcanvasTireFamilyList");
  tireFamily.innerHTML = '';
  offcanvasTireFamilyList.innerHTML = '';
  var familyName = tireFamilyDisplay.map(function (item) {
    return item.type_family;
  }).filter(function (name) {
    return name;
  });
  var uniqueFamilies = _toConsumableArray(new Set(familyName));
  var displayTextTireFamily = document.getElementById("displayTextTireFamily");
  var offcanvasFilterTireFamily = document.getElementById("offcanvasTextTireFamily");
  displayTextTireFamily.textContent = 'Tire Family';
  offcanvasFilterTireFamily.textContent = 'Tire Family';
  disableFilter();
  uniqueFamilies.forEach(function (name) {
    var listTireFamily = document.createElement('li');
    listTireFamily.classList.add('s88-tires__sub-item');
    listTireFamily.innerHTML = "\n            <a \n                href=\"#\" \n                class=\"s88-tires__sub-link\">\n                ".concat(name, "\n            </a>\n        ");
    var tireFamilyList = document.createElement('li');
    tireFamilyList.classList.add('s88-tires__offcanvas-menu-item');
    tireFamilyList.innerHTML = "\n            <a \n                href=\"#\" \n                class=\"s88-tires__sub-link\">\n                ".concat(name, "\n            </a>\n        ");
    var filterAction = function filterAction(e) {
      e.preventDefault();
      clearActiveLinks();
      enableFilter();
      displayTextTireFamily.textContent = name;
      offcanvasFilterTireFamily.textContent = name;

      // Filter the global 'items' array
      var filtered = items.filter(function (tire) {
        return tire.type_family === name;
      });

      // Re-render the list with only the filtered results
      renderTiresList(filtered);
      dropdownVehicleType(filtered);
      dropdownTireSize(filtered);
    };

    // Add Click Event
    listTireFamily.querySelector('a').addEventListener('click', filterAction);
    tireFamilyList.querySelector('a').addEventListener('click', filterAction);
    tireFamily.appendChild(listTireFamily);
    offcanvasTireFamilyList.appendChild(tireFamilyList);
  });
}
function dropdownVehicleType(vehicleTypeDisplay) {
  var vehicleType = document.getElementById("vehicleType");
  var offcanvasVehicleList = document.getElementById("offcanvasVehicleList");
  vehicleType.innerHTML = '';
  offcanvasVehicleList.innerHTML = '';
  var vehicleName = vehicleTypeDisplay.map(function (item) {
    return item.vehicle_type;
  }).filter(function (name) {
    return name;
  });
  var uniqueVehicles = _toConsumableArray(new Set(vehicleName));
  var displayTextVehicleType = document.getElementById("displayTextVehicleType");
  var displayTextVehicleTypeLabel = document.getElementById("offcanvasTextVehicle");
  displayTextVehicleType.textContent = 'Vehicle Type';
  displayTextVehicleTypeLabel.textContent = 'Vehicle Type';
  uniqueVehicles.forEach(function (name) {
    var listVehicle = document.createElement('li');
    listVehicle.classList.add('s88-tires__sub-item');
    listVehicle.innerHTML = "\n            <a \n                href=\"\" \n                class=\"s88-tires__sub-link\">\n                ".concat(name, "\n            </a>\n        ");
    var listVehicleList = document.createElement('li');
    listVehicleList.classList.add('s88-tires__sub-item');
    listVehicleList.innerHTML = "\n            <a \n                href=\"\" \n                class=\"s88-tires__sub-link\">\n                ".concat(name, "\n            </a>\n        ");
    var filterAction = function filterAction(e) {
      e.preventDefault();
      clearActiveLinks();
      e.target.classList.add('is-active');
      displayTextVehicleType.textContent = name;
      displayTextVehicleTypeLabel.textContent = name;
      var vehicleTypeFiltered = items.filter(function (type) {
        return type.vehicle_type === name;
      });
      renderTiresList(vehicleTypeFiltered);
      dropdownTireSize(vehicleTypeFiltered);
    };

    // Add Click Event
    listVehicle.querySelector('a').addEventListener('click', filterAction);
    listVehicleList.querySelector('a').addEventListener('click', filterAction);
    vehicleType.appendChild(listVehicle);
    offcanvasVehicleList.appendChild(listVehicleList);
  });
}
function dropdownTireSize(tireSizeDisplay) {
  var tireSize = document.getElementById("tireSize");
  var offcanvasTireSizeList = document.getElementById("offcanvasTiresSizeList");
  tireSize.innerHTML = '';
  offcanvasTireSizeList.innerHTML = '';
  var tireSizeName = tireSizeDisplay.flatMap(function (item) {
    return item.sizes.map(function (s) {
      return s.size;
    });
  }).filter(Boolean);
  var uniqueTireSize = _toConsumableArray(new Set(tireSizeName));
  var displayTextTireSize = document.getElementById("displayTextTireSize");
  var offcanvasTireSizeLabel = document.getElementById("offcanvasTireSizeLabel");
  displayTextTireSize.textContent = 'Tire Size';
  offcanvasTireSizeLabel.textContent = 'Tire Size';
  uniqueTireSize.forEach(function (size) {
    var listTireSize = document.createElement('li');
    listTireSize.classList.add('s88-tires__sub-item');
    listTireSize.innerHTML = "\n            <a \n                href=\"\" \n                class=\"s88-tires__sub-link\">\n                ".concat(size, "\n            </a>\n        ");
    var listSizeTire = document.createElement('li');
    listSizeTire.classList.add('s88-tires__sub-item');
    listSizeTire.innerHTML = "\n            <a \n                href=\"\" \n                class=\"s88-tires__sub-link\">\n                ".concat(size, "\n            </a>\n        ");
    var filterAction = function filterAction(e) {
      e.preventDefault();
      clearActiveLinks();
      e.target.classList.add('is-active');
      displayTextTireSize.textContent = size;
      offcanvasTireSizeLabel.textContent = size;

      // Filter the global 'items' array
      var tireSizefiltered = items.filter(function (s) {
        return s.sizes === size;
      });

      // Re-render the list with only the filtered results
      renderTiresList(tireSizefiltered);
      renderVehicleType(tireSizefiltered);
    };
    listTireSize.querySelector('a').addEventListener('click', filterAction);
    listSizeTire.querySelector('a').addEventListener('click', filterAction);
    tireSize.appendChild(listTireSize);
    offcanvasTireSizeList.appendChild(listSizeTire);
  });
}

// DISPLAY VIEW TIRES
function displayViewTiresItem(tireId) {
  var tireViewDetail = document.getElementById("tireViewDetail");

  // Only run if this is the product detail page
  if (!tireViewDetail) {
    return;
  }
  var tire = items.find(function (t) {
    return t.id == parseInt(tireId);
  });
  if (tire) {
    var directLinkName = document.getElementById("directLinkName");
    directLinkName.textContent = "".concat(tire.models[0].name);
    directLinkName.style.color = 'var(--color-gray-400)';
    directLinkName.style.textTransform = 'uppercase';
    var stockStatus = tire.stock ? "In Stock" : "Out of Stock";
    var stockClass = tire.stock ? "s88-c-badge--success" : "s88-c-badge--warning";
    tireViewDetail.innerHTML = "\n            <div class=\"s88-tire-details__visual\">\n                <article class=\"s88-tire-details__card\">\n                    <figure class=\"s88-tire-details__figure\">\n                        <img\n                            src=\"".concat(tire.photos[0].main_photo, "\"\n                            alt=\"").concat(tire.models[0].name, "\"\n                            class=\"s88-tire-details__image\">\n                    </figure>\n                </article>\n            </div>\n\n            <div class=\"s88-tire-details__information\">\n                <h2 class=\"s88-u-title\">").concat(tire.models[0].name, "</h2>\n                <small class=\"s88-c-badge ").concat(stockClass, "\">").concat(stockStatus, "</small>\n                <p class=\"u-paragraph-text u-text-justify s88-u-margin--md-top\">Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem exercitationem aliquam ad illo dolores cumque hic iure consequuntur tempore? Illum doloribus velit eum quas cum ipsam repellendus labore doloremque aspernatur?</p>\n\n                <hr class=\"s88-u-margin--md-block\">\n\n                <div class=\"s88-u-margin--lg-top\">\n                    <small class=\"s88-tire__label\">TIRE SPECIFICATION:</small>\n                    <ul class=\"s88-u-margin--md-top\">\n                        <li><b>Size:</b> ").concat(tire.sizes[0].size, "</li>\n                        <li><b>Load Index:</b> ").concat(tire.sizes[0].load_index, "</li>\n                        <li><b>Speed Rating:</b> ").concat(tire.sizes[0].speed_rating, "</li>\n                    </ul>\n                </div>\n\n                <div class=\"s88-u-margin--lg-top\">\n                    <small class=\"s88-tire__label\">VEHICLE TYPE:</small>\n                    <ul class=\"s88-u-margin--md-top\">\n                        <li>").concat(tire.vehicle_type, "}</li>\n                    </ul>\n                </div>\n\n                \n            </div>\n        ");
    var relatedTireBrand = items.filter(function (t) {
      var _t$brands$, _tire$brands$;
      return (((_t$brands$ = t.brands[0]) === null || _t$brands$ === void 0 ? void 0 : _t$brands$.id) === ((_tire$brands$ = tire.brands[0]) === null || _tire$brands$ === void 0 ? void 0 : _tire$brands$.id) || t.type_family === tire.type_family) && t.id !== tire.id;
    }).slice(0, 8);
    renderRelatedTire(relatedTireBrand);
    searchFilterDropdown(relatedTireBrand);
    searchTireAvailable(relatedTireBrand);
    renderFeaturedTire(relatedTireBrand);
  } else {
    console.log("No tire found id:", tireId);
  }
}

// DISPLAY RELATED TIRE THAT RECOMMEND
function renderRelatedTire(relatedId) {
  var relatedTire = document.getElementById("relatedTire");
  var carouselPrev = document.getElementById("carouselPrevButton");
  var carouselNext = document.getElementById("carouselNextButton");
  if (!relatedId || relatedId.length === 0) {
    relatedTire.innerHTML = '<p class="u-text-center u-st-pd-block">No Recommend Data</p>';
    carouselPrev.style.display = "none";
    carouselNext.style.display = "none";
    return;
  } else if (relatedId.length <= 5) {
    carouselPrev.style.display = "none";
    carouselNext.style.display = "none";
  } else {
    carouselPrev.style.display = "";
    carouselNext.style.display = "";
  }
  ;
  relatedTire.innerHTML = '';
  relatedId.forEach(function (r) {
    var articleCard = document.createElement("article");
    articleCard.classList.add("s88-related__card");
    var stockClass = r.stock ? "u-text-success" : "u-text-warning";
    var stockStatus = r.stock ? "In Stock" : "Out Stock";
    var modelName = r.models[0].name || "Unknown Model";
    var slug = "".concat(modelName).toLowerCase().replace(/\s+/g, '-');
    var id = r.id;
    var url = "/tires/".concat(id, "/").concat(slug);
    articleCard.innerHTML = "\n            <a href=\"".concat(url, "\">\n                <div class=\"s88-related__inner-card\">\n                    <figure class=\"s88-related__figure\">\n                        <img\n                            src=\"").concat(r.photos[0].main_photo, "\"\n                            alt=\"PTEK ").concat(r.models[0].name, "}\"\n                            class=\"s88-related__image\">\n                    </figure>\n                </div>\n                <div class=\"s88-related__info s88-u-margin--md-top\">\n                    <h3 class=\"u-item-title\">").concat(r.models[0].name, "</h3>\n                    <span class=\"").concat(stockClass, "\">").concat(stockStatus, "</span>\n                </div>\n                <div class=\"s88-related__button s88-u-margin-top\">\n                    <button\n                        type=\"button\">\n                    VIEW MORE\n                    </button>\n                </div>\n            </a>\n        ");
    relatedTire.appendChild(articleCard);
  });
}

// TRIGGER ID
function getTireIdFromURL() {
  var pathSegments = window.location.pathname.split('/');
  // In "/tires/1/slug", index 2 is the ID
  var id = pathSegments[2];
  return id;
}

// FOR FILTER CLEAR
function clearActiveLinks() {
  document.querySelectorAll("s88-tires__sub-link").forEach(function (link) {
    link.classList.remove("active");
  });
}

// DROPDOWN LIST TIRE SIZE
function renderDropdownListTireSize(finderTireSizeList) {
  var tireSizeList = document.getElementById("tireSizeList");
  var tireSizeLabel = document.getElementById("tireSizeLabel");
  tireSizeList.innerHTML = '';
  if (!finderTireSizeList || finderTireSizeList.length === 0) {
    tireSizeList.innerHTML = '<li class="s88-catalogue__dropdown-item u-text-dark">No Tire List</li>';
    return;
  }

  // Reset label to default
  tireSizeLabel.textContent = 'Tire Size';

  // Get unique sizes using flatMap and Set
  var tireSizeListName = finderTireSizeList.flatMap(function (item) {
    return item.sizes.map(function (s) {
      return s.size;
    });
  }).filter(Boolean);
  var uniqueTireSizeList = _toConsumableArray(new Set(tireSizeListName));
  uniqueTireSizeList.forEach(function (size) {
    var sizeList = document.createElement("li");
    sizeList.classList.add("s88-catalogue__dropdown-subitem");
    sizeList.innerHTML = "\n            <a href=\"#\" class=\"s88-catalogue__dropdown-sublink\">\n                ".concat(size, "\n            </a>\n        ");
    var link = sizeList.querySelector('a');
    link.addEventListener("click", function (e) {
      e.preventDefault();
      clearActiveLinks();
      tireSizeLabel.textContent = size;
      yearBtn.classList.remove("is-disabled");
      btnSearchTire.classList.remove("is-disabled");
      var filtered = items.filter(function (tire) {
        return tire.sizes.some(function (s) {
          return s.size === size;
        });
      });
      var uniqueYears = _toConsumableArray(new Set(filtered.map(function (tire) {
        return tire.release_year;
      })));
      renderDropdownListYearRelease(uniqueYears);
    });
    tireSizeList.appendChild(sizeList);
  });
}

// DROPDOWN LIST TIRE RELEASE YEAR
function renderDropdownListYearRelease(years) {
  var yearReleaseList = document.getElementById("yearReleaseList");
  yearReleaseList.innerHTML = '';
  var yearLabel = document.getElementById("yearLabel");
  yearLabel.textContent = "Year";
  if (!years || years.length === 0) {
    yearReleaseList.innerHTML = '<li class="s88-catalogue__dropdown-list u-text-dark">No Year Release</li>';
    return;
  }
  years.forEach(function (year) {
    var releaseYearList = document.createElement("li");
    releaseYearList.classList.add("s88-catalogue__dropdown-subitem");
    releaseYearList.innerHTML = "\n            <a href=\"#\" class=\"s88-catalogue__dropdown-sublink\">\n                ".concat(year, "\n            </a>\n        ");
    releaseYearList.querySelector('a').addEventListener("click", function (e) {
      e.preventDefault();
      yearLabel.textContent = year;
    });
    yearReleaseList.appendChild(releaseYearList);
  });
}

// SEARCH AND FILTER TIRE AVAILABLE
function searchTireAvailable() {
  var searchInput = document.getElementById("searchTireInput").value.toLowerCase().trim();
  var selectedSize = document.getElementById("tireSizeLabel").textContent;
  var selectedYear = document.getElementById("yearLabel").textContent;
  var matchedTire = null;
  if (searchInput.length > 0) {
    matchedTire = items.find(function (tire) {
      return tire.sizes.some(function (s) {
        return s.size.toLowerCase().includes(searchInput);
      }) || tire.models[0].name.toLowerCase().includes(searchInput);
    });
  } else if (selectedSize !== "Tire Size" && selectedYear !== "Year") {
    matchedTire = items.find(function (tire) {
      var matchesSize = tire.sizes.some(function (s) {
        return s.size === selectedSize;
      });
      var matchesYear = tire.release_year.toString() === selectedYear;
      return matchesSize && matchesYear;
    });
  }
  if (matchedTire) {
    var modelName = matchedTire.models[0].name || "unknown-model";
    var slug = modelName.toLowerCase().replace(/\s+/g, '-');
    var id = matchedTire.id;
    window.location.href = "/tires/".concat(id, "/").concat(slug);
  } else {
    alert("No product found matching your criteria.");
  }
}

// BACK TO CURRENT PAGE
function toCurrentPage() {
  var backBtn = document.getElementById("backToCurrentPage");
  if (backBtn) {
    var referrer = document.referrer;

    // 1. Logic to determine the Label (Text)
    if (referrer && referrer.includes("/tires/")) {
      // If the previous page was another tire detail page
      backBtn.textContent = "PREVIOUS TIRE";
    } else if (referrer && referrer.includes("/tires")) {
      // If the previous page was the main catalog
      backBtn.textContent = "TIRE CATALOG";
    } else {
      // If they came from Home or elsewhere
      backBtn.textContent = "HOME";
    }

    // 2. The Action (Always step back in history)
    backBtn.href = "javascript:void(0)"; // Prevents the page from jumping
    backBtn.addEventListener("click", function (e) {
      e.preventDefault();
      if (referrer && referrer.includes(window.location.origin)) {
        window.scrollTo({
          top: 0,
          behavior: 'smooth' // Animated slide to top
        });

        // Small delay to let the animation start before the page swaps
        setTimeout(function () {
          history.back();
        }, 100);
      } else {
        window.location.href = "/";
      }
    });
  }
}

// FEATURED TIRE
function renderFeaturedTire(featuredTire) {
  var tireFeature = document.getElementById("featuredTire");
  if (!featuredTire || featuredTire.length === 0) {
    tireFeature.innerHTML = "<p class=\"u-text-center\">No Data Found.</p>";
    return;
  }
  ;
  tireFeature.innerHTML = '';

  // SELECT THE ID TO FEATURE THE TIRE
  var featureTireIds = [2, 1, 24, 55];
  var displayFeatureTire = featuredTire.filter(function (item) {
    return featureTireIds.includes(item.id);
  });
  displayFeatureTire.forEach(function (tire) {
    var stockStatus = tire.stock ? "In Stock" : "Out of Stock";
    var stockClass = tire.stock ? "u-text-success" : "u-text-warning";
    var articleCard = document.createElement("article");
    articleCard.classList.add("s88-catalogue-showcase-grid__card");
    var modelName = tire.models[0].name || "Unknown Model";
    var slug = modelName.toLowerCase().replace(/\s+/g, '-');
    var id = tire.id;
    var url = "/tires/".concat(id, "/").concat(slug);
    articleCard.innerHTML = "\n            <a href=\"".concat(url, "\">\n                <div class=\"s88-catalogue-showcase-card__inner\">\n                    <figure class=\"s88-catalogue-showcase-grid__figure\">\n                        <img\n                            src=\"").concat(tire.photos[0].main_photo, "\"\n                            alt=\"").concat(tire.models[0].name, "\"\n                            class=\"s88-catalogue-showcase-grid__image\">\n                    </figure>\n                </div>\n                <div class=\"s88-catalogue-showcase-grid__info s88-u-margin--md-top\">\n                    <h3 class=\"s88-c-card__title s88-u-text-white\">").concat(tire.models[0].name, "</h3>\n                    <span class=\"").concat(stockClass, "\">").concat(stockStatus, "</span>\n                </div>\n            </a>\n        ");
    tireFeature.appendChild(articleCard);
  });
}

// INITIALIZATION
function loadData() {
  return _loadData.apply(this, arguments);
}
function _loadData() {
  _loadData = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
    var response, tireId, clearFilter, offcanvasFilterClear, searchInputTire, _t;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.p = _context.n) {
        case 0:
          _context.p = 0;
          _context.n = 1;
          return fetch("/js/tire.json");
        case 1:
          response = _context.v;
          _context.n = 2;
          return response.json();
        case 2:
          items = _context.v;
          console.log("Data List:", items);
          tireId = getTireIdFromURL();
          displayViewTiresItem(tireId);

          // Only render tire lists on pages that have the tires container
          if (document.getElementById("tires")) {
            renderTiresList(items);
            dropdownTireFamily(items);
            dropdownVehicleType(items);
            dropdownTireSize(items);
          }
          clearFilter = document.getElementById("clearFilterBtn");
          offcanvasFilterClear = document.getElementById("offcanvasFilterClear");
          if (clearFilter) {
            clearFilter.addEventListener("click", function () {
              renderTiresList(items);
              dropdownTireFamily(items);
              dropdownVehicleType(items);
              dropdownTireSize(items);
              displayTextTireFamily.textContent = "Tire Family";
              offcanvasFilterTireFamily.textContent = "Tire Family";
              displayTextVehicleType.textContent = 'Vehicle Type';
              displayTextVehicleTypeLabel.textContent = 'Vehicle Type';
              displayTextTireSize.textContent = 'Tire Size';
              clearActiveLinks();
              disableFilter();
            });
          }
          if (offcanvasFilterClear) {
            offcanvasFilterClear.addEventListener("click", function () {
              renderTiresList(items);
              dropdownTireFamily(items);
              dropdownVehicleType(items);
              dropdownTireSize(items);
              displayTextTireFamily.textContent = "Tire Family";
              offcanvasFilterTireFamily.textContent = "Tire Family";
              displayTextVehicleType.textContent = 'Vehicle Type';
              displayTextVehicleTypeLabel.textContent = 'Vehicle Type';
              displayTextTireSize.textContent = 'Tire Size';
              clearActiveLinks();
              disableFilter();
            });
          }
          btnSearchTire.addEventListener("click", function (e) {
            e.preventDefault();
            if (!btnSearchTire.classList.contains("is-disabled")) {
              searchTireAvailable();
            }
          });
          searchInputTire = document.getElementById("searchTireInput");
          searchInputTire.addEventListener("input", function () {
            if (searchInputTire.value.toLowerCase().trim().length > 0) {
              btnSearchTire.classList.remove("is-disabled");
            } else {
              btnSearchTire.classList.add("is-disabled");
            }
          });
          renderDropdownListTireSize(items);
          tireSizeLabel.textContent = 'Tire Size';
          renderDropdownListYearRelease(items);
          renderFeaturedTire(items);
          _context.n = 4;
          break;
        case 3:
          _context.p = 3;
          _t = _context.v;
          console.error(_t);
        case 4:
          return _context.a(2);
      }
    }, _callee, null, [[0, 3]]);
  }));
  return _loadData.apply(this, arguments);
}
loadData();
document.addEventListener("DOMContentLoaded", toCurrentPage);
/******/ })()
;