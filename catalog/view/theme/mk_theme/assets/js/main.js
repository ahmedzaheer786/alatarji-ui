// 
$(document).ready(function () {
    //////////** arrow top **//////////
    $(window).scroll(function () {
        $(this).scrollTop() >= 500 ? $(".arrow-top").fadeIn(500) : $(".arrow-top").fadeOut(500);

        $(this).scrollTop() >= 120 ? $("body").addClass("fixedHeader") : $("body").removeClass("fixedHeader");
        $(this).scrollTop() >= 240 ? $("body").addClass("fixedHeader_lg") : $("body").removeClass("fixedHeader_lg");
    });
    $(".arrow-top").click(function () {
        $("html,body").animate({
            scrollTop: 0
        }, 1500);
    });
    ///////// **modal** /////////
    $('.mo-modal-overlay').click(function () {
        $(".mo-modal-overlay").fadeOut(400);
        $(".mo-modal").removeClass("mo-modal-in");
        $("body").removeClass("overflow");
        localStorage.setItem('newsletter-popup', 0);
    });
    $('.mo-modal').click(function (e) {
        e.stopPropagation();
    });
    $('.mo-modal-close').click(function () {
        $(".mo-modal-overlay").fadeOut(400);
        $(".mo-modal").removeClass("mo-modal-in");
        $("body").removeClass("overflow");
        localStorage.setItem('newsletter-popup', 0);
    });

    ///////// **footer** /////////
    if ($(window).width() <= 767) {
        $(".nav-foot-head").addClass("mo-accordion");
        $(".foot-nav").addClass("mo-panel");
    }
    ///////// **ACC** /////////
    $('.mo-accordion').click(function () {
        $(".mo-accordion").not(this).removeClass("active");
        $(this).toggleClass("active");
        if ($(this).siblings().css('display') == 'none') {
            $(this).siblings().slideDown(500);
        } else {
            $(this).siblings().slideUp(500);
        }
        $(".mo-accordion").not(this).siblings().slideUp(500);
    })
    //////////** mega menu **//////////
    if ($(window).width() <= 767) {
        $(".sub2-btn>a").removeAttr("href")
        $(".menu-icon").click(function () {
            $("nav").addClass("active")
            $("body").addClass("overflow")
            $(".mo-overlay").fadeIn(300);
        });
        $(".mo-overlay,.close-menu").click(function () {
            $("nav").removeClass("active")
            $("body").removeClass("overflow")
            $(".mo-overlay").fadeOut(400);
        });
        $('.drop-btn>.nav-a,.drop-btn>.cats-a,.top-setting>.setting-anchor').click(function () {
            $(this).toggleClass("active");
            if ($(this).siblings().css('display') == 'none') {
                $(this).siblings().slideDown(500);
            } else {
                $(this).siblings().slideUp(500);
            }
            this.scrollIntoView({block: 'center'});
        })
        $('.sub2-btn>.sub-a').click(function () {
            $(".sub2-btn>.sub-a").not(this).removeClass("active");
            $(this).toggleClass("active");
            if ($(this).siblings().css('display') == 'none') {
                $(this).siblings().slideDown(500);
            } else {
                $(this).siblings().slideUp(500);
            }
            $(".sub2-btn>.sub-a").not(this).siblings().slideUp(500);
        })
    }

    if ($(window).width() <= 991) {
        $(".top-setting").click(function () {
            $(this).addClass("active");
            $(".mo-overlay").show();
        });
        $(".mo-overlay").click(function () {
            $(".top-setting").removeClass("active");
            $(".mo-overlay").hide();
        });
    }
    $(".header-message span.closeBtn").click(function () {
        $(".header-message").slideUp();
        localStorage.setItem('header_comment', 'off');
        localStorage.setItem('header_comment_exp', Date.now() + (3600000 * 24));
    });
    ///////// **acc ACC** /////////
    if ($(window).width() <= 991) {
        $(".aside-head").click(function () {
            $(this).toggleClass("active");
            $(this).siblings().slideToggle(500);
        });
    }
    $('a[data-scroll]').click(function (e) {
        e.preventDefault();
        //Set Offset Distance from top to account for fixed nav
        var target = ('#' + $(this).data('scroll'));
        var $target = $(target);
        //Animate the scroll to, include easing lib if you want more fancypants easings
        $('html, body').stop().animate({
            'scrollTop': $target.offset().top - 100
        }, 1000, 'swing');
    });
    ///////// **product gallery** /////////
    // ////////** products slider **//////////
    var productswiper = new Swiper('.products-slider.related-slider .swiper-container', {
        loop: true,
        pagination: {
            el: '.products-slider.related-slider .swiper-pagination',
            clickable: true
        },
        navigation: {
            nextEl: '.products-slider.related-slider .swiper-button-next',
            prevEl: '.products-slider.related-slider .swiper-button-prev'
        },
        breakpoints: {
            0: {
                slidesPerView: 2.2,
                spaceBetween: 10
            },
            480: {
                slidesPerView: 2.5,
                spaceBetween: 23
            },
            992: {
                slidesPerView: 3,
                spaceBetween: 23
            },
            1199: {
                slidesPerView: 4,
                spaceBetween: 23
            }
        }
    });
    var galleryThumbs = new Swiper('.thumbs-imgs .swiper-container', {
        navigation: {
            nextEl: '.thumbs-imgs .swiper-button-next',
            prevEl: '.thumbs-imgs .swiper-button-prev',
        },
        breakpoints: {
            0: {
                slidesPerView: 3,
                spaceBetween: 8,
            },
            992: {
                spaceBetween: 33,
                slidesPerView: 4,
            },
        },
    });
    var galleryTop = new Swiper('.main-imgs', {
        spaceBetween: 10,
        thumbs: {
            swiper: galleryThumbs,
        },
        pagination: {
            el: '.mainimgs-pagination',
            clickable: true
        },
    });

    if ($("li").hasClass("sub-active")) {
        $(".acc-li").removeClass("active")
    }



    $('.view-ico.grid-view').click(function (e) {
        $('.view-ico.grid-view').addClass("active")
        $('.view-ico.list-view').removeClass("active")
        $('.products-cats-grid').removeClass("list")
        $('.products-grid').removeClass("list")
    });
    $('.view-ico.list-view').click(function (e) {
        $('.view-ico.list-view').addClass("active")
        $('.view-ico.grid-view').removeClass("active")
        $('.products-cats-grid').addClass("list")
        $('.products-grid').addClass("list")
    });
    
    
    
    ///////////////////////////// cart
    $('.cart-ico').click(function (e) {
        $("body").addClass("overflow");
        $(".cartMenu").addClass("active");
        $(".sideCartOverlay").fadeIn(300);
    });
    $('.cart').on('click', '.sideCartOverlay,.sideCartClose', function (e) {
        $("body").removeClass("overflow");
        $(".cartMenu").removeClass("active");
        $(".sideCartOverlay").fadeOut(300);
    });

    $('.tool.add_to_cart').on('click', function() {
        var scrollTop = $(document).scrollTop();
        var sideCartBody = $('.sideCartBody');
        var cart = $('.cart .mo-text').parent();
        var imgtodrag = $(this).closest('.product').find(".product-img img");
        if (sideCartBody.length) {
            var imgclone = imgtodrag.clone()
                .css({
                    'opacity': '0.8',
                    'position': 'absolute',
                    'height': '150px',
                    'width': '150px',
                    'border-radius': '50%',
                    'z-index': '9999'
                })
                .appendTo($('body'))
                .offset({
                    top: imgtodrag.offset().top,
                    left: imgtodrag.offset().left
                })
                .animate({
                    'top': cart.offset().top + 10,
                    'left': cart.offset().left + 10,
                    'width': 75,
                    'height': 75
                });
            $(document).scrollTop(scrollTop);

            imgclone.animate({
                'width': 0,
                'height': 0
            }, function () {
                $(this).detach()
            });
        }
    })


});