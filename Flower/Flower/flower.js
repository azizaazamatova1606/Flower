let menu = document.querySelector('#menu-bar');
let navbar = document.querySelector('.navbar');
let header = document.querySelector('header');

menu.onclick = () => {
    menu.classList.toggle('fa-times');
    navbar.classList.toggle('nav-toggle');
};

window.addEventListener('scroll', () => {
    menu.classList.remove('fa-times');
    navbar.classList.remove('nav-toggle');

    if(window.scrollY > 10){
        header.classList.add('active');
    }else{
        header.classList.remove('active');
    }
});
