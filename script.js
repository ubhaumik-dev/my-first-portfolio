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
const homeBtn = document.querySelector('#homeBtn');
const aboutBtn = document.querySelector('#aboutBtn');
const skillsBtn = document.querySelector('#skillsBtn');
const contactBtn = document.querySelector('#contactBtn');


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
   
    const name = document.getElementById('name');
    const nameValue = name.value;
    const phoneNo = document.getElementById('phoneNo');
    const phoneValue = phoneNo.value;
    const email = document.getElementById('email');
    const emailValue = email.value;
    const message = document.getElementById('message');
    const messageValue = message.value;
    
    if(nameValue=='')
    {
        alert('pls fill up your name');
    }
    else if(phoneValue=='')
    {
        alert('pls provide a phone number');
    }
    else if(emailValue=='')
    {
        alert('pls fill up your email');
    }
    else if(messageValue =='')
    {
        alert('pls send a message')
    }
    else
    {
        alert("Data has been submitted");
        form.reset();
    }
    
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
    //home.scrollIntoView();
   // homeBtn.classList.add('active')
    //const aside = document.querySelector('.aside');
    const yOffset = -45
    const y = home.getBoundingClientRect().top + window.scrollY + yOffset;
    window.scrollTo({top:y, behavior:'smooth'});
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
    const yOffset = -80;
    //about.scrollIntoView();
    //const aside = document.querySelector('.aside');
    const y = about.getBoundingClientRect().top + window.scrollY + yOffset;
    window.scrollTo({top: y, behavior:'smooth'});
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
    //skills.scrollIntoView();
    //const aside = document.querySelector('.aside');
    const yOffset = -80;
    const y = skills.getBoundingClientRect().top + window.scrollY + yOffset;
    window.scrollTo({top:y, behavior:'smooth'});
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
    //contact.scrollIntoView();
    //const aside = document.querySelector('.aside');
    const yOffset= -60;
    const y = contact.getBoundingClientRect().top + window.scrollY + yOffset;
    window.scrollTo({top:y, behavior:'smooth'});
    if(!aside.classList.contains('hidden')){
    aside.classList.add('hidden')
    }
    if(menu.classList.contains('fa-xmark')){
    menu.classList.remove('fa-xmark')
    menu.classList.add('fa-bars')
    }
}