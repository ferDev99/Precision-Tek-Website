const mix = require('laravel-mix');

mix.js('resources/js/layouts/header.js', 'public/js/layouts')
   .js('resources/js/library/dropdown-btn.js', 'public/js/library')
   .js('resources/js/pages/services.js', 'public/js/pages')
   .js('resources/js/pages/service-img.js', 'public/js/pages')
   .js('resources/js/library/tire-catalog.js', 'public/js/library')
   .js('resources/js/library/carousel.js', 'public/js/library')
   .js('resources/js/layouts/offcanvas.js', 'public/js/layouts')
   .js('resources/js/layouts/navigation.js', 'public/js/layouts')
   .js('resources/js/pages/part-catalog.js', 'public/js/pages')
   .js('resources/js/pages/promo.js', 'public/js/pages');

mix.postCss('resources/css/app.css', 'public/css');

mix.copyDirectory('resources/assets/images', 'public/assets/images');