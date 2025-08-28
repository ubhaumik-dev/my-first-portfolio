const moon = document.getElementById('moon-icon');
//const sun = document.getElementById('sun-icon');
const aboutPara = document.querySelector('.aboutP');
const form = document.getElementById('form');
const menu = document.getElementById('menu-icon')
//const buttons = document.getElementsByClassName('nav-button')
const aside = document.querySelector('.aside');
const home= document.getElementById('home')
const formLabels = document.querySelectorAll('.formLabel')
const placeholders = document.querySelectorAll('.placeholder')
const aboutPage = document.querySelector('.about-page');
const hero = document.querySelector('.hero');
moon.addEventListener('click',()=>{
   
    if(moon.classList.contains('fa-moon'))
   {
    //hero.style.backgroundColor='#14214a';
    //aboutPage.style.backgroundColor ='#14214a';
    document.body.style.backgroundColor ='#14214a';
    aboutPara.classList.add('white-text')

    formLabels.forEach(formLabel=>{
        formLabel.style.color='white'
    })
    placeholders.forEach(placeholder=>{
        placeholder.style.color='white'
    })
    
    moon.classList.remove('fa-moon');
    moon.classList.add('fa-sun');
   }
   else{
    document.body.style.backgroundColor ='white';
    aboutPara.classList.remove('white-text')
    formLabels.forEach(formLabel=>{
        formLabel.style.color='black'
    })
     placeholders.forEach(placeholder=>{
        placeholder.style.color='black'
    })
    
    moon.classList.remove('fa-sun');
    moon.classList.add('fa-moon')
   }
})
function handleClick()
{
    alert("Data has been submitted");
    form.reset();
}
menu.addEventListener('click', function(){
    if(menu.classList.contains('fa-bars'))
    {
        menu.classList.remove('fa-bars');
        menu.classList.add('fa-xmark')
        aside.classList.remove('hidden');
    }
    else{
        menu.classList.remove('fa-xmark');
        menu.classList.add('fa-bars');
        aside.classList.add('hidden')
    }
})


function scrollHome()
{
    const home = document.getElementById('home');
    home.scrollIntoView();
    //const aside = document.querySelector('.aside');
    if(!aside.classList.contains('hidden')){
    aside.classList.add('hidden')
    }
    if(menu.classList.contains('fa-xmark')){
    menu.classList.remove('fa-xmark')
    menu.classList.add('fa-bars')
    }
}

function scrollAbout()
{
    const about = document.getElementById('about');
    about.scrollIntoView();
    //const aside = document.querySelector('.aside');
    if(!aside.classList.contains('hidden')){
    aside.classList.add('hidden')
    }
    if(menu.classList.contains('fa-xmark')){
    menu.classList.remove('fa-xmark')
    menu.classList.add('fa-bars')
    }
}
function scrollAbout()
{
    const about = document.getElementById('about');
    about.scrollIntoView();
    //const aside = document.querySelector('.aside');
    if(!aside.classList.contains('hidden')){
    aside.classList.add('hidden')
    }
    if(menu.classList.contains('fa-xmark')){
    menu.classList.remove('fa-xmark')
    menu.classList.add('fa-bars')
    }
}
function scrollSkills()
{
    const skills = document.getElementById('skills');
    skills.scrollIntoView();
    //const aside = document.querySelector('.aside');
    if(!aside.classList.contains('hidden')){
    aside.classList.add('hidden')
    }
    if(menu.classList.contains('fa-xmark')){
    menu.classList.remove('fa-xmark')
    menu.classList.add('fa-bars')
    }
}

function scrollContact()
{
    const contact = document.getElementById('contact');
    contact.scrollIntoView();
    //const aside = document.querySelector('.aside');
    if(!aside.classList.contains('hidden')){
    aside.classList.add('hidden')
    }
    if(menu.classList.contains('fa-xmark')){
    menu.classList.remove('fa-xmark')
    menu.classList.add('fa-bars')
    }
}