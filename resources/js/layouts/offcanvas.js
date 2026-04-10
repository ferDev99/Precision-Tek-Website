document.addEventListener("DOMContentLoaded", function() 
{
    // OFFCANVAS HEADER
    const offcanvasFilter = document.querySelector(".s88-tires__offcanvas-filter");
    const openBtn = document.getElementById("openOffcanvasBtn");
    const closeBtn = document.getElementById("closeOffcanvasBtn");

    if (openBtn && offcanvasFilter) 
    {
        openBtn.addEventListener("click", function() 
        {
            offcanvasFilter.classList.add("s88-tires__offcanvas-active");
            document.body.style.overflow = "hidden";
        });
    }

    if (closeBtn && offcanvasFilter) 
    {
        closeBtn.addEventListener("click", function() 
        {
            offcanvasFilter.classList.remove("s88-tires__offcanvas-active");
            document.body.style.overflow = "auto";
        });
    }
    // OFFCANVAS HEADER END

});