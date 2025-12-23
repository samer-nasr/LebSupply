$(document).ready(function() {
    // Mobile Menu Toggle
    $('#mobile-menu-btn').click(function() {
        $('#mobile-menu').toggleClass('hidden');
    });

    // Smooth Scrolling
    $('a[href^="#"]').on('click', function(event) {
        var target = $(this.getAttribute('href'));
        if( target.length ) {
            event.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 80
            }, 1000);
        }
    });

    // Sticky Header Shadow on Scroll
    $(window).scroll(function() {
        if ($(window).scrollTop() > 10) {
            $('nav').addClass('shadow-md');
        } else {
            $('nav').removeClass('shadow-md');
        }
    });
});
