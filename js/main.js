
$(document).ready(function () {

    $('[data-toggle="tooltip"]').tooltip();

    $('.back-to-top').on('click', function () {
        $('html, body').animate({
            scrollTop: 0
        }, 500);
    });

    $(window).on('scroll', function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn();
        } else {
            $('.back-to-top').fadeOut();
        }
    });

});
