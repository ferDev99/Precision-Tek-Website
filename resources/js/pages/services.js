let items = [];

function renderServiceList(listService)
{

    const serviceList = document.getElementById("serviceList");
    serviceList.innerHTML = ""

    listService.forEach(s => {

        const articleCard = document.createElement("article");
        articleCard.classList.add("s88-service-list__card");

        articleCard.innerHTML =
        `
            <figure class="s88-service-list__card-figure">
                <img src="${s.photo}" alt="${s.name}" class="s88-service-list__card-image">
            </figure>
            <div class="s88-service-list__card-info">
                <h3 class="u-item-title">${s.name}</h3>
                <p class="u-item-description">
                    ${s.description}
                </p>
                <div class="">
                    <button type="button" class="s88-c-btn s88-c-btn--light s88-c-btn--full-width">Read More</button>
                </div>
            </div>
        `;
        serviceList.appendChild(articleCard);
    })

}

async function loadService()
{
    try
    {
        const response = await fetch("/js/services.json");
        items = await response.json();

        renderServiceList(items);
    }
    catch(error)
    {
        console.error(error);
    }
}

loadService();