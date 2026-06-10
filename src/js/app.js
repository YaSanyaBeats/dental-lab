function renderCustomPagination(swiper, current, total) {
    current = String(current).padStart(2, '0');
    total = String(total).padStart(2, '0');
    return `
        <div class="counter__text counter__text_color">${current}</div>
        <div class="counter__text counter__text_color">/</div>
        <div class="counter__text">${total}</div>
    `;
}

function renderBulletsPagination(index, className) {
    return `
        <div class="pagination__dot ${className}"></div>
    `;
}

function initSwipers() {
    if(!isTablet) {
        window.teamSwiper = new Swiper('.team__swiper', {
            slidesPerView: 'auto',
            grabCursor: true,
            navigation: {
                prevEl: '.team__nav .slider-nav__btn_prev',
                nextEl: '.team__nav .slider-nav__btn_next',
            },
            pagination: {
                el: '.team__counter',
                type: 'custom',
                renderCustom: renderCustomPagination
            },
        });
    }
    else {
        window.teamSwiper = new Swiper('.team__swiper', {
            slidesPerView: 'auto',
            grabCursor: true,
            navigation: {
                prevEl: '.team__nav .slider-nav__btn_prev',
                nextEl: '.team__nav .slider-nav__btn_next',
            },
            pagination: {
                el: '.team__pagination',
                type: 'bullets',
                clickable: true,
                bulletClass: 'pagination__dot',
                bulletActiveClass: 'pagination__dot_active',
                bulletElement: 'div',
                modifierClass: 'pagination-',
                renderBullet: renderBulletsPagination
            },
        });
    }
    

    window.testimonials = new Swiper('.testimonials__slider', {
        slidesPerView: 'auto',
        grabCursor: true,
        navigation: {
            prevEl: '.testimonials__nav .slider-nav__btn_prev',
            nextEl: '.testimonials__nav .slider-nav__btn_next',
        },
        pagination: {
            el: '.testimonials__counter',
            type: 'custom',
            renderCustom: renderCustomPagination
        },
    });

    window.cases = new Swiper('.cases__slider', {
        slidesPerView: 'auto',
        grabCursor: true,
        navigation: {
            prevEl: '.cases__nav .slider-nav__btn_prev',
            nextEl: '.cases__nav .slider-nav__btn_next',
        },
        pagination: {
            el: '.cases__counter',
            type: 'custom',
            renderCustom: renderCustomPagination
        },
    });

    window.caseCards = new Swiper('.cases__slide-inner-swiper', {
        slidesPerView: 1,
        allowTouchMove: false,
        pagination: {
            el: '.cases__slide-inner-pagination',
            type: 'bullets',
            clickable: true,
            bulletClass: 'pagination__dot',
            bulletActiveClass: 'pagination__dot_active',
            bulletElement: 'div',
            modifierClass: 'pagination-',
            renderBullet: renderBulletsPagination
        },
    });

    if(!window.isTablet) {
        window.education = new Swiper('.education__slider', {
            slidesPerView: 'auto',
            grabCursor: true,
            navigation: {
                prevEl: '.education__nav .slider-nav__btn_prev',
                nextEl: '.education__nav .slider-nav__btn_next',
            },
            pagination: {
                el: '.education__counter',
                type: 'custom',
                renderCustom: renderCustomPagination
            },
        });
    }
    else {
        window.education = new Swiper('.education__slider', {
            slidesPerView: 'auto',
            grabCursor: true,
            pagination: {
                el: '.education__pagination',
                type: 'bullets',
                clickable: true,
                bulletClass: 'pagination__dot',
                bulletActiveClass: 'pagination__dot_active',
                bulletElement: 'div',
                modifierClass: 'pagination-',
                renderBullet: renderBulletsPagination
            },
        });
    }

    window.news = new Swiper('.news__slider', {
        slidesPerView: 'auto',
        grabCursor: true,
        navigation: {
            prevEl: '.news__nav .slider-nav__btn_prev',
            nextEl: '.news__nav .slider-nav__btn_next',
        },
        pagination: {
            el: '.news__counter',
            type: 'custom',
            renderCustom: renderCustomPagination
        },
    });

    if(window.isTablet) {
        window.catalogMobile = new Swiper('.catalog__panel', {
            slidesPerView: 'auto',
            pagination: {
                el: '.catalog__pagination',
                type: 'bullets',
                clickable: true,
                bulletClass: 'pagination__dot',
                bulletActiveClass: 'pagination__dot_active',
                bulletElement: 'div',
                modifierClass: 'pagination-',
                renderBullet: renderBulletsPagination
            },
        })
    }

    if(window.isTablet) {
        window.advantages = new Swiper('.advantages__track-wrapper', {
            slidesPerView: 'auto',
            pagination: {
                el: '.advantages__pagination',
                type: 'bullets',
                clickable: true,
                bulletClass: 'pagination__dot',
                bulletActiveClass: 'pagination__dot_active',
                bulletElement: 'div',
                modifierClass: 'pagination-',
                renderBullet: renderBulletsPagination
            },
        })
    }

    if(window.isTablet) {
        window.advantages = new Swiper('.advantages__track-wrapper', {
            slidesPerView: 'auto',
            pagination: {
                el: '.advantages__pagination',
                type: 'bullets',
                clickable: true,
                bulletClass: 'pagination__dot',
                bulletActiveClass: 'pagination__dot_active',
                bulletElement: 'div',
                modifierClass: 'pagination-',
                renderBullet: renderBulletsPagination
            },
        })
    }

    if(window.isTablet) {
        window.envinroment = new Swiper('.environment__right', {
            slidesPerView: 1,
            pagination: {
                el: '.environment__pagination-swiper',
                type: 'bullets',
                clickable: true,
                bulletClass: 'pagination__dot',
                bulletActiveClass: 'pagination__dot_active',
                bulletElement: 'div',
                modifierClass: 'pagination-',
                renderBullet: renderBulletsPagination
            },
        })
    }

}

