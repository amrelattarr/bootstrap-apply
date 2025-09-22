
const navbar = document.querySelector('.navbar');
const homeSection = document.querySelector('#home');

const observer = new IntersectionObserver(
([entry]) => {
    if (entry.isIntersecting) {
    navbar.classList.add('transparent');
    } else {
    navbar.classList.remove('transparent');
    }
},
{
    threshold: 0.5
}
);

observer.observe(homeSection);
