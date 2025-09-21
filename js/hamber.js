$(document).ready(function () {
    $(".hamber").click(function () {
        $(this).toggleClass("active");
        $("ul.nav-list").toggleClass("active");
        if ($(".close-hamber").length === 0) {
            $("body").append("<div class='close-hamber'></div>");
        }
    });
    $(".arrow").click(function () {
        $(this).toggleClass("active");
        $(".drp").toggleClass("active");
    });
    $(document).on("click", ".close-hamber", function () {
        $(".drp").removeClass("active");
        $(".arrow").removeClass("active");
        $("ul.nav-list").removeClass("active");
        $(".hamber").removeClass("active");
        $(this).remove();
    });
})