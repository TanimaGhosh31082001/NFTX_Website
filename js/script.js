// nav connection
const navbartoggler = document.querySelector(".navbar-toggler");
const navlinks =document.getElementById("nav-links");

let nav=false;

function myfunction(){
    if(nav==false){
        navlinks.style.display="block";
        nav=true;
    }
    else{
        navlinks.style.display="none";
        nav=false; 
    }
    console.log(nav);
}
navbartoggler.addEventListener("click",myfunction);





// Cartoon Cards Swiper
const cartoonSwiper = new Swiper(".cartoon-swiper", {
  loop: true,
  slidesPerView: 2,
  spaceBetween: 20,
  navigation: {
    nextEl: ".cartoon-swiper .swiper-button-next",
    prevEl: ".cartoon-swiper .swiper-button-prev",
  },
  pagination: {
    el: ".cartoon-swiper .swiper-pagination",
    clickable: true,
  },
   breakpoints: {
    320: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 2 },
  },
});

// Link the two swipers
topSwiper.controller.control = cartoonSwiper;
cartoonSwiper.controller.control = topSwiper;



