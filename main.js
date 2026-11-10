function WritingLetter() {
    function activeLetter(element) {
        const arrayText = element.innerHTML.split('');
        element.innerHTML = '';
        arrayText.forEach((letra, i)=>{
            setTimeout(()=>{
                element.innerHTML += letra;
            }, 75 * i);
        });
    }

    const titulo = document.querySelector('.typing');
    activeLetter(titulo);
}

WritingLetter()

function menuMobile() {
    const activeMenu = document.querySelector('.fa-bars');
    const navMenu = document.querySelector('header .navigation-first')

    activeMenu.addEventListener('click', ()=>{
        activeMenu.classList.toggle('fa-bars')
        activeMenu.classList.toggle('fa-x')
        navMenu.classList.toggle('activated')
    })
}

function aboutMe() {
    const divExperience = document.querySelectorAll('.experience_content div');
    const liExperience = document.querySelectorAll('.experience_content ul li');
    const divEducation = document.querySelectorAll('.education_content div');
    const liEducation = document.querySelectorAll('.education_content ul li');

    divExperience[0].classList.add('active');
    liExperience[0].classList.add('active');
    divEducation[0].classList.add('active');
    liEducation[0].classList.add('active');

    function slideShow(index) {
        divExperience.forEach((div)=>{
            div.classList.remove('active');
        });
        liExperience.forEach((botao)=>{
            botao.classList.remove('active');
        });
        divExperience[index].classList.add('active');
        liExperience[index].classList.add('active');
    }

    function slideShow2(index) {
        divEducation.forEach((div)=>{
            div.classList.remove('active');
        });
        liEducation.forEach((botao)=>{
            botao.classList.remove('active');
        });
        divEducation[index].classList.add('active');
        liEducation[index].classList.add('active');
    }

    liExperience.forEach((event,index)=>{
        event.addEventListener('click', ()=>{
            slideShow(index)
        });
    });

    liEducation.forEach((event,index)=>{
        event.addEventListener('click', ()=>{
            slideShow2(index)
        });
    });
}

aboutMe();

const listaAll = document.querySelectorAll('.projects_storage ul li');
const generalButton = document.querySelectorAll('.projects_models ul li');
const buttonAll = document.querySelectorAll('.projects_models .all');

function removeClick(index){
    generalButton.forEach((item)=>{
        item.classList.remove('active');
    })
    generalButton[index].classList.add('active');
}

generalButton.forEach((item, index)=>{
    item.addEventListener('click', ()=>{
        removeClick(index);
    })
})

function showList(list, buttom = "all") {
    listaAll.forEach((item)=>{
        item.classList.remove('active');
    })
    if(buttom == 'backend'){
        list[0].classList.add('active');
        list[1].classList.add('active');
        list[2].classList.add('active');
    }

    if(buttom == 'frontend'){
        list[0].classList.add('active');
        list[1].classList.add('active');
        list[2].classList.add('active');
    }

    if(buttom == 'fullstack'){
        list[0].classList.add('active');
        list[1].classList.add('active');
    }

    if(buttom == 'all'){
        list[0].classList.add('active');
        list[1].classList.add('active');
        list[2].classList.add('active');
        list[3].classList.add('active');
        list[4].classList.add('active');
        list[5].classList.add('active');
        list[6].classList.add('active');
        list[7].classList.add('active');
    }
}


generalButton.forEach((item)=>{
    item.addEventListener('click', (e)=>{
        let currentButton = e.target;
        if(currentButton.classList.contains('all')){
            showList(listaAll);
        }
        if(currentButton.classList.contains('backend')){
            showList(listaAll, "backend");
        }
        if(currentButton.classList.contains('frontend')){
            showList(listaAll, "frontend");
        }
        if(currentButton.classList.contains('fullstack')){
            showList(listaAll, "fullstack");
        }
        if(currentButton.classList.contains('all')){
            showList(listaAll, "all");
        }
    })
})
