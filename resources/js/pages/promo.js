let items = [];

function renderSalePromo(salePromo)
{
    const salePromoList = document.getElementById("salePromoList");
    salePromoList.innerHTML = '';

    const filterSalePromo = salePromo.filter(p => p.category.toLowerCase() === "tire");

    filterSalePromo.forEach(p => {

        const articleCard = document.createElement("article");
        articleCard.classList.add("s88-c-card");

        articleCard.innerHTML = 
        `
            <figure class="s88-c-card__figure">
                <img
                    src="${p.photo}"
                    alt="${p.name}"
                    class="s88-c-card__image">
            </figure>
            <div class="s88-tire__info s88-u-margin--md-top">
                <h3 class="s88-c-card__title">${p.name}</h3>
                <p class="s88-c-card__description">${p.description}</p>
            </div>
        `;
        salePromoList.appendChild(articleCard);
    })
}

function renderAutoRepairPromo(autoRepairPromo)
{
    const autoRepairPromoList = document.getElementById("autoRepairPromoList");
    autoRepairPromoList.innerHTML = ''

    const filterAutoPromo = autoRepairPromo.filter( p => p.category.toLowerCase() === "auto" );

    filterAutoPromo.forEach(p => {

        const articleCard = document.createElement("article");
        articleCard.classList.add("s88-c-card");

        articleCard.innerHTML = 
        `
            <figure class="s88-c-card__figure">
                <img
                    src="${p.photo}"
                    alt="${p.name}"
                    class="s88-c-card__image">
            </figure>
            <div class="s88-tire__info s88-u-margin--md-top">
                <h3 class="s88-c-card__title">${p.name}</h3>
                <p class="s88-c-card__description">${p.description}</p>
            </div>
        `;
        autoRepairPromoList.appendChild(articleCard);
    })
}

async function loadpromo()
{
    try
    {
        const response = await fetch("/js/promo.json");
        items = await response.json();

        renderSalePromo(items);
        renderAutoRepairPromo(items);
    }
    catch(error)
    {
        console.error(error)
    }
}

loadpromo();