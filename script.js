/* navside node */
const menu = document.querySelector('.menu');
const navSide = document.querySelector('.nav-side');
const overLaynav = document.querySelector('.nav-side-overlay');

/* nav dropdown node*/
const navDropdown = document.querySelector('.nav-side-dropdown');
const navDropdownContent = document.querySelector('.nav-side-dropdown-content');

/*search bar node*/
const searchIcon = document.querySelector('.search-icon');
const searchInput = document.querySelector('.search-input');

/* navbar-node */
const nav = document.querySelector('nav');




/* slide */
const slide = document.querySelectorAll('.slide')
const imgprev = document.querySelector('.img-prev');
const imgnext = document.querySelector('.img-next')


/* event nav */
menu.addEventListener('click', openNavside);
overLaynav.addEventListener('click', closeNavside);
document.addEventListener('scroll',closeNavside);
window.addEventListener('resize', ()=> {
    if(window.innerWidth > 1024){
        closeNavside()
    }
});
window.addEventListener('scroll', navSticky);
navDropdown.addEventListener('click', openDropdown);

/* event search */
searchIcon.addEventListener('click', openSearch);


function openNavside (){
    navSide.classList.add('nav-active');
    overLaynav.classList.add('overlay-active');
}

function closeNavside (){
    overLaynav.classList.remove('overlay-active');  
    navSide.classList.remove('nav-active');
}

function openSearch (){
    searchInput.classList.toggle('search-active');
    searchIcon.classList.toggle('fa-magnifying-glass');
    searchIcon.classList.toggle('fa-x');
}

function openDropdown (){
    navDropdownContent.classList.toggle('dropdown-active');
}

function navSticky (){
    if(window.scrollY>116){
        nav.classList.add('sticky');
    }else{
        nav.classList.remove('sticky');
    }
}
let indeximg = 0
imgslide(indeximg);

imgnext.addEventListener('click',nextslide);
imgprev.addEventListener('click',prevslide);

function nextslide(){
    if(indeximg < slide.length-1){
        imgslide(indeximg+1);
    }
}
function prevslide(){
    if(indeximg > 0){
        imgslide(indeximg-1);
    }
}

function imgslide (newIndex){
    slide.forEach(slideItem => {
        slideItem.classList.remove('slide-active');
    });

    // indeximg = (newIndex + slide.length) % slide.length; วนซ้ำ
    indeximg = newIndex;
    slide[indeximg].classList.add('slide-active');
}