let items = [];

// AUTO PART RENDER DISPLAY
function renderAutoPartItem(autoPartItem)
{
    const partItem = document.getElementById("parts");

    if(!autoPartItem || autoPartItem.length === 0)
    {
        partItem.innerHTML = '<p class="u-text-center">No Data Found.</p>';
        return;
    }

    partItem.innerHTML = ''

    autoPartItem.forEach(part => {

        const articlePart = document.createElement("article");
        articlePart.classList.add("s88-inventory__grid-card");

        articlePart.innerHTML =
        `
            <figure class="s88-inventory__grid-figure">
                <img
                    src="${part.photo}"
                    class="s88-inventory__grid-image"
                    alt="${part.part_name}">
            </figure>
            <div class="s88-inventory__grid-info">
                <h3 class="u-item-title">${part.part_name}</h3>
            </div>
        `;
        partItem.appendChild(articlePart);
    });
}

// ONLY SEARCH INPUT TYPE AND WILL DISPLAY IMMEDIATELY INSTEAD HIT ENTER BUTTON
function searchAutoPartItem()
{
    const searchTerm = document.getElementById("searchAutoPart").value.toLowerCase().trim();

    const filteredItem = items.filter(part => {
        return part.part_name && part.part_name.toLowerCase().includes(searchTerm);
    });

    renderAutoPartItem(filteredItem);

}

// TOTAL INVNETORY
function inventoryCount()
{
    const totalInventory = document.getElementById("totalInventory");
    const itemCount = items.length;

    totalInventory.textContent = itemCount;
}

async function loadData()
{
    try
    {
        const response = await fetch("/js/part.json");
        items = await response.json();

        console.log("Part List:", items);

        renderAutoPartItem(items);
        inventoryCount();
    }
    catch(error)
    {
        console.error(error);
    }
}

document.addEventListener("DOMContentLoaded", function() {
    loadData();
    
    const searchInput = document.getElementById("searchAutoPart");
    searchInput.addEventListener('keyup', searchAutoPartItem);
})
