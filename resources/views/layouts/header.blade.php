<header class="s88-header" id="header">
    <div class="s88-l-container--lg">

        <div class="s88-header__wrapper s88-u-padding--lg-block">

            <!-- === HEADER LOGO === -->
            <a href="{{ url('/') }}" class="s88-header__logo-link">
                <figure class="s88-header__logo-figure">
                    <img src="{{ mix('assets/images/ptek-white-red.png') }}" alt="PrecisionTek Logo" class="s88-header__logo-image">
                </figure>
            </a>

            <!-- === NAVIGATION MENU === -->
            <nav class="s88-header__nav" aria-label="Main Website Navigation">
                <ul class="s88-header__nav-list">
                    <li class="s88-header__nav-item">
                        <a href="{{ url('/') }}" class="s88-header__nav-link">
                            <span>Home</span>
                        </a>
                    </li>
                    <li class="s88-header__nav-item">
                        <a href="{{ url('/tires') }}" class="s88-header__nav-link">
                            <span>Tires</span>
                        </a>
                    </li>
                    <li class="s88-header__nav-item">
                        <a href="{{ url('/services') }}" class="s88-header__nav-link">Services</a>
                    </li>
                    <li class="s88-header__nav-item">
                        <a href="{{ url('/parts') }}" class="s88-header__nav-link">Auto Parts</a>
                    </li>
                    <li class="s88-header__nav-item">
                        <a href="{{ url('/promo') }}" class="s88-header__nav-link">Special Offers</a>
                    </li>
                    <li class="s88-header__nav-item">
                        <a href="{{ url('/about-us') }}" class="s88-header__nav-link">About Us</a>
                    </li>
                    <li class="s88-header__nav-item">
                        <a href="{{ url('/contact-us') }}" class="s88-header__nav-link">Contact Us</a>
                    </li>
                </ul>
            </nav>

            <!-- === HEADER ACTION === -->
            <div class="s88-header__action">

                <button type="button" class="s88-header__burger" id="openBtn" aria-label="Open the Mobile Menu" aria-controls="header-nav">
                    <i class="bx bx-menu"></i>
                </button>

                <div class="s88-visibility">
                    <a
                        href="tel:+639688851350"
                        class="s88-c-btn s88-c-btn--accent">
                        (63) 968 885 1350
                    </a>
                </div>

            </div>

        </div>

    </div>
</header>