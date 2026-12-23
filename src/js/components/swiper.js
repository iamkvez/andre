import Swiper from 'swiper';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
Swiper.use([Navigation, Pagination, Autoplay]);
const mySlider = document.querySelector('.tariffs__swiper');
if (mySlider) {
    new Swiper(mySlider, {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: true,
    navigation: {
        prevEl: '.tariffs__arrow--left',
        nextEl: '.tariffs__arrow--right',
    },
    pagination: {
        el: '.tariffs__pagination',
        clickable: true,
        bulletClass: 'tariffs__pagination-dot',
        bulletActiveClass: 'tariffs__pagination-dot--active',
    },
    breakpoints: {
        577: { slidesPerView: 1, spaceBetween: 5 },
        769: { slidesPerView: 2, spaceBetween: 10 },
        1025: { slidesPerView: 3, spaceBetween: 20 }
    }
});
}
