jQuery(document).on('ready', function(){
jQuery(".post-slider").slick({
dots: true,
infinite: true,
slidesToShow: 1,
autoplay: true,
autoplaySpeed: 2000,
responsive: [
{
breakpoint: 1199,
settings: {
slidesToShow: 3,
slidesToScroll: 1
}},
{
breakpoint: 992,
settings: {
slidesToShow: 2,
slidesToScroll: 1
}},
{
breakpoint: 480,
settings: {
slidesToShow: 1,
slidesToScroll: 1
}}
]
});
});