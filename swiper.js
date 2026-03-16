const swiper = new Swiper('.swiper', {

    direction: 'horizontal',
    loop: true,

     effect: 'cube',
  cubeEffect: {
    slideShadows: false,
  },
  
    autoplay: {

    },

    pagination: {
        el: '.swiper-pagination',
    },

    scrollbar: {
        el: '.swiper-scrollbar',
    },
});