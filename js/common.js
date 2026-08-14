1




 $(document).ready(function(){

const highlight = new Swiper('.highlight-list', {

  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },


   autoplay: {
   delay: 5000,
   disableOnInteraction: false, //슬라이드 겹쳐짐 방지
 },

  loop:true,
  

  slidesPerView: 3,
  spaceBetween: 25,

});




const goods = new Swiper('.goods-list', {

  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },


   autoplay: {
   delay: 5000,
   disableOnInteraction: false, //슬라이드 겹쳐짐 방지
 },

  loop:true,
  

  slidesPerView: 6,
  spaceBetween: 0,

});







 });