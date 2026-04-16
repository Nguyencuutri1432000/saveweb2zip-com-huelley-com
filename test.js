fetch("https://fakestoreapi.com/products").then((data) => { // console.log(data); json format
    return data.json(); //converted to object
}).then((objectData) => {
    console.log('Data log debug'+ objectData);
    let tableData = "";
    objectData.slice(0, 4).forEach((values, index) => {
    let totalSlides;
    let timeline;
    if (index === 0){
        totalSlides = 4;  
        timeline='--slideshow-timeline: --slide-0, --slide-1, --slide-2, --slide-3;--slide-min-height: auto;--slide-min-height-desktop: auto;';
    } 
    else if (index === 1 || index === 2)
    {
        totalSlides = 3;
        timeline='--slideshow-timeline: --slide-0, --slide-1, --slide-2;--slide-min-height: auto;--slide-min-height-desktop: auto;';
    } 
    else if (index === 3)
    {
        totalSlides = 5;
        timeline='--slideshow-timeline: --slide-0, --slide-1, --slide-2, --slide-3, --slide-4;--slide-min-height: auto;--slide-min-height-desktop: auto;';
    } 
    tableData += `
        <slideshow-slide ref="slides[]" aria-hidden="${index === 0 ? "false" : "true"}" style="--slideshow-timeline: --slide-${index}; --product-media-fit: cover; --grid-template-rows: 50dvh 1fr; --grid-template-rows-desktop: 70dvh 1fr;" class="resource-list__slide">
            <div class="resource-list__item">
            <style data-shopify=""></style>
            <product-card class="product-card size-style" style="--size-style-width: ;--size-style-height: ;" data-product-id="9112391352546" id="product-card-AMmg2WXlUOWFDeCtRM__static-product-card" data-product-transition="true" data-featured-media-url="//huelley.com/cdn/shop/files/IMG_6853copy.jpg?v=1774512486&width=500" on:click="/handleViewTransition">
                <a id="0a54d70a70d65849cd35c340fc0ceed1" href="index_ItemDetail.html" class="product-card__link" ref="productCardLink">   
                <span class="visually-hidden">
                    ${values.title}
                </span>  </a>  
                <div class="
                    product-card__content
                    layout-panel-flex
                    layout-panel-flex--column
                    product-grid__card
                    spacing-style
                    border-style
                    gap-style  
                    " style="
                    --border-width: 1px; --border-style: none; --border-color:
                    rgb(var(--color-border-rgb) / 1.0); --border-radius:
                    0px; 
                    --flex-direction: column; --flex-wrap: nowrap; --flex-wrap-mobile: wrap;
                    --horizontal-alignment: ; --vertical-alignment: ;
                    --vertical-alignment-mobile: ;
                    --padding-block-start: 0px;--padding-block-end: 0px;--padding-inline-start: 0px;--padding-inline-end: 0px;
                    --product-card-gap: 8px;
                    --quick-add-display: flex;
                    --quick-add-mobile-display: flex;
                    --quick-add-mobile-opacity: 1;
                    ">
                    <div ref="cardGallery" class="card-gallery card-gallery-ANVlsRTFsSDV2OVRES__product_card_gallery_PhczVC spacing-style border-style" style="
                        --border-width: 1px; --border-style: none; --border-color:
                        rgb(var(--color-border-rgb) / 1.0); --border-radius:
                        0px; 
                        --padding-block-start: 0px;--padding-block-end: 0px;--padding-inline-start: 0px;--padding-inline-end: 0px;
                        --gallery-aspect-ratio: 4 / 5;
                        " data-product-id="9112391352546" on:pointerenter="/previewImage" on:pointerleave="/resetImage" data-view-transition-to-main-product="" data-image-ratio="portrait">
                        <a class="contents" ref="cardGalleryLink" href="index_ItemDetail.html" aria-label="${values.title}">
                        <slideshow-component ref="slideshow" style="${timeline}" initial-slide="0" infinite="" data-generic-media-size="${totalSlides}">
                            <slideshow-container ref="slideshowContainer">
                                <slideshow-arrows position="center">
                                    <button class="
                                    slideshow-control slideshow-control--previous
                                    slideshow-control--style-arrow
                                    button button-unstyled button-unstyled--transparent
                                    flip-x
                                    " aria-label="Previous slide" on:click="/previous" ref="previous">
                                    <span class="svg-wrapper icon-arrow">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none">
                                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--icon-stroke-width)" vector-effect="non-scaling-stroke" d="M4.25 10h11.5m0 0-4-4m4 4-4 4"></path>
                                        </svg>
                                    </span>
                                    </button>
                                    <button class="
                                    slideshow-control slideshow-control--next
                                    slideshow-control--style-arrow
                                    button button-unstyled button-unstyled--transparent
                                    " aria-label="Next slide" on:click="/next" ref="next">
                                    <span class="svg-wrapper icon-arrow">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none">
                                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--icon-stroke-width)" vector-effect="non-scaling-stroke" d="M4.25 10h11.5m0 0-4-4m4 4-4 4"></path>
                                        </svg>
                                    </span>
                                    </button>
                                </slideshow-arrows>
                                <slideshow-slides tabindex="-1" ref="scroller">
                                    <slideshow-slide ref="slides[]" aria-hidden="false" style="--slideshow-timeline: --slide-0; --product-media-fit: cover; --grid-template-rows: 50dvh 1fr; --grid-template-rows-desktop: 70dvh 1fr;" class="product-media-container media-fit product-media-container--image" slide-id="37862445908194">
                                    <div class="product-media" style="--ratio: 0.800038454143434" data-media-id="37862445908194">  
                                        <img src="images/IMG_6853copy_1.jpg" alt="${values.title}" width="3840" height="4800" loading="eager" sizes="(min-width: 750px) 33.333333333333336vw, 100vw" class="product-media__image" fetchpriority="auto" style="--focal-point: 50.0% 50.0%;"></div>
                                    </slideshow-slide>
                                    <slideshow-slide ref="slides[]" aria-hidden="true" style="--slideshow-timeline: --slide-1; --product-media-fit: cover; --grid-template-rows: 50dvh 1fr; --grid-template-rows-desktop: 70dvh 1fr;" class="product-media-container media-fit product-media-container--image" slide-id="37862445940962">
                                    <div class="product-media" style="--ratio: 0.8001561280249805" data-media-id="37862445940962"> 
                                        <img src="images/IMG_6855copy.jpg" alt="${values.title}" width="3840" height="4799" loading="lazy" sizes="auto, (min-width: 750px) 33.333333333333336vw, 100vw" class="product-media__image" fetchpriority="auto" style="--focal-point: 50.0% 50.0%;"></div>
                                    </slideshow-slide>
                                </slideshow-slides>
                            </slideshow-container>
                        </slideshow-component>
                        </a>
                        <div class="product-badges product-badges--bottom-left" style="
                        --badge-border-radius: 40px;
                        --badge-font-family: var(--font-body--family); --badge-font-weight: var(--font-body--weight); --badge-text-transform: none;
                        "></div>
                        <quick-add-component class="quick-add color-scheme-425b2267-e302-40b6-be77-82d81f0f92c9 " ref="quickAdd" data-product-title="${values.title}" data-quick-add-button="choose" data-product-options-count="1">
                        <product-form-component data-section-id="template--21258583343330__product_list_themegen" data-product-id="9112391352546" on:submit="/handleSubmit" class="quick-add__product-form-component">
                            <div class="visually-hidden" aria-live="assertive" role="status" aria-atomic="true" ref="liveRegion"></div>
                            <form method="post" action="/cart/add" id="QuickAdd-ProductForm-9112391352546-ANVlsRTFsSDV2OVRES__product_card_gallery_PhczVC" accept-charset="UTF-8" class="shopify-product-form" enctype="multipart/form-data" novalidate="novalidate" data-type="add-to-cart-form">
                                <input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="id" ref="variantId" value="47474977439970">      <input type="hidden" name="quantity" value="1">      
                                <add-to-cart-component ref="addToCartButtonContainer" data-product-variant-media="//huelley.com/cdn/shop/files/IMG_6853copy.jpg?v=1774512486&width=100" data-add-to-cart-animation="true">
                                    <button type="submit" name="add" ref="addToCartButton" on:click="/handleClick" class="button button quick-add__button quick-add__button--add add-to-cart-button">
                                    <span class="add-to-cart-text">
                                        <span aria-hidden="true" class="svg-wrapper add-to-cart-icon">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none">
                                                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--icon-stroke-width)" d="M16.608 9.421V6.906H3.392v8.016c0 .567.224 1.112.624 1.513.4.402.941.627 1.506.627H8.63M8.818 3h2.333c.618 0 1.212.247 1.649.686a2.35 2.35 0 0 1 .683 1.658v1.562H6.486V5.344c0-.622.246-1.218.683-1.658A2.33 2.33 0 0 1 8.82 3"></path>
                                                <path stroke="currentColor" stroke-linecap="round" stroke-width="var(--icon-stroke-width)" d="M14.608 12.563v5m2.5-2.5h-5"></path>
                                            </svg>
                                        </span>
                                        <span class="add-to-cart-text__content is-visually-hidden-mobile">        <span>          <span>Add</span>        </span>      </span>    
                                    </span>
                                    <span class="add-to-cart__added">
                                        <span class="svg-wrapper add-to-cart__added-icon">
                                            <svg aria-hidden="true" class="checkmark-burst" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <g class="check">
                                                <circle class="ring" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></circle>
                                                <path class="tick" d="M9 12.75L11.25 15L15 9.75" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                                                </g>
                                                <g class="burst">
                                                <g style="--index: 0;">
                                                    <line class="line" stroke-linecap="round" pathLength="1" x1="12" y1="8.5" x2="12" y2="15.5" stroke="currentColor"></line>
                                                </g>
                                                <g style="--index: 1;">
                                                    <line class="line" stroke-linecap="round" pathLength="1" x1="12" y1="8.5" x2="12" y2="15.5" stroke="currentColor"></line>
                                                </g>
                                                <g style="--index: 2;">
                                                    <line class="line" stroke-linecap="round" pathLength="1" x1="12" y1="8.5" x2="12" y2="15.5" stroke="currentColor"></line>
                                                </g>
                                                <g style="--index: 3;">
                                                    <line class="line" stroke-linecap="round" pathLength="1" x1="12" y1="8.5" x2="12" y2="15.5" stroke="currentColor"></line>
                                                </g>
                                                <g style="--index: 4;">
                                                    <line class="line" stroke-linecap="round" pathLength="1" x1="12" y1="8.5" x2="12" y2="15.5" stroke="currentColor"></line>
                                                </g>
                                                <g style="--index: 5;">
                                                    <line class="line" stroke-linecap="round" pathLength="1" x1="12" y1="8.5" x2="12" y2="15.5" stroke="currentColor"></line>
                                                </g>
                                                <g style="--index: 6;">
                                                    <line class="line" stroke-linecap="round" pathLength="1" x1="12" y1="8.5" x2="12" y2="15.5" stroke="currentColor"></line>
                                                </g>
                                                <g style="--index: 7;">
                                                    <line class="line" stroke-linecap="round" pathLength="1" x1="12" y1="8.5" x2="12" y2="15.5" stroke="currentColor"></line>
                                                </g>
                                                </g>
                                            </svg>
                                        </span>
                                    </span>
                                    </button>
                                </add-to-cart-component>
                                <button class="button quick-add__button quick-add__button--choose add-to-cart-button" type="button" name="add" on:click="quick-add-component/handleClick">
                                    <span class="add-to-cart-text">
                                    <span aria-hidden="true" class="svg-wrapper add-to-cart-icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none">
                                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--icon-stroke-width)" d="M16.608 9.421V6.906H3.392v8.016c0 .567.224 1.112.624 1.513.4.402.941.627 1.506.627H8.63M8.818 3h2.333c.618 0 1.212.247 1.649.686a2.35 2.35 0 0 1 .683 1.658v1.562H6.486V5.344c0-.622.246-1.218.683-1.658A2.33 2.33 0 0 1 8.82 3"></path>
                                            <path stroke="currentColor" stroke-linecap="round" stroke-width="var(--icon-stroke-width)" d="M14.608 12.563v5m2.5-2.5h-5"></path>
                                        </svg>
                                    </span>
                                    <span class="add-to-cart-text__content is-visually-hidden-mobile">
                                        <span>              
                                        <span>                
                                            Choose
                                        </span>            
                                        </span>          
                                    </span>        
                                    </span>
                                </button>
                                <input type="hidden" name="product-id" value="9112391352546"><input type="hidden" name="section-id" value="template--21258583343330__product_list_themegen">
                            </form>
                        </product-form-component>
                        </quick-add-component>
                    </div>
                    <div class="product-grid-view-zoom-out--details">
                        <h3 class="h4">${values.title}</h3>
                    </div>
                    <div class="
                        group-block
                        group-block--height-fit
                        group-block--width-fill
                        border-style
                        spacing-style
                        size-style
                        " style="
                        --border-width: 1px; --border-style: none; --border-color:
                        rgb(var(--color-border-rgb) / 1.0); --border-radius:
                        0px; 
                        --padding-block-start: 0px;--padding-block-end: 0px;--padding-inline-start: 0px;--padding-inline-end: 0px;
                        --size-style-width: 100%;--size-style-height: fit;--size-style-width-mobile: 100%; --size-style-width-mobile-min: 5rem;
                        " data-testid="group-block">
                        <div class="group-block__media-wrapper">    
                        </div>
                        <div class="
                        group-block-content
                        layout-panel-flex
                        layout-panel-flex--column
                        mobile-column
                        " style="--flex-direction: column; --flex-wrap: nowrap; --flex-wrap-mobile: wrap;
                        --gap: 0px;
                        --horizontal-alignment: flex-start; --vertical-alignment: center;
                        --vertical-alignment-mobile: center;
                        ">
                        <div class=" spacing-style text-block text-block--AdUd6ZHVNYWdVSnVHS__text_MEKzFi custom    text-block--align-left custom-typography  custom-font-size   " style="    --padding-block-start: 0px; --padding-block-end:0px; --padding-inline-start:0px; --padding-inline-end:0px;     --font-size: 1rem;      --font-weight: var(--font-heading--weight);--font-family: var(--font-heading--family);    --text-transform: none;    --text-wrap: pretty;          --line-height: var(--line-height--body-normal);        --letter-spacing: var(--letter-spacing--body-normal);    --width: 100%;    --max-width: var(--max-width--body-normal);          --text-align: left;          ">
                            <h6>${values.title}</h6>
                        </div>
                        <product-price class="text-block text-block--align-left custom-typography custom-font-size custom-color text-left custom spacing-style" data-block-id="AeDhRTXQyTW5WdnM4e__price_37riDf" data-product-id="9112391352546" style="
                            --color: var(--color-foreground);--font-size: 0.875rem;      --font-weight: var(--font-heading--weight);--font-family: var(--font-heading--family);    --text-transform: none;    --text-wrap: pretty;          --line-height: var(--line-height--body-tight);        --letter-spacing: var(--letter-spacing--body-normal);
                            --padding-block-start: 0px;--padding-block-end: 0px;--padding-inline-start: 0px;--padding-inline-end: 0px;
                            --width: 100%;
                            ">
                            <div ref="priceContainer">  
                                <span class="price">${values.price} VND</span>
                            </div>
                        </product-price>
                        </div>
                    </div>
                </div>
            </product-card>
            </div>
        </slideshow-slide>
        `;
    });
    console.log('Data log debug'+tableData);
    // document.getElementById("productData").innerHTML = tableData;
    document.querySelector("slideshow-slides").innerHTML = tableData;
    console.log('Data log debug' + document.querySelector("slideshow-slides"));
})