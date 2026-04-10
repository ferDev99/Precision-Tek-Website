let items = [];

// IF NO ITEM SELECTED THE OTHER DROPDOWN LIST WILL BE DISABLED
const vehicleBtnLink = document.getElementById("vehicleTypeBtn");
const tireSizeBtnLink = document.getElementById("tiresSizeBtn");

const offcanvasVehicleBtn = document.getElementById("offcanvasVehicle");
const offcanvvasTireSizeBtn = document.getElementById("offcanvasTireSize");

const btnSearchTire = document.getElementById("buttonSearchTire");
if(btnSearchTire)
{
    btnSearchTire.classList.add("is-disabled");
    btnSearchTire.style.backgroundColor = "var(--s88-color-gray-600)"
}


const disableFilter = () => 
{
    vehicleBtnLink.style.pointerEvents = "none";
    vehicleBtnLink.style.color = "var(--s88-color-gray-500)";
    tireSizeBtnLink.style.pointerEvents = "none";
    tireSizeBtnLink.style.color = "var(--s88-color-gray-500)";

    offcanvasVehicleBtn.style.pointerEvents = "none";
    offcanvasVehicleBtn.style.color = "var(--s88-color-gray-500)";

    offcanvvasTireSizeBtn.style.pointerEvents = "none";
    offcanvvasTireSizeBtn.style.color = "var(--s88-color-gray-500)";
}

const enableFilter = () =>
{
    vehicleBtnLink.style.pointerEvents = "auto";
    vehicleBtnLink.style.color = "";

    tireSizeBtnLink.style.pointerEvents = "auto";
    tireSizeBtnLink.style.color = "";

    offcanvasVehicleBtn.style.pointerEvents = "auto";
    offcanvasVehicleBtn.style.color = "";

    offcanvvasTireSizeBtn.style.pointerEvents = "auto";
    offcanvvasTireSizeBtn.style.color = "";
}

const yearBtn = document.getElementById("yearBtnLink");
if(yearBtn)
{
    yearBtn.classList.add("is-disabled");
}

// TO DISPLAY THE LIST OF TIRES
function renderTiresList(tiresToDisplay)
{
    const tires = document.getElementById("tires");

    if (!tiresToDisplay || tiresToDisplay.length === 0)
    {
        tires.innerHTML = '<p class="u-paragraph-text u-text-center">No Data Found.</p>';
        return;
    }

    tires.innerHTML = '';

    tiresToDisplay.forEach(item =>
    {
        const stockStatus = item.stock ? "In Stock" : "Out of Stock";
        const stockClass = item.stock ? "u-text-success" : "u-text-warning";
        
        const article = document.createElement('article');
        article.classList.add('s88-c-card');

        const modelName = item.models[0].name || "Unknown Model";
        
        /* 1. TRUNCATION LOGIC */
        const CHARACTER_LIMIT = 20; // Adjust this based on your 345px width

        const displayTitle = modelName.length > CHARACTER_LIMIT 
            ? modelName.substring(0, CHARACTER_LIMIT).trim() + "..." 
            : modelName;

        const slug = `${modelName}`.toLowerCase().replace(/\s+/g, '-');

        const url = `/tires/${item.id}/${slug}`;

        /* 2. INJECTING DATA */
        article.innerHTML =
        `
            <a href="${url}">
                <figure class="s88-c-card__figure">
                    <img
                        src="${item.photos[0].main_photo}"
                        alt="${modelName}"
                        class="s88-c-card__image">
                </figure>
                <div class="s88-tires__info s88-u-margin--md-top">
                    <h3 class="s88-u-info-title" title="${modelName}">${displayTitle}</h3>
                    <p class="s88-u-body-text">${item.brands[0].name}</p>
                    <span class="${stockClass}">${stockStatus}</span>
                </div>
            </a>
        `;

        tires.appendChild(article);
    });
}