function initEnvironmentScrollPin() {
    const $pagination = $('.environment__pagination');
    const $stack = $('.environment__stack');
    const $slots = $('.environment__stack-slot');

    const STICKY_TOP = 104;
    const STACK_CARD_GAP = 300;

    function getStackDocumentTop(stack) {
        const r = stack.getBoundingClientRect();
        return r.top + window.scrollY;
    }

    // Заполняем пагинацию нужным количеством точек
    $slots.each(() => {
        const $btn = $('<div>', {
            class: 'pagination__dot',
        });
        $pagination.append($btn);
    });


    const $dots = $pagination.find('.pagination__dot');
    function updateActiveDotFromScroll() {
        let active = 0;
        for (let i = 0; i < $slots.length; i++) {
            const r = $slots[i].getBoundingClientRect();
            if (r.top <= STICKY_TOP + 1) {
                active = i;
            }
        }

        $dots.removeClass('pagination__dot_active').eq(active).addClass('pagination__dot_active');
    }

    $dots.on('click', function () {
        const idx = $(this).index();
        const stack = $stack.get(0);

        const cardHeight = window.innerHeight - STICKY_TOP;
        const step = cardHeight + STACK_CARD_GAP;
        const flowTop = getStackDocumentTop(stack) + idx * step;

        const maxY = Math.max(
            0,
            document.documentElement.scrollHeight - window.innerHeight
        );
        const targetY = Math.min(maxY, Math.max(0, flowTop - STICKY_TOP));

        window.scrollTo({ top: targetY, behavior: 'smooth' });
    });

    $(window).on('scroll', updateActiveDotFromScroll);
    updateActiveDotFromScroll();
}

function initAdvantagesScrollPin() {
    if(window.isTablet) {
        return;
    }
    const $host = $('.advantages__pin-host');
    const $track = $('.advantages__track');
    const $viewport = $('.advantages__viewport');
    const host = $host.get(0);
    const track = $track.get(0);
    const viewport = $viewport.get(0);
    if (!host || !track || !viewport) return;

    const mqDesktop = window.matchMedia('(min-width: 768px)');
    const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = 0;

    function maxTranslate() {
        return Math.max(0, track.scrollWidth - viewport.clientWidth);
    }

    function isPinnedMode() {
        return mqDesktop.matches && !mqReduce.matches;
    }

    function applyLayout() {
        if (!isPinnedMode()) {
            $host.css('height', '');
            $track.css('transform', '');
            return;
        }
        const m = maxTranslate();
        $host.css('height', `${$(window).height() + m}px`);
        updateTrack();
    }

    function updateTrack() {
        if (!isPinnedMode()) return;
        const m = maxTranslate();
        const extra = host.offsetHeight - $(window).height();
        if (extra <= 0 || m <= 0) {
            $track.css('transform', '');
            return;
        }
        const hostTop = $host.offset().top;
        const y = $(window).scrollTop();
        let t = (y - hostTop) / extra;
        t = Math.max(0, Math.min(1, t));
        $track.css('transform', `translate3d(${-t * m}px, 0, 0)`);
    }

    function onScroll() {
        if (rafId) return;
        rafId = requestAnimationFrame(() => {
            rafId = 0;
            updateTrack();
        });
    }

    mqDesktop.addEventListener('change', applyLayout);
    mqReduce.addEventListener('change', applyLayout);
    $(window).on('scroll.advantagesPin', onScroll);
    $(window).on('resize.advantagesPin', applyLayout);

    let ro;
    if (typeof ResizeObserver !== 'undefined') {
        ro = new ResizeObserver(applyLayout);
        ro.observe(track);
        ro.observe(viewport);
    }

    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(applyLayout);
    }
    applyLayout();
}

