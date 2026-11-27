function WritingLetter() {
    function activeLetter(element) {
        if (!element) return;
        const arrayText = element.innerHTML.split('');
        element.innerHTML = '';
        arrayText.forEach((letra, i) => {
            setTimeout(() => {
                element.innerHTML += letra;
            }, 75 * i);
        });
    }

    const titulo = document.querySelector('.typing');
    activeLetter(titulo);
}

WritingLetter();

function menuMobile() {
    const activeMenu = document.querySelector('.fa-bars');
    const navMenu = document.querySelector('header .navigation-first');

    if (!activeMenu || !navMenu) return;

    activeMenu.addEventListener('click', () => {
        activeMenu.classList.toggle('fa-bars');
        activeMenu.classList.toggle('fa-x');
        navMenu.classList.toggle('activated');
    });

    // Fecha o menu mobile ao clicar em algum link
    navMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('activated');
            if (activeMenu.classList.contains('fa-x')) {
                activeMenu.classList.remove('fa-x');
                activeMenu.classList.add('fa-bars');
            }
        });
    });
}

menuMobile();

function aboutMe() {
    const divExperience = document.querySelectorAll('.experience_content div');
    const liExperience = document.querySelectorAll('.experience_content ul li');
    const divEducation = document.querySelectorAll('.education_content div');
    const liEducation = document.querySelectorAll('.education_content ul li');

    if (!divExperience.length || !divEducation.length) return;

    divExperience[0].classList.add('active');
    liExperience[0]?.classList.add('active');
    divEducation[0].classList.add('active');
    liEducation[0]?.classList.add('active');

    function slideShow(index) {
        divExperience.forEach((div) => div.classList.remove('active'));
        liExperience.forEach((botao) => botao.classList.remove('active'));
        divExperience[index]?.classList.add('active');
        liExperience[index]?.classList.add('active');
    }

    function slideShow2(index) {
        divEducation.forEach((div) => div.classList.remove('active'));
        liEducation.forEach((botao) => botao.classList.remove('active'));
        divEducation[index]?.classList.add('active');
        liEducation[index]?.classList.add('active');
    }

    liExperience.forEach((event, index) => {
        event.addEventListener('click', () => {
            slideShow(index);
        });
    });

    liEducation.forEach((event, index) => {
        event.addEventListener('click', () => {
            slideShow2(index);
        });
    });
}

aboutMe();

const listaAll = document.querySelectorAll('.projects_storage ul li');
const generalButton = document.querySelectorAll('.projects_models ul li');

function removeClick(index) {
    if (!generalButton[index]) return;
    generalButton.forEach((item) => {
        item.classList.remove('active');
    });
    generalButton[index].classList.add('active');
}

generalButton.forEach((item, index) => {
    item.addEventListener('click', () => {
        removeClick(index);
    });
});

function showList(list, button = 'all') {
    list.forEach((item) => {
        item.classList.remove('active');

        if (button === 'all' || item.dataset.category === button) {
            item.classList.add('active');
        }
    });
}

generalButton.forEach((item) => {
    item.addEventListener('click', (e) => {
        const currentButton = e.currentTarget;
        if (currentButton.classList.contains('all')) {
            showList(listaAll, 'all');
        } else if (currentButton.classList.contains('backend')) {
            showList(listaAll, 'backend');
        } else if (currentButton.classList.contains('frontend')) {
            showList(listaAll, 'frontend');
        } else if (currentButton.classList.contains('fullstack')) {
            showList(listaAll, 'fullstack');
        }
    });
});

if (listaAll.length && generalButton.length) {
    showList(listaAll, 'all');
    removeClick(0);
}

/* Navbar com Glassmorphism + ScrollSpy + Scroll Reveal */
function initNavigationAndReveal() {
    const header = document.querySelector('header');
    const navLinks = document.querySelectorAll('.navigation-first li a[href^="#"]');

    // 1. Efeito Glassmorphism ao rolar
    const handleHeaderScroll = () => {
        if (!header) return;
        if (window.scrollY > 30) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleHeaderScroll, { passive: true });
    handleHeaderScroll();

    // 2. ScrollSpy: destaca o link da seção visível
    const sections = Array.from(navLinks)
        .map((link) => {
            const id = link.getAttribute('href').slice(1);
            return id ? document.getElementById(id) : null;
        })
        .filter(Boolean);

    if (sections.length > 0 && 'IntersectionObserver' in window) {
        const spyObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const activeId = entry.target.getAttribute('id');
                        navLinks.forEach((link) => {
                            const isMatch = link.getAttribute('href') === `#${activeId}`;
                            link.classList.toggle('active', isMatch);
                        });
                    }
                });
            },
            {
                rootMargin: '-25% 0px -55% 0px',
                threshold: 0
            }
        );

        sections.forEach((section) => spyObserver.observe(section));
    }

    // 3. Scroll Reveal com IntersectionObserver
    const revealTargets = document.querySelectorAll(
        '.about_title, .about_content, .my_services li, .cursos, .footer_social'
    );

    revealTargets.forEach((el) => el.classList.add('reveal'));

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('reveal-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: '0px 0px -40px 0px'
            }
        );

        revealTargets.forEach((el) => revealObserver.observe(el));
    } else {
        revealTargets.forEach((el) => el.classList.add('reveal-visible'));
    }
}

document.addEventListener('DOMContentLoaded', initNavigationAndReveal);