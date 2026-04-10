<section class="s88-tires s88-u-margin--xl-block">
    <div class="s88-l-container--lg">

        <div class="s88-tires__header">
            <h2 class="s88-u-title">All Tires</h2>
            <p class="s88-u-paragraph">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Commodi, quasi!</p>
        </div>

        <div class="s88-tires__wrapper s88-u-margin--lg-top">

            <!-- OFFCANVAS BUTTON -->
            <div class="s88-tires__offcanvas-btn">
                <button
                    type="button"
                    id="openOffcanvasBtn">
                    <i class="bx bx-slider"></i>
                </button>
            </div>

            <div class="s88-tires__filter">

                <div class="s88-tire__filter-header">
                    <h4>FILTER BY</h4>
                </div>

                <div class="s88-tires__filter-dropdown s88-u-margin--lg-top">
                    <ul class="s88-tires__filter-ul">
                        <li class="s88-tires__filter-li">
                            <a
                                href=""
                                id="tiresFamilyBtn"
                                class="s88-tires__filter-link">
                                <span id="displayTextTireFamily"></span>
                                <i class="bx bx-plus"></i>
                            </a>
                            
                            <ul id="tireFamily" class="s88-tires__sub-menu"></ul>
                        </li>
                        <li class="s88-tires__filter-li">
                            <a
                                href=""
                                id="vehicleTypeBtn"
                                class="s88-tires__filter-link">
                                <span id="displayTextVehicleType"></span>
                                <i class="bx bx-plus"></i>
                            </a>
                            
                            <ul id="vehicleType" class="s88-tires__sub-menu"></ul>
                        </li>
                        <li class="s88-tires__filter-li">
                            <a
                                href=""
                                id="tiresSizeBtn"
                                class="s88-tires__filter-link">
                                <span id="displayTextTireSize"></span>
                                <i class="bx bx-plus"></i>
                            </a>
                            
                            <ul id="tireSize" class="s88-tires__sub-menu"></ul>
                        </li>
                    </ul>
                </div>

                <div class="s88-tires__filter-clear s88-u-margin--lg-top">
                    <button
                        type="button"
                        id="clearFilterBtn">
                        Clear Filter
                    </button>
                </div>

            </div>

            <div class="s88-tires__grid-list" id="tires"></div>
        </div>

    </div>
</section>