function dropdownTireFamily(tireFamilyDisplay)
{
    const tireFamily = document.getElementById("tireFamily");
    const offcanvasTireFamilyList = document.getElementById("offcanvasTireFamilyList");

    tireFamily.innerHTML = '';
    offcanvasTireFamilyList.innerHTML = '';

    const familyName = tireFamilyDisplay.map(item => item.type_family).filter(name => name);
    const uniqueFamilies = [...new Set(familyName)];

    const displayTextTireFamily = document.getElementById("displayTextTireFamily");
    const offcanvasFilterTireFamily = document.getElementById("offcanvasTextTireFamily");

    displayTextTireFamily.textContent = 'Tire Family';
    offcanvasFilterTireFamily.textContent = 'Tire Family';

    disableFilter();

    uniqueFamilies.forEach(name =>
    {

        const listTireFamily = document.createElement('li');
        listTireFamily.classList.add('s88-tires__sub-item');

        listTireFamily.innerHTML =
        `
            <a 
                href="#" 
                class="s88-tires__sub-link">
                ${name}
            </a>
        `;

        const tireFamilyList = document.createElement('li');
        tireFamilyList.classList.add('s88-tires__offcanvas-menu-item');

        tireFamilyList.innerHTML =
        `
            <a 
                href="#" 
                class="s88-tires__sub-link">
                ${name}
            </a>
        `;

        const filterAction = (e) => {
            e.preventDefault();
            clearActiveLinks();

            enableFilter();

            displayTextTireFamily.textContent = name;
            offcanvasFilterTireFamily.textContent = name;
            
            // Filter the global 'items' array
            const filtered = items.filter(tire => tire.type_family === name);
            
            // Re-render the list with only the filtered results
            renderTiresList(filtered);
            dropdownVehicleType(filtered);
            dropdownTireSize(filtered);
        }

        // Add Click Event
        listTireFamily.querySelector('a').addEventListener('click', filterAction);
        tireFamilyList.querySelector('a').addEventListener('click', filterAction);

        tireFamily.appendChild(listTireFamily);
        offcanvasTireFamilyList.appendChild(tireFamilyList);
    });
}

function dropdownVehicleType(vehicleTypeDisplay)
{
    const vehicleType = document.getElementById("vehicleType");
    const offcanvasVehicleList = document.getElementById("offcanvasVehicleList");

    vehicleType.innerHTML = '';
    offcanvasVehicleList.innerHTML = '';

    const vehicleName = vehicleTypeDisplay.map(item => item.vehicle_type).filter(name => name);
    const uniqueVehicles = [...new Set(vehicleName)];

    const displayTextVehicleType = document.getElementById("displayTextVehicleType");
    const displayTextVehicleTypeLabel = document.getElementById("offcanvasTextVehicle");

    displayTextVehicleType.textContent = 'Vehicle Type';
    displayTextVehicleTypeLabel.textContent = 'Vehicle Type';

    uniqueVehicles.forEach(name =>
    {

        const listVehicle = document.createElement('li');
        listVehicle.classList.add('s88-tires__sub-item');

        listVehicle.innerHTML =
        `
            <a 
                href="" 
                class="s88-tires__sub-link">
                ${name}
            </a>
        `;

        const listVehicleList = document.createElement('li');
        listVehicleList.classList.add('s88-tires__sub-item');

        listVehicleList.innerHTML =
        `
            <a 
                href="" 
                class="s88-tires__sub-link">
                ${name}
            </a>
        `;

        const filterAction = (e) => {

            e.preventDefault();
            clearActiveLinks();
            e.target.classList.add('is-active');

            displayTextVehicleType.textContent = name;
            displayTextVehicleTypeLabel.textContent = name;

            const vehicleTypeFiltered = items.filter(type => type.vehicle_type === name);

            renderTiresList(vehicleTypeFiltered);
            dropdownTireSize(vehicleTypeFiltered);

        }

        // Add Click Event
        listVehicle.querySelector('a').addEventListener('click', filterAction);
        listVehicleList.querySelector('a').addEventListener('click', filterAction);

        vehicleType.appendChild(listVehicle);
        offcanvasVehicleList.appendChild(listVehicleList);
    });
}

