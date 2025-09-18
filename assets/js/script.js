(function ($) {

    'use strict';

    $('.open-side-bar a').on('click', function (e) {
        e.preventDefault();
        $('.mobile-menu-section').toggleClass('active');
        $('body').toggleClass('overflow-hidden');
    });

    $('.close-side-bar a').on('click', function (e) {
        e.preventDefault();
        $('.mobile-menu-section').toggleClass('active');
        $('body').toggleClass('overflow-hidden');
    });

    $('#menu-col-1').hover(function () {
        $('#m-video-1').addClass('active');
        $('#m-video-1').siblings().removeClass('active');
        $('.mobile-menu-section').addClass('bg-1');
    }, function () {
        $('.mobile-menu-section').removeClass('bg-1');
        $('#m-video-1').removeClass('active');
        $('#m-video-default').addClass('active');
    });

    $('#menu-col-2').hover(function () {
        $('#m-video-2').addClass('active');
        $('#m-video-2').siblings().removeClass('active');
        $('.mobile-menu-section').addClass('bg-2');
    }, function () {
        $('.mobile-menu-section').removeClass('bg-2');
        $('#m-video-2').removeClass('active');
        $('#m-video-default').addClass('active');
    });

    $('#menu-col-3').hover(function () {
        $('#m-video-3').addClass('active');
        $('#m-video-3').siblings().removeClass('active');
        $('.mobile-menu-section').addClass('bg-3');
    }, function () {
        $('.mobile-menu-section').removeClass('bg-3');
        $('#m-video-3').removeClass('active');
        $('#m-video-default').addClass('active');
    });

    $('#menu-col-4').hover(function () {
        $('#m-video-4').addClass('active');
        $('#m-video-4').siblings().removeClass('active');
        $('.mobile-menu-section').addClass('bg-4');
    }, function () {
        $('.mobile-menu-section').removeClass('bg-4');
        $('#m-video-4').removeClass('active');
        $('#m-video-default').addClass('active');
    });

    $('#menu-col-5').hover(function () {
        $('#m-video-5').addClass('active');
        $('#m-video-5').siblings().removeClass('active');
        $('.mobile-menu-section').addClass('bg-5');
    }, function () {
        $('.mobile-menu-section').removeClass('bg-5');
        $('#m-video-5').removeClass('active');
        $('#m-video-default').addClass('active');
    });


    $('#open-menu-1 a').on('click', function (e) {
        e.preventDefault();
        $('.mobile-menu-wrap .menu-col').slideUp();
        $('#dropdown-col-1').slideDown();
        $('.mobile-menu-section').addClass('bg-1');
    });

    $('#open-menu-2 a').on('click', function (e) {
        e.preventDefault();
        $('.mobile-menu-wrap .menu-col').slideUp();
        $('#dropdown-col-2').slideDown();
        $('.mobile-menu-section').addClass('bg-2');
    });

    $('#open-menu-3 a').on('click', function (e) {
        e.preventDefault();
        $('.mobile-menu-wrap .menu-col').slideUp();
        $('#dropdown-col-3').slideDown();
        $('.mobile-menu-section').addClass('bg-3');
    });

    $('#open-menu-4 a').on('click', function (e) {
        e.preventDefault();
        $('.mobile-menu-wrap .menu-col').slideUp();
        $('#dropdown-col-4').slideDown();
        $('.mobile-menu-section').addClass('bg-4');
    });

    $('#open-menu-5 a').on('click', function (e) {
        e.preventDefault();
        $('.mobile-menu-wrap .menu-col').slideUp();
        $('#dropdown-col-5').slideDown();
        $('.mobile-menu-section').addClass('bg-5');
    });


    $('.dropdown-menu-wrap .menu-col .title a').on('click', function (e) {
        e.preventDefault();
        $('.mobile-menu-wrap .menu-col').slideDown();
        $('#dropdown-col-1,#dropdown-col-2,#dropdown-col-3,#dropdown-col-4,#dropdown-col-5').slideUp();
        $('.mobile-menu-section').removeClass('bg-1').removeClass('bg-2').removeClass('bg-3').removeClass('bg-4').removeClass('bg-5');
    });

    /*-------------------------------------------
        Sticky Header
    --------------------------------------------- */

    let win = $(window);
    let sticky_id = $(".header-area");
    win.on('scroll', function () {
        let scroll = win.scrollTop();
        if (scroll < 245) {
            sticky_id.removeClass("sticky-header");
        } else {
            sticky_id.addClass("sticky-header");
        }
    });

    /*------------------------------------
        Data-Background
    --------------------------------------*/
    $("[data-background]").each(function () {
        $(this).css("background-image", "url(" + $(this).attr("data-background") + ")")
    });

    $("[data-bg-color]").each(function () {
        $(this).css("background", $(this).attr("data-bg-color"))
    });

    var swiperHero = new Swiper('.hero-slider', {
        slidesPerView: 1,
        spaceBetween: 10,
        loop: true,
        effect: 'fade',
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        navigation: {
            nextEl: '.hero-button-next',
            prevEl: '.hero-button-prev',
        },
        thumbs: {
            swiper: {
                el: '.hero-thumb-slider',
                slidesPerView: 3,
                spaceBetween: 8,
                loop: true,
            },
        },
        on: {
            slideChange: function () {
                var videos = document.querySelectorAll('.swiper-slide-active video');
                if (videos.length > 0) {
                    videos.forEach(function (video) {
                        video.pause();
                        video.currentTime = 0;
                    });
                }
            },
            slideChangeTransitionEnd: function () {
                var activeVideo = document.querySelector('.swiper-slide-active video');
                if (activeVideo) {
                    activeVideo.play();
                }
            }
        }
    });

    // var thumbSlides = document.querySelectorAll('.hero-thumb-slider .swiper-slide');
    // thumbSlides.forEach(function (thumbSlide, index) {
    //     thumbSlide.addEventListener('click', function () {
    //         console.log(index)
    //         swiperHero.slideTo(index); // Manually trigger main swiper to change slide
    //     });
    // });


    var swiperCarousel1 = new Swiper('#carousel-content-slider-1 .swiper', {
        slidesPerView: 3,
        spaceBetween: 30,
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        navigation: {
            nextEl: '#carousel-button-next-1',
            prevEl: '#carousel-button-prev-1',
        },
        breakpoints: {
            320: {
                slidesPerView: 1,
            },
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 2,
            },
            1200: {
                slidesPerView: 3,
            },
        },
    });


    var swiperCarousel2 = new Swiper('#carousel-content-slider-2 .swiper', {
        slidesPerView: 3,
        spaceBetween: 30,
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        navigation: {
            nextEl: '#carousel-button-next-2',
            prevEl: '#carousel-button-prev-2',
        },
        breakpoints: {
            320: {
                slidesPerView: 1,
            },
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 2,
            },
            1200: {
                slidesPerView: 3,
            },
        },
    });


    var swiperCarousel3 = new Swiper('#carousel-content-slider-3 .swiper', {
        slidesPerView: 3,
        spaceBetween: 30,
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        navigation: {
            nextEl: '#carousel-button-next-3',
            prevEl: '#carousel-button-prev-3',
        },
        breakpoints: {
            320: {
                slidesPerView: 1,
            },
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 2,
            },
            1200: {
                slidesPerView: 3,
            },
        },
    });


    var swiperProduct = new Swiper('.product-slider .swiper', {
        slidesPerView: 3,
        spaceBetween: 30,
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        navigation: {
            nextEl: '.product-button-next',
            prevEl: '.product-button-prev',
        },
        breakpoints: {
            320: {
                slidesPerView: 1,
            },
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 2,
            },
            1200: {
                slidesPerView: 3,
            },
        },
    });


})(jQuery);
