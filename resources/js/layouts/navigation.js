// =========================================
// OFFCANVAS
// =========================================
document.addEventListener("DOMContentLoaded", function() 
{
    const offcanvas = document.querySelector(".s88-offcanvas");
    
    if(offcanvas)
    {
        const openBtn = document.getElementById("openBtn");
        const closeBtn = document.getElementById("closeBtn");

        if (openBtn && offcanvas) 
        {
            openBtn.addEventListener("click", function() 
            {
                offcanvas.classList.add("s88-is-active");
                document.body.style.overflow = "hidden";
            });
        }

        if (closeBtn && offcanvas) 
        {
            closeBtn.addEventListener("click", function() 
            {
                offcanvas.classList.remove("s88-is-active");
                document.body.style.overflow = "auto";
            });
        }
    }
});

// =========================================
// DROPDOWN
// =========================================
document.addEventListener("DOMContentLoaded", function() {
    const vehicleTypeBtn = document.getElementById("vehicleTypeBtn");
    
    if(vehicleTypeBtn)
    {
        const parentLi = vehicleTypeBtn.parentElement;
        const icon = vehicleTypeBtn.querySelector("i");

        vehicleTypeBtn.addEventListener("click", function(e) {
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

document.addEventListener("DOMContentLoaded", function() {
    const tireSizeBtn = document.getElementById("tireSizeBtn");
    
    if(tireSizeBtn)
    {
        const parentLi = tireSizeBtn.parentElement; // The .tire-mega li
        const icon = tireSizeBtn.querySelector("i");

        tireSizeBtn.addEventListener("click", function(e) {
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

document.addEventListener("DOMContentLoaded", function() {
    const tiresOffcanvasBtn = document.getElementById("tiresOffcanvasBtn");
    
    if(tiresOffcanvasBtn)
    {
        const parentLi = tiresOffcanvasBtn.parentElement;
        const icon = tiresOffcanvasBtn.querySelector("i");

        tiresOffcanvasBtn.addEventListener("click", function(e) {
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

document.addEventListener("DOMContentLoaded", function() {
    const servicesOffcanvasBtn = document.getElementById("servicesOffcanvasBtn");
    
    if(servicesOffcanvasBtn)
    {
        const parentLi = servicesOffcanvasBtn.parentElement;
        const icon = servicesOffcanvasBtn.querySelector("i");

        servicesOffcanvasBtn.addEventListener("click", function(e) {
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