function dropdownTireSize(tireSizeDisplay)
{
    const tireSize = document.getElementById("tireSize");
    const offcanvasTireSizeList = document.getElementById("offcanvasTiresSizeList");

    tireSize.innerHTML = '';
    offcanvasTireSizeList.innerHTML = '';

    const tireSizeName = tireSizeDisplay.flatMap(item => item.sizes.map(s => s.size)).filter(Boolean);
    const uniqueTireSize = [...new Set(tireSizeName)];

    const displayTextTireSize = document.getElementById("displayTextTireSize");
    const offcanvasTireSizeLabel = document.getElementById("offcanvasTireSizeLabel");

    displayTextTireSize.textContent = 'Tire Size';
    offcanvasTireSizeLabel.textContent = 'Tire Size';

    uniqueTireSize.forEach(size =>
    {

        const listTireSize = document.createElement('li');
        listTireSize.classList.add('s88-tires__sub-item');

        listTireSize.innerHTML =
        `
            <a 
                href="" 
                class="s88-tires__sub-link">
                ${size}
            </a>
        `;

        const listSizeTire = document.createElement('li');
        listSizeTire.classList.add('s88-tires__sub-item');

        listSizeTire.innerHTML =
        `
            <a 
                href="" 
                class="s88-tires__sub-link">
                ${size}
            </a>
        `;

        const filterAction = (e) => {

            e.preventDefault();
            clearActiveLinks();
            e.target.classList.add('is-active');

            displayTextTireSize.textContent = size;
            offcanvasTireSizeLabel.textContent = size;

            // Filter the global 'items' array
            const tireSizefiltered = items.filter(s => s.sizes === size);
            
            // Re-render the list with only the filtered results
            renderTiresList(tireSizefiltered);
            renderVehicleType(tireSizefiltered);

        }

        listTireSize.querySelector('a').addEventListener('click', filterAction);
        listSizeTire.querySelector('a').addEventListener('click', filterAction);

        tireSize.appendChild(listTireSize);
        offcanvasTireSizeList.appendChild(listSizeTire);
    });
}

// DISPLAY VIEW TIRES
function displayViewTiresItem(tireId)
{
    const tireViewDetail = document.getElementById("tireViewDetail");
    
    // Only run if this is the product detail page
    if(!tireViewDetail) {
        return;
    }

    const tire = items.find(t => t.id == parseInt(tireId));

    if(tire)
    {
        const directLinkName = document.getElementById("directLinkName");
        directLinkName.textContent = `${tire.models[0].name}`;
        directLinkName.style.color = 'var(--color-gray-400)';
        directLinkName.style.textTransform = 'uppercase';

        const stockStatus = tire.stock ? "In Stock" : "Out of Stock";
        const stockClass = tire.stock ? "s88-c-badge--success" : "s88-c-badge--warning";

        tireViewDetail.innerHTML =
        `
            <div class="s88-tire-details__visual">
                <article class="s88-tire-details__card">
                    <figure class="s88-tire-details__figure">
                        <img
                            src="${tire.photos[0].main_photo}"
                            alt="${tire.models[0].name}"
                            class="s88-tire-details__image">
                    </figure>
                </article>
            </div>

            <div class="s88-tire-details__information">
                <h2 class="s88-u-title">${tire.models[0].name}</h2>
                <small class="s88-c-badge ${stockClass}">${stockStatus}</small>
                <p class="u-paragraph-text u-text-justify s88-u-margin--md-top">Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem exercitationem aliquam ad illo dolores cumque hic iure consequuntur tempore? Illum doloribus velit eum quas cum ipsam repellendus labore doloremque aspernatur?</p>

                <hr class="s88-u-margin--md-block">

                <div class="s88-u-margin--lg-top">
                    <small class="s88-tire__label">TIRE SPECIFICATION:</small>
                    <ul class="s88-u-margin--md-top">
                        <li><b>Size:</b> ${tire.sizes[0].size}</li>
                        <li><b>Load Index:</b> ${tire.sizes[0].load_index}</li>
                        <li><b>Speed Rating:</b> ${tire.sizes[0].speed_rating}</li>
                    </ul>
                </div>

                <div class="s88-u-margin--lg-top">
                    <small class="s88-tire__label">VEHICLE TYPE:</small>
                    <ul class="s88-u-margin--md-top">
                        <li>${tire.vehicle_type}}</li>
                    </ul>
                </div>

                
            </div>
        `
        const relatedTireBrand = items.filter( t => 
            (t.brands[0]?.id === tire.brands[0]?.id || 
            t.type_family === tire.type_family) && 
            t.id !== tire.id
        ).slice(0, 8);
        renderRelatedTire(relatedTireBrand);
        searchFilterDropdown(relatedTireBrand);
        searchTireAvailable(relatedTireBrand);
        renderFeaturedTire(relatedTireBrand);
    }
    else
    {
        console.log("No tire found id:", tireId);
    }
}

