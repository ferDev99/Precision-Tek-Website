document.addEventListener("DOMContentLoaded", function() {
    const vehicleTypeBtn = document.getElementById("vehicleTypeBtn");
    
    if(vehicleTypeBtn)
    {
        const parentLi = vehicleTypeBtn.parentElement; // The .tire-mega li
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
    const tiresFamilyBtn = document.getElementById("tiresFamilyBtn");
    
    if(tiresFamilyBtn)
    {
        const parentLi = tiresFamilyBtn.parentElement;
        const icon = tiresFamilyBtn.querySelector("i");

        tiresFamilyBtn.addEventListener("click", function(e) {
            e.preventDefault();

            parentLi.classList.toggle("active");

            if (parentLi.classList.contains("active"))
            {
                icon.classList.replace("bx-plus", "bx-minus");
            }
            else
            {
                icon.classList.replace("bx-minus", "bx-plus");
            }
        });
    }
});

document.addEventListener("DOMContentLoaded", function() {
    const vehicleTypeBtn = document.getElementById("vehicleTypeBtn");
    
    if(vehicleTypeBtn)
    {
        const parentLi = vehicleTypeBtn.parentElement;
        const icon = vehicleTypeBtn.querySelector("i");

        vehicleTypeBtn.addEventListener("click", function(e) {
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
    const tiresSizeBtn = document.getElementById("tiresSizeBtn");
    
    if(tiresSizeBtn)
    {
        const parentLi = tiresSizeBtn.parentElement;
        const icon = tiresSizeBtn.querySelector("i");

        tiresSizeBtn.addEventListener("click", function(e) {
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
document.addEventListener("DOMContentLoaded", function()
{
    const dropdownLinks = document.querySelectorAll(".s88-catalogue__finder-link");

    dropdownLinks.forEach(link =>
    {
        link.addEventListener("click", function(e)
        {
            e.preventDefault();
            e.stopPropagation();

            const parentLi = this.parentElement;
            const icon = this.querySelector("i");

            parentLi.classList.toggle("active");

            if (icon.classList.contains("bx-chevron-down"))
            {
                icon.classList.replace("bx-chevron-down", "bx-chevron-up");
            }
            else
            {
                icon.classList.replace("bx-chevron-up", "bx-chevron-down");
            }

            dropdownLinks.forEach(otherLink =>
            {
                const otherParent = otherLink.parentElement;
                const otherIcon = otherLink.querySelector("i");

                if (otherParent !== parentLi)
                {
                    otherParent.classList.remove("active");
                    otherIcon.classList.replace("bx-chevron-up", "bx-chevron-down");
                }
            });
        });
    });

    document.addEventListener("click", function(e)
    {
        dropdownLinks.forEach(link =>
        {
            const parentLi = link.parentElement;
            const icon = link.querySelector("i");

            if (!parentLi.contains(e.target))
            {
                parentLi.classList.remove("active");

                if (icon.classList.contains("bx-chevron-up"))
                {
                    icon.classList.replace("bx-chevron-up", "bx-chevron-down");
                }
            }
        });
    });
});

document.addEventListener("DOMContentLoaded", function()
{
    const dropdownLinks = document.querySelectorAll(".s88-catalogue__dropdown-link");

    dropdownLinks.forEach(link =>
    {
        link.addEventListener("click", function(e)
        {
            e.preventDefault();
            e.stopPropagation();

            const parentLi = this.parentElement;
            const icon = this.querySelector("i");

            parentLi.classList.toggle("active");

            if (icon.classList.contains("bx-chevron-down"))
            {
                icon.classList.replace("bx-chevron-down", "bx-chevron-up");
            }
            else
            {
                icon.classList.replace("bx-chevron-up", "bx-chevron-down");
            }

            dropdownLinks.forEach(otherLink =>
            {
                const otherParent = otherLink.parentElement;
                const otherIcon = otherLink.querySelector("i");

                if (otherParent !== parentLi)
                {
                    otherParent.classList.remove("active");
                    otherIcon.classList.replace("bx-chevron-up", "bx-chevron-down");
                }
            });
        });
    });

    document.addEventListener("click", function(e)
    {
        dropdownLinks.forEach(link =>
        {
            const parentLi = link.parentElement;
            const icon = link.querySelector("i");

            if (!parentLi.contains(e.target))
            {
                parentLi.classList.remove("active");

                if (icon.classList.contains("bx-chevron-up"))
                {
                    icon.classList.replace("bx-chevron-up", "bx-chevron-down");
                }
            }
        });
    });
});


// FOR OFFCANVAS UNDER TIRES PAGES
document.addEventListener("DOMContentLoaded", function()
{
    const offcanvasTireFamily = document.getElementById("offcanvasTireFamily");
    
    if(offcanvasTireFamily)
    {
        const parentLi = offcanvasTireFamily.parentElement;
        const icon = offcanvasTireFamily.querySelector("i");

        offcanvasTireFamily.addEventListener("click", function(e)
        {
            e.preventDefault();

            parentLi.classList.toggle("active");

            if (parentLi.classList.contains("active"))
            {
                icon.classList.replace("bx-plus", "bx-minus");
            }
            else
            {
                icon.classList.replace("bx-minus", "bx-plus");
            }
        });
    }
});

document.addEventListener("DOMContentLoaded", function()
{
    const offcanvasVehicle = document.getElementById("offcanvasVehicle");
    
    if(offcanvasVehicle)
    {
        const parentLi = offcanvasVehicle.parentElement;
        const icon = offcanvasVehicle.querySelector("i");

        offcanvasVehicle.addEventListener("click", function(e)
        {
            e.preventDefault();

            parentLi.classList.toggle("active");

            if (parentLi.classList.contains("active"))
            {
                icon.classList.replace("bx-plus", "bx-minus");
            }
            else
            {
                icon.classList.replace("bx-minus", "bx-plus");
            }
        });
    }
});

document.addEventListener("DOMContentLoaded", function()
{
    const offcanvasTireSize = document.getElementById("offcanvasTireSize");
    
    if(offcanvasTireSize)
    {
        const parentLi = offcanvasTireSize.parentElement;
        const icon = offcanvasTireSize.querySelector("i");

        offcanvasTireSize.addEventListener("click", function(e)
        {
            e.preventDefault();

            parentLi.classList.toggle("active");

            if (parentLi.classList.contains("active"))
            {
                icon.classList.replace("bx-plus", "bx-minus");
            }
            else
            {
                icon.classList.replace("bx-minus", "bx-plus");
            }
        });
    }
});