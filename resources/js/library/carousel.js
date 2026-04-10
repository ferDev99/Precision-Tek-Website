const crslTrck = document.getElementById("relatedTire");
const crslPrvBtn = document.getElementById("carouselPrevButton");
const crslNxtBtn = document.getElementById("carouselNextButton");

if (crslTrck && crslPrvBtn && crslNxtBtn)
{
    let currentIndex = 0;
    const cardWidth = 345;
    const gap = 20;
    const cardsToShow = 4;

    function updateMainCarousel()
    {

        const offset = -currentIndex * (cardWidth + gap);
        crslTrck.style.transform = `translateX(${offset}px)`;

    }

    crslPrvBtn.addEventListener("click", () =>
    {
        if (currentIndex > 0)
        {
            currentIndex--;
        }
        else
        {
            currentIndex = maxIndex;
        }
        updateMainCarousel();
    });

    crslNxtBtn.addEventListener("click", () =>
    {
        const totalCards = crslTrck.children.length;
        const maxIndex = Math.max(0, totalCards - cardsToShow);

        if (currentIndex < maxIndex)
        {
            currentIndex++;
        }
        else
        {
            currentIndex = 0;
        }
        updateMainCarousel();
    });

    updateMainCarousel();
}