// DISPLAY RELATED TIRE THAT RECOMMEND
function renderRelatedTire(relatedId)
{
    const relatedTire = document.getElementById("relatedTire");
    const carouselPrev = document.getElementById("carouselPrevButton");
    const carouselNext = document.getElementById("carouselNextButton");

    if(!relatedId || relatedId.length === 0)
    {
        relatedTire.innerHTML = '<p class="u-text-center u-st-pd-block">No Recommend Data</p>';
        carouselPrev.style.display = "none";
        carouselNext.style.display = "none";
        return;
    }
    else if(relatedId.length <= 5)
    {
        carouselPrev.style.display = "none";
        carouselNext.style.display = "none";
    }
    else
    {
        carouselPrev.style.display = "";
        carouselNext.style.display = "";
    };

    relatedTire.innerHTML = '';

    relatedId.forEach(r => {

        const articleCard = document.createElement("article");
        articleCard.classList.add("s88-related__card");

        const stockClass = r.stock ? "u-text-success" : "u-text-warning";
        const stockStatus = r.stock ? "In Stock" : "Out Stock";

        const modelName = r.models[0].name || "Unknown Model" ;
        const slug = `${modelName}`.toLowerCase().replace(/\s+/g, '-');
        const id = r.id;

        const url = `/tires/${id}/${slug}`;

        articleCard.innerHTML =
        `
            <a href="${url}">
                <div class="s88-related__inner-card">
                    <figure class="s88-related__figure">
                        <img
                            src="${r.photos[0].main_photo}"
                            alt="PTEK ${r.models[0].name}}"
                            class="s88-related__image">
                    </figure>
                </div>
                <div class="s88-related__info s88-u-margin--md-top">
                    <h3 class="u-item-title">${r.models[0].name}</h3>
                    <span class="${stockClass}">${stockStatus}</span>
                </div>
                <div class="s88-related__button s88-u-margin-top">
                    <button
                        type="button">
                    VIEW MORE
                    </button>
                </div>
            </a>
        `
        relatedTire.appendChild(articleCard);
    })
}

// TRIGGER ID
function getTireIdFromURL()
{
    const pathSegments = window.location.pathname.split('/'); 
    // In "/tires/1/slug", index 2 is the ID
    const id = pathSegments[2]; 
    return id;
}

// FOR FILTER CLEAR
function clearActiveLinks()
{
    document.querySelectorAll("s88-tires__sub-link").forEach(link => {
        link.classList.remove("active");
    });
}

