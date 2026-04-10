<section class="s88-catalogue s88-u-margin--xl-block">
    <div class="s88-l-container--lg">

        <header class="s88-catalogue__header">
            <h2 class="s88-u-title">Search Tires</h2>
            <p class="s88-u-paragraph">Our best-selling tires for every road and adventure.</p>
        </header>

        <div class="s88-catalogue-finder s88-u-margin--md-top">

            <div class="s88-catalogue__input-wrapper">
                <i class="bx bx-search"></i>
                <input
                    type="text"
                    placeholder="Search tire available"
                    class="s88-catalogue__input s88-u-margin--sm-left"
                    id="searchTireInput">
            </div>

            <div class="s88-catalogue__dropdown">
                <ul class="s88-catalogue__dropdown-menu">
                    <li class="s88-catalogue__dropdown-item">
                        <a
                            href=""
                            class="s88-catalogue__dropdown-link">
                            <span
                                class="s88-catalogue__dropdown-label"
                                id="tireSizeLabel">
                            </span>
                            <i class="bx bx-chevron-down s88-catalogue__dropdown-icon"></i>
                        </a>
                        <ul
                            class="s88-catalogue__dropdown-submenu"
                            id="tireSizeList">
                        </ul>
                    </li>
                </ul>
            </div>

            <div class="s88-catalogue__dropdown">
                <ul class="s88-catalogue__dropdown-menu">
                    <li class="s88-catalogue__dropdown-item">
                        <a
                            href=""
                            class="s88-catalogue__dropdown-link"
                            id="yearBtnLink">
                            <span
                                class="s88-catalogue__dropdown-label"
                                id="yearLabel">
                            </span>
                            <i class="bx bx-chevron-down s88-catalogue__dropdown-icon"></i>
                        </a>
                        <ul
                            class="s88-catalogue__dropdown-submenu"
                            id="yearReleaseList">
                        </ul>
                    </li>
                </ul>
            </div>

            <div class="s88-catalogue__button">
                <button
                    type="button"
                    id="buttonSearchTire">
                    SEARCH
                </button>
            </div>

        </div>

        <!-- FEATURE TIRES -->
        <div class="s88-catalogue-showcase s88-u-margin--xl-top">

            <div class="s88-catalogue-showcase__header">
                <h2 class="s88-u-title s88-u-text-white">Feature Tires</h2>
                <p class="s88-u-subtitle s88-u-text-white">Our best-selling tires for every road and adventure.</p>
            </div>

            <div class="s88-catalogue-showcase-grid s88-u-margin--md-top" id="featuredTire"></div>

            <!-- Pagination Dots -->
            <div class="s88-catalogue-showcase-grid__pagination">
                <button class="s88-catalogue-showcase-grid__dot active" data-slide="0" aria-label="Slide 1"></button>
                <button class="s88-catalogue-showcase-grid__dot" data-slide="1" aria-label="Slide 2"></button>
                <button class="s88-catalogue-showcase-grid__dot" data-slide="2" aria-label="Slide 3"></button>
                <button class="s88-catalogue-showcase-grid__dot" data-slide="3" aria-label="Slide 4"></button>
            </div>

        </div>

    </div>
</section>