function initLabStatsCounters() {
    const $section = $('.lab-stats');
    if (!$section.length) return;

    const $values = $section.find('.lab-stats__value');
    if (!$values.length) return;

    const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');

    $values.each(function () {
        const $el = $(this);
        const target = parseInt(String($el.text()).replace(/\s/g, ''), 10);
        if (Number.isNaN(target)) return;
        $el.attr('data-target', String(target));
        if (!mqReduce.matches) {
            $el.text('0');
        }
    });

    if (mqReduce.matches) return;

    let started = false;

    function run() {
        if (started) return;
        started = true;

        const duration = 1400;
        const startTime = performance.now();
        const items = [];
        $values.each(function () {
            const $el = $(this);
            const target = parseInt($el.attr('data-target'), 10);
            if (!Number.isNaN(target)) {
                items.push({ $el, target });
            }
        });

        function frame(now) {
            const elapsed = now - startTime;
            const t = Math.min(1, elapsed / duration);
            const ease = 1 - Math.pow(1 - t, 3);

            items.forEach(({ $el, target }) => {
                $el.text(String(Math.round(ease * target)));
            });

            if (t < 1) {
                requestAnimationFrame(frame);
            } else {
                items.forEach(({ $el, target }) => {
                    $el.text(String(target));
                });
            }
        }

        requestAnimationFrame(frame);
    }

    if (typeof IntersectionObserver === 'undefined') {
        run();
        return;
    }

    const io = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    run();
                    io.disconnect();
                }
            });
        },
        { root: null, threshold: 0.2, rootMargin: '0px 0px -40px 0px' }
    );

    io.observe($section.get(0));
}

function initCatalogAsideImages() {
    $('.catalog').each(function () {
        const $catalog = $(this);
        const $imgs = $catalog.find('.catalog__aside-gallery .catalog__aside-img');
        const $grid = $catalog.find('.catalog__grid');
        if (!$imgs.length || !$grid.length) return;

        function clearActiveAsideImgs() {
            $imgs.removeClass('catalog__aside-img_active');
        }

        function setActiveAsideImg(index) {
            const i = Math.max(0, Math.min(index, $imgs.length - 1));
            $imgs.removeClass('catalog__aside-img_active');
            $imgs.eq(i).addClass('catalog__aside-img_active');
        }

        clearActiveAsideImgs();

        $grid.on('mouseenter', '.catalog__card', function () {
            const raw = $(this).data('img');
            const n = parseInt(raw, 10);
            if (Number.isNaN(n)) return;
            setActiveAsideImg(n);
        });

        $grid.on('mouseleave', function () {
            clearActiveAsideImgs();
        });
    });
}

