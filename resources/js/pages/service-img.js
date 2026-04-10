document.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelectorAll('.s88-autoservice__link');
    const mainImg = document.getElementById('main-service-img');
    const serviceSection = document.getElementById('service');

    links.forEach(link => {
        link.addEventListener('click', function() {
            links.forEach(l => l.classList.remove('active'));
            this.classList.add('active');

            const newSrc = this.getAttribute('data-image');

            mainImg.style.opacity = '0.5';
            
            setTimeout(() => {
                mainImg.src = newSrc;
                serviceSection.style.backgroundImage = `linear-gradient(0deg,#12121212, #12121212), linear-gradient(180deg,#00000000, #000000), url('${newSrc}')`;
                mainImg.style.opacity = '1';
            }, 300);
        });
    });
});