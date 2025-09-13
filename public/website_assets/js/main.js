$(".navbar-toggler").click(function () {
  $("#navbarSupportedContent").slideToggle();
}),
  $(".dropdown").hover(
    function () {
      $(this).find(".dropdown-menu").stop(!0, !0).delay(200).slideDown(500);
    },
    function () {
      $(this).find(".dropdown-menu").stop(!0, !0).delay(200).slideUp(500);
    }
  ),
  $(window).scroll(function () {
    //console.log($(window).scrollTop()),
      43 < $(window).scrollTop() && $(".navbar").addClass("navbar-fixed"),
      $(window).scrollTop() < 44 && $(".navbar").removeClass("navbar-fixed");
  }),
  $(function () {
    $(".downarrow").on("click", function (o) {
      o.preventDefault(),
        $("html, body").animate(
          { scrollTop: $($(this).attr("href")).offset().top - 100 },
          500,
          "linear"
        );
    });
  }),
  $(".sugarcrm-slider").slick({
    lazyLoad: "ondemand",
    centerMode: !0,
    slidesToShow: 4,
    dots: !1,
    arrows: !0,
    autoplay: !0,
    swipe: !0,
    swipeToSlide: !0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          centerMode: !0,
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: !1,
          arrows: !1,
          dots: !1,
        },
      },
      {
        breakpoint: 991,
        settings: {
          centerMode: !1,
          slidesToShow: 2,
          slidesToScroll: 1,
          arrows: !1,
          autoplay: !0,
        },
      },
      {
        breakpoint: 767,
        settings: {
          centerMode: !1,
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: !1,
          autoplay: !0,
        },
      },
    ],
  }),
  $(".suite-slider").slick({
    centerMode: !0,
    slidesToShow: 4,
    dots: !1,
    arrows: !0,
    autoplay: !0,
    swipe: !0,
    swipeToSlide: !0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: !1,
          arrows: !1,
          dots: !1,
        },
      },
      {
        breakpoint: 991,
        settings: {
          centerMode: !1,
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: !1,
          autoplay: !0,
        },
      },
      {
        breakpoint: 767,
        settings: {
          centerMode: !1,
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: !1,
          autoplay: !0,
        },
      },
    ],
  }),
  $(".wordpress-slider").slick({
    centerMode: !0,
    slidesToShow: 4,
    dots: !1,
    arrows: !0,
    swipe: !0,
    autoplay: !0,
    swipeToSlide: !0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: !1,
          arrows: !1,
          dots: !1,
        },
      },
      {
        breakpoint: 991,
        settings: {
          centerMode: !1,
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: !1,
          autoplay: !0,
        },
      },
      {
        breakpoint: 767,
        settings: {
          centerMode: !1,
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: !1,
          autoplay: !0,
        },
      },
    ],
  }),
  $(".logoslider").slick({
    dots: !1,
    arrows: !1,
    infinite: !0,
    speed: 300,
    autoplay: !0,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: !1,
          arrows: !1,
          dots: !1,
        },
      },
      {
        breakpoint: 600,
        settings: { slidesToShow: 3, arrows: !1, slidesToScroll: 1 },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1, slidesToScroll: 1, arrows: !1 },
      },
    ],
  }),
  $(".testimonial-slider").slick({
    dots: !0,
    arrows: !1,
    infinite: !0,
    speed: 300,
    autoplay: !0,
    slidesToShow: 2,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: !1,
          arrows: !1,
          dots: !1,
        },
      },
      {
        breakpoint: 600,
        settings: { slidesToShow: 1, slidesToScroll: 1, arrows: !1, dots: !1 },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1, slidesToScroll: 1, arrows: !1, dots: !1 },
      },
    ],
  }),
  $(".skills-slider").slick({
    centerMode: !0,
    slidesToShow: 4,
    dots: !1,
    arrows: !0,
    swipe: !0,
    autoplay: !0,
    swipeToSlide: !0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          centerMode: !0,
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: !1,
          dots: !1,
          autoplay: !0,
        },
      },
      {
        breakpoint: 991,
        settings: {
          centerMode: !1,
          slidesToShow: 2,
          slidesToScroll: 1,
          arrows: !1,
          autoplay: !0,
        },
      },
      {
        breakpoint: 767,
        settings: {
          centerMode: !1,
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: !1,
          autoplay: !0,
        },
      },
    ],
  }),
  $(".other-services-slider").slick({
    centerMode: !0,
    slidesToShow: 4,
    dots: !1,
    arrows: !0,
    autoplay: !0,
    swipe: !0,
    swipeToSlide: !0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          centerMode: !0,
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: !1,
          arrows: !1,
          dots: !1,
        },
      },
      {
        breakpoint: 991,
        settings: {
          centerMode: !1,
          slidesToShow: 2,
          slidesToScroll: 1,
          arrows: !1,
          autoplay: !0,
        },
      },
      {
        breakpoint: 767,
        settings: {
          centerMode: !1,
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: !1,
          autoplay: !0,
        },
      },
    ],
  }),
  $(".banner-slider").slick({
    dots: !0,
    infinite: 1,
    fade: true,
    cssEase: "linear",
    speed: 400,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: !0,
    autoplaySpeed: 2e3,
    arrows: !1,
    dotsClass: "vertical-dots",
  }),
  (function (i) {
    i.fn.menumaker = function (o) {
      var s = i(this),
        e = i.extend({ format: "dropdown", sticky: !0 }, o);
      return this.each(function () {
        return (
          i(this)
            .find(".button")
            .on("click", function () {
              i(this).toggleClass("menu-opened");
              var o = i(this).next("ul");
              o.hasClass("open")
                ? o.slideToggle().removeClass("open")
                : (o.slideToggle().addClass("open"),
                  "dropdown" === e.format && o.find("ul").show());
            }),
          s.find("li ul").parent().addClass("has-sub"),
          (multiTg = function () {
            s.find(".has-sub").prepend('<span class="submenu-button"></span>'),
              s.find(".submenu-button").on("click", function () {
                i(this).toggleClass("submenu-opened"),
                  i(this).siblings("ul").hasClass("open")
                    ? i(this).siblings("ul").removeClass("open").slideToggle()
                    : i(this).siblings("ul").addClass("open").slideToggle();
              });
          }),
          "multitoggle" === e.format ? multiTg() : s.addClass("dropdown"),
          !0 === e.sticky && s.css("position", "fixed"),
          (resizeFix = function () {
            1e3 < i(window).width() && s.find("ul").show(),
              i(window).width() <= 1e3 &&
                s.find("ul").hide().removeClass("open");
          }),
          resizeFix(),
          i(window).on("resize", resizeFix)
        );
      });
    };
  })(jQuery),
  (function (o) {
    o(document).ready(function () {
      o("#cssmenu").menumaker({ format: "multitoggle" });
    }),
      o(window).scroll(function () {
        50 < o(this).scrollTop()
          ? o("#back-to-top").fadeIn()
          : o("#back-to-top").fadeOut();
      }),
      o("#back-to-top").click(function () {
        return o("body,html").animate({ scrollTop: 0 }, 800), !1;
      });
  })(jQuery);