function initUIKit() {
    if(!window.isTablet) {
        UIkit.parallax('.hero__video', {
            scale: '0.5,1.02',
            y: '40%, 100%',
            easing: '-1',
            start: '115vh'
        });
    }

    UIkit.filter('.catalog', {
        target: '.catalog__grid',
        animation: 'delayed-fade'
    });

    UIkit.util.on('.catalog', 'afterFilter', () => {
        window.catalogMobile.update();
        window.catalogMobile.slideTo(0);
    });

    if(!window.isTablet) {
        UIkit.sticky('.how-work__sidebar', {
            end: true,
            offset: '164px'
        });
    }

    if(!window.isMobile) {
        UIkit.scrollspy('.how-work__steps', {
            target: '> .how-work__item',
            cls: 'how-work__item_active',
            repeat: true,
            margin: '-500px',
            hidden: false
        });
    }
    else {
        UIkit.scrollspy('.how-work__steps', {
            target: '> .how-work__item',
            cls: 'how-work__item_active',
            repeat: true,
            margin: '-300px',
            hidden: false
        });
    }

    if(!window.isTablet) {
        UIkit.sticky('.environment__left', {
            end: true,
            offset: '104px'
        });
    }

    if(!window.isTablet) {
        UIkit.parallax('.expert-spotlight__quote', {
            y: '-100, 200'
        });
    }

    if(!window.isTablet) {
        UIkit.sticky('.faq__intro', {
            end: true,
            offset: '164px'
        });
    }

    $('.close-popup_btn').click(function(event) {
        event.preventDefault();
        let modal = $(this).parents('.uk-offcanvas, .uk-modal');
        if(modal.length) {
            if($(modal).hasClass('uk-offcanvas')) {
                UIkit.offcanvas(modal).hide();
                console.log(modal);
            }
            if($(modal).hasClass('uk-modal')) {
                UIkit.modal(modal).hide();
            }
            
        }
    })
}

const VIEWPORT_MOBILE = 768;
const VIEWPORT_TABLET = 1100;
const VIEWPORT_LAPTOP = 1440;
const VIEWPORT_DESKTOP = 1832;

function refreshViewportFlags() {
    const w = window.innerWidth;
    window.isMobile = w <= VIEWPORT_MOBILE;
    window.isTablet = w <= VIEWPORT_TABLET
    window.isLaptop = w <= VIEWPORT_LAPTOP;
    window.isDesktop = w <= VIEWPORT_DESKTOP;
}

async function initMap() {
    // Промис `ymaps3.ready` будет зарезолвлен, когда загрузятся все компоненты основного модуля API
    await ymaps3.ready;
    const node = $('.contacts-map__map');
    if(!node.length) {
        return;
    }
    const {YMap, YMapDefaultSchemeLayer, YMapDefaultFeaturesLayer, YMapMarker} = ymaps3;

    const MAP_CENTER = [82.909314, 55.028567];

    // Иницилиазируем карту
    const map = new YMap(node.get(0), {
            location: {
                center: MAP_CENTER,
                zoom: 13
            }
        }
    );

    map.addChild(new YMapDefaultSchemeLayer());
    map.addChild(new YMapDefaultFeaturesLayer());

    const markerEl = document.createElement('div');
    markerEl.className = 'contacts-map__marker';
    const markerImg = document.createElement('img');
    markerImg.src = 'images/icons/map-icon.svg';
    markerImg.alt = '';
    markerImg.width = 52;
    markerImg.height = 55;
    markerEl.appendChild(markerImg);

    map.addChild(
        new YMapMarker(
            {
                coordinates: MAP_CENTER
            },
            markerEl
        )
    );
}

function initFormAttach() {
    const ATTACH_MAX_BYTES = 10 * 1024 * 1024;

    function formatAttachFileSize(bytes) {
        if (bytes < 1024) {
            return `${bytes} б`;
        }
        if (bytes < 1024 * 1024) {
            return `${(bytes / 1024).toFixed(1).replace(/\.0$/, '')} Кб`;
        }
        return `${(bytes / (1024 * 1024)).toFixed(1).replace(/\.0$/, '')} Мб`;
    }

    function parseAttachAcceptExtensions(acceptAttr) {
        if (!acceptAttr || !String(acceptAttr).trim()) {
            return ['.pdf', '.jpg', '.jpeg', '.png'];
        }
        return acceptAttr.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
    }

    function attachFileExtensionAllowed(fileName, extensions) {
        const dot = fileName.lastIndexOf('.');
        const ext = dot >= 0 ? fileName.slice(dot).toLowerCase() : '';
        return extensions.includes(ext);
    }

    document.querySelectorAll('.attach').forEach((root) => {
        const input = root.querySelector('.attach__file-input');
        const listEl = root.querySelector('.attach__files');
        const trigger = root.querySelector('.attach__file-label');
        if (!input || !listEl) {
            return;
        }

        const allowedExts = parseAttachAcceptExtensions(input.getAttribute('accept'));
        const dt = new DataTransfer();

        function syncInputFiles() {
            input.files = dt.files;
        }

        function appendFileRow(file) {
            const row = document.createElement('div');
            row.className = 'attach__files-elem';

            const icon = document.createElement('img');
            icon.src = 'images/icons/trash.svg';
            icon.className = 'attach__files-elem-icon';
            icon.alt = '';

            const meta = document.createElement('div');
            meta.className = 'attach__files-elem-meta';

            const title = document.createElement('div');
            title.className = 'attach__files-elem-title text_16 text_mobile-14';
            title.textContent = file.name;

            const hint = document.createElement('div');
            hint.className = 'attach__files-elem-hint text_14 text_mobile-12';
            hint.textContent = formatAttachFileSize(file.size);

            meta.appendChild(title);
            meta.appendChild(hint);
            row.appendChild(icon);
            row.appendChild(meta);
            listEl.appendChild(row);

            icon.addEventListener('click', () => {
                const idx = Array.from(listEl.children).indexOf(row);
                if (idx === -1) {
                    return;
                }
                dt.items.remove(idx);
                row.remove();
                syncInputFiles();
            });
        }

        if (trigger) {
            trigger.addEventListener('click', () => {
                input.click();
            });
        }

        input.addEventListener('change', () => {
            const picked = Array.from(input.files || []);
            for (const file of picked) {
                if (file.size > ATTACH_MAX_BYTES) {
                    alert(`Файл «${file.name}» больше 10 Мб.`);
                    continue;
                }
                if (!attachFileExtensionAllowed(file.name, allowedExts)) {
                    alert(`Файл «${file.name}» недопустимого формата. Разрешены: PDF, JPG, JPEG, PNG.`);
                    continue;
                }
                dt.items.add(file);
                appendFileRow(file);
            }
            syncInputFiles();
        });
    });
}