// DROPDOWN LIST TIRE SIZE
function renderDropdownListTireSize(finderTireSizeList)
{
    const tireSizeList = document.getElementById("tireSizeList");
    const tireSizeLabel = document.getElementById("tireSizeLabel");
    
    tireSizeList.innerHTML = '';

    if (!finderTireSizeList || finderTireSizeList.length === 0)
    {
        tireSizeList.innerHTML = '<li class="s88-catalogue__dropdown-item u-text-dark">No Tire List</li>';
        return;
    }

    // Reset label to default
    tireSizeLabel.textContent = 'Tire Size';

    // Get unique sizes using flatMap and Set
    const tireSizeListName = finderTireSizeList.flatMap(item => item.sizes.map(s => s.size)).filter(Boolean);
    const uniqueTireSizeList = [...new Set(tireSizeListName)];

    uniqueTireSizeList.forEach(size => 
    {
        const sizeList = document.createElement("li");
        sizeList.classList.add("s88-catalogue__dropdown-subitem");

        sizeList.innerHTML =
        `
            <a href="#" class="s88-catalogue__dropdown-sublink">
                ${size}
            </a>
        `;

        const link = sizeList.querySelector('a');
        
        link.addEventListener("click", (e) =>
        {
            e.preventDefault();
            clearActiveLinks();

            tireSizeLabel.textContent = size;

            yearBtn.classList.remove("is-disabled");
            btnSearchTire.classList.remove("is-disabled");

            const filtered = items.filter(tire => 
                tire.sizes.some(s => s.size === size)
            );

            const uniqueYears = [...new Set(filtered.map(tire => tire.release_year))];
            renderDropdownListYearRelease(uniqueYears);
        });

        tireSizeList.appendChild(sizeList);
    });
}

// DROPDOWN LIST TIRE RELEASE YEAR
function renderDropdownListYearRelease(years)
{
    const yearReleaseList = document.getElementById("yearReleaseList");
    yearReleaseList.innerHTML = '';

    const yearLabel = document.getElementById("yearLabel");
    yearLabel.textContent = "Year";

    if (!years || years.length === 0)
    {
        yearReleaseList.innerHTML = '<li class="s88-catalogue__dropdown-list u-text-dark">No Year Release</li>';
        return;
    }

    years.forEach(year =>
    {
        const releaseYearList = document.createElement("li");
        releaseYearList.classList.add("s88-catalogue__dropdown-subitem");

        releaseYearList.innerHTML =
        `
            <a href="#" class="s88-catalogue__dropdown-sublink">
                ${year}
            </a>
        `;

        releaseYearList.querySelector('a').addEventListener("click", (e) =>
        {
            e.preventDefault();
            yearLabel.textContent = year;
        });

        yearReleaseList.appendChild(releaseYearList);
    });
}

// SEARCH AND FILTER TIRE AVAILABLE
function searchTireAvailable()
{
    const searchInput = document.getElementById("searchTireInput").value.toLowerCase().trim();
    const selectedSize = document.getElementById("tireSizeLabel").textContent;
    const selectedYear = document.getElementById("yearLabel").textContent;

    let matchedTire = null;

    if (searchInput.length > 0)
    {
        matchedTire = items.find(tire => 
            tire.sizes.some(s => s.size.toLowerCase().includes(searchInput)) ||
            tire.models[0].name.toLowerCase().includes(searchInput)
        );
    }
    else if (selectedSize !== "Tire Size" && selectedYear !== "Year")
    {
        matchedTire = items.find(tire => 
        {
            const matchesSize = tire.sizes.some(s => s.size === selectedSize);
            const matchesYear = tire.release_year.toString() === selectedYear;
            return matchesSize && matchesYear;
        });
    }

    if (matchedTire)
    {
        const modelName = matchedTire.models[0].name || "unknown-model";
        const slug = modelName.toLowerCase().replace(/\s+/g, '-');
        const id = matchedTire.id

        window.location.href = `/tires/${id}/${slug}`;

    }
    else
    {
        alert("No product found matching your criteria.");
    }
}

// BACK TO CURRENT PAGE
function toCurrentPage()
{
    const backBtn = document.getElementById("backToCurrentPage");

    if (backBtn)
    {
        const referrer = document.referrer;

        // 1. Logic to determine the Label (Text)
        if (referrer && referrer.includes("/tires/")) {
            // If the previous page was another tire detail page
            backBtn.textContent = "PREVIOUS TIRE"; 
        } 
        else if (referrer && referrer.includes("/tires")) {
            // If the previous page was the main catalog
            backBtn.textContent = "TIRE CATALOG";
        }
        else {
            // If they came from Home or elsewhere
            backBtn.textContent = "HOME";
        }

        // 2. The Action (Always step back in history)
        backBtn.href = "javascript:void(0)"; // Prevents the page from jumping
        backBtn.addEventListener("click", (e) => {
            e.preventDefault();
            
            if (referrer && referrer.includes(window.location.origin)) {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth' // Animated slide to top
                });

                // Small delay to let the animation start before the page swaps
                setTimeout(() => {
                    history.back();
                }, 100); 
            } else {
                window.location.href = "/";
            }
        });                                     
    }
}

// FEATURED TIRE
function renderFeaturedTire(featuredTire)
{
    const tireFeature = document.getElementById("featuredTire");

    if (!featuredTire || featuredTire.length === 0)
    {
        tireFeature.innerHTML = `<p class="u-text-center">No Data Found.</p>`;
        return;
    };

    tireFeature.innerHTML = '';


    // SELECT THE ID TO FEATURE THE TIRE
    const featureTireIds = [ 2, 1, 24, 55 ];
    const displayFeatureTire = featuredTire.filter(item => featureTireIds.includes(item.id));
    
    displayFeatureTire.forEach(tire => {

        const stockStatus = tire.stock ? "In Stock" : "Out of Stock";
        const stockClass = tire.stock ? "u-text-success" : "u-text-warning";

        const articleCard = document.createElement("article");
        articleCard.classList.add("s88-catalogue-showcase-grid__card");

        const modelName = tire.models[0].name || "Unknown Model";
        const slug = modelName.toLowerCase().replace(/\s+/g, '-');
        const id = tire.id;
        const url = `/tires/${id}/${slug}`;

        articleCard.innerHTML =
        `
            <a href="${url}">
                <div class="s88-catalogue-showcase-card__inner">
                    <figure class="s88-catalogue-showcase-grid__figure">
                        <img
                            src="${tire.photos[0].main_photo}"
                            alt="${tire.models[0].name}"
                            class="s88-catalogue-showcase-grid__image">
                    </figure>
                </div>
                <div class="s88-catalogue-showcase-grid__info s88-u-margin--md-top">
                    <h3 class="s88-c-card__title s88-u-text-white">${tire.models[0].name}</h3>
                    <span class="${stockClass}">${stockStatus}</span>
                </div>
            </a>
        `;
        tireFeature.appendChild(articleCard);
    })
}

// INITIALIZATION
async function loadData()
{
    try
    {
        const response = await fetch("/js/tire.json");
        items = await response.json();

        console.log("Data List:", items);

        const tireId = getTireIdFromURL();
        displayViewTiresItem(tireId);

        // Only render tire lists on pages that have the tires container
        if(document.getElementById("tires")) {
            renderTiresList(items);
            dropdownTireFamily(items);
            dropdownVehicleType(items);
            dropdownTireSize(items);
        }

        const clearFilter = document.getElementById("clearFilterBtn");
        const offcanvasFilterClear = document.getElementById("offcanvasFilterClear");

        if(clearFilter)
        {
            clearFilter.addEventListener("click", () => {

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
        
        if(offcanvasFilterClear)
        {
            offcanvasFilterClear.addEventListener("click", () => {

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

        btnSearchTire.addEventListener("click", (e) => 
        {
            e.preventDefault();
            if (!btnSearchTire.classList.contains("is-disabled"))
            {
                searchTireAvailable();
            }
        });

        const searchInputTire = document.getElementById("searchTireInput");
        searchInputTire.addEventListener("input", function()
        {
            if (searchInputTire.value.toLowerCase().trim().length > 0) 
            {
                btnSearchTire.classList.remove("is-disabled");
            } 
            else 
            {
                btnSearchTire.classList.add("is-disabled");
            }
        });

        renderDropdownListTireSize(items);
        tireSizeLabel.textContent = 'Tire Size';

        renderDropdownListYearRelease(items);
        renderFeaturedTire(items);

    }
    catch (error)
    {
        console.error(error);
    }
}

loadData();
document.addEventListener("DOMContentLoaded", toCurrentPage);