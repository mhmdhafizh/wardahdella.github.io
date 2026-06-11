const skills = document.querySelectorAll('.skill');

skills.forEach(skill => {

    skill.addEventListener('mouseenter', () => {
        skill.style.transform = "scale(1.05)";
    });

    skill.addEventListener('mouseleave', () => {
        skill.style.transform = "scale(1)";
    });

});

window.addEventListener('scroll', () => {

    const navbar = document.querySelector('nav');

    if(window.scrollY > 50){
        navbar.style.background = "rgba(108,99,255,.95)";
        navbar.style.backdropFilter = "blur(10px)";
    }else{
        navbar.style.background = "transparent";
    }

});