function initAjax() {
    const formConfig = {
        name: {
            required: true,
        },
        phone: {
            required: true,
            phoneMask: true
        },
        privacy: {
            required: true
        },
    };

    function validateForm($form, formData) {
        const valuesByName = {};

        formData.forEach((item) => {
            if (!item || !item.name) {
                return;
            }
            valuesByName[item.name] = String(item.value || '').trim();
        });

        Object.keys(formConfig).forEach((fieldName) => {
            const $field = $form.find(`[name="${fieldName}"]`);
            $field.removeClass('input_error checkbox_error');
        });

        let isValid = true;

        Object.entries(formConfig).forEach(([fieldName, rules]) => {
            const $field = $form.find(`[name="${fieldName}"]`);
            const value = valuesByName[fieldName] || '';
            const hasField = Object.prototype.hasOwnProperty.call(valuesByName, fieldName);
            const isCheckbox = $field.length && $field.first().attr('type') === 'checkbox';

            let fieldInvalid = false;

            if (rules.required) {
                if (isCheckbox) {
                    if (!$field.filter(':checked').length) {
                        fieldInvalid = true;
                    }
                } else if (!hasField || !value) {
                    fieldInvalid = true;
                }
            }

            if (rules.phoneMask && value.length !== 16) {
                fieldInvalid = true;
            }

            if (fieldInvalid) {
                isValid = false;
                
                if ($field.length) {
                    if (isCheckbox) {
                        console.log($field);
                        $field.parents('.checkbox').addClass('checkbox_error');
                    } else {
                        $field.parents('.input__field').addClass('input__field_error');
                    }
                }
            }
        });

        return isValid;
    }
    
    $('.ajax-form').on('submit', function(event) {
        event.preventDefault();
        const $form = $(this);
        const data = $form.serializeArray();

        if (!validateForm($form, data)) {
            return;
        }

        const $btn = $($form.find('.ajax-form__btn'));
        const copyHTML = $btn.html();
        $btn.html('<div uk-spinner="ratio: 0.5"></div>');
        $btn.addClass('button_disabled');
        setTimeout(() => {
            $btn.html(copyHTML);
            $btn.removeClass('button_disabled');
            $form.addClass('ajax-form_success');
        }, 1000);
    })

    $('.full-form__success-btn').on('click', function(event) {
        $('.ajax-form_success').removeClass('ajax-form_success');
    })

    $('.input').on('input', function(event) {
        $(this).parents('.input__field_error').removeClass('input__field_error');
    })

    $('.checkbox').on('change', function(event) {
        $(this).removeClass('checkbox_error');
    })
}

$(document).ready(function () {
    refreshViewportFlags();
    initSwipers();
    initEnvironmentScrollPin();
    initAdvantagesScrollPin();
    initLabStatsCounters();
    initCatalogAsideImages();
    initUIKit();
    initMap();
    initFormAttach();
    initAjax();
});
