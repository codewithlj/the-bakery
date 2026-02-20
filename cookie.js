const menu = document.querySelector('.menu');
const curtainMenu = document.querySelector('.curtain-menu');

menu.addEventListener('click', () => {
    menu.classList.toggle('open');
    curtainMenu.classList.toggle('show');
});