const sections = document.querySelectorAll('.section, .work-section, .skills-section, .about-section, .contact-section');
const navlinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
let current = '';

sections.forEach(section =>  {
const sectionTop = section.offsetTop;
const sectionHeight  = section.clientHeight;

if (window.pageYOffset >= (sectionTop - sectionHeight / 3)) {
    current = section.getAttribute('id');
}
});
  navlinks.forEach(link => {
    link.classList.remove('active');
    
    if (link.getAttribute('href') === `#${current}`){
        link.classList.add('active');
    }


 });


});
