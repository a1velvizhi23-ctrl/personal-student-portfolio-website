// ===============================
// MOBILE NAVIGATION
// ===============================


const navToggleBtn = document.getElementById("navToggleBtn");

const navLinks = document.getElementById("navLinks");


if(navToggleBtn){

navToggleBtn.addEventListener("click",()=>{

navLinks.classList.toggle("open");

});

}



document.querySelectorAll(".nav-links a").forEach(link=>{

link.addEventListener("click",()=>{

navLinks.classList.remove("open");

});

});





// ===============================
// DARK / LIGHT MODE
// ===============================


const themeToggle = document.getElementById("themeToggle");

const body = document.body;


themeToggle.addEventListener("click",()=>{


let theme = body.getAttribute("data-theme");



if(theme==="dark"){


body.setAttribute("data-theme","light");


themeToggle.innerHTML="☀ light";


}

else{


body.setAttribute("data-theme","dark");


themeToggle.innerHTML="☾ dark";


}



});







// ===============================
// TYPING EFFECT
// ===============================



const typingText=document.getElementById("typing");


let text="Cyber Security Student | Web Developer";


let index=0;



function typeEffect(){


if(index < text.length){


typingText.innerHTML += text.charAt(index);


index++;


setTimeout(typeEffect,80);



}



}



if(typingText){

typeEffect();

}









// ===============================
// COUNTER ANIMATION
// ===============================



const counters=document.querySelectorAll(".counter");



counters.forEach(counter=>{


counter.innerHTML="0";



function updateCounter(){


let target=Number(counter.dataset.target);


let current=Number(counter.innerHTML);



let increment=target/80;



if(current < target){



counter.innerHTML=Math.ceil(current+increment);



setTimeout(updateCounter,30);


}

else{


counter.innerHTML=target;


}


}


updateCounter();


});








// ===============================
// SKILL BAR ANIMATION
// ===============================



const skillBars=document.querySelectorAll(".skill-fill");



const skillObserver=new IntersectionObserver((entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){



let bar=entry.target;



bar.style.width=
bar.getAttribute("data-target")+"%";



skillObserver.unobserve(bar);



}


});


},{threshold:0.5});




skillBars.forEach(bar=>{


skillObserver.observe(bar);


});









// ===============================
// SCROLL REVEAL ANIMATION
// ===============================



const revealElements=document.querySelectorAll(".reveal");



const revealObserver=new IntersectionObserver((entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


entry.target.style.opacity="1";


entry.target.style.transform=
"translateY(0)";



}


});


});



revealElements.forEach(el=>{


el.style.opacity="0";


el.style.transform="translateY(50px)";


el.style.transition="0.8s";


revealObserver.observe(el);


});








// ===============================
// SMOOTH SCROLL BUTTON
// ===============================



document.querySelectorAll('a[href^="#"]').forEach(anchor=>{


anchor.addEventListener("click",function(e){



let target=document.querySelector(
this.getAttribute("href")
);



if(target){


e.preventDefault();


target.scrollIntoView({

behavior:"smooth"

});


}



});


});









// ===============================
// ACTIVE NAV LINK ON SCROLL
// ===============================



const sections=document.querySelectorAll("section");

const navItems=document.querySelectorAll(".nav-links a");



window.addEventListener("scroll",()=>{


let current="";



sections.forEach(section=>{


let sectionTop=section.offsetTop-150;



if(scrollY >= sectionTop){


current=section.getAttribute("id");


}



});




navItems.forEach(link=>{


link.style.color="";


if(link.getAttribute("href")
=== "#"+current){


link.style.color="#E3B341";


}


});



});








// ===============================
// CONTACT FORM VALIDATION
// ===============================



const form=document.getElementById("contactForm");



if(form){



form.addEventListener("submit",(e)=>{


e.preventDefault();



let name=
document.getElementById("nameInput").value.trim();



let email=
document.getElementById("emailInput").value.trim();



let message=
document.getElementById("messageInput").value.trim();





if(name===""){


alert("Please enter your name");


return;


}




if(email==="" || !email.includes("@")){


alert("Enter valid email");


return;


}




if(message===""){


alert("Enter your message");


return;


}





alert(
"✓ Message sent successfully!"
);



form.reset();



});



}









// ===============================
// PROJECT CARD 3D HOVER EFFECT
// ===============================



const cards=document.querySelectorAll(".project-card");



cards.forEach(card=>{



card.addEventListener("mousemove",(e)=>{



let x=e.offsetX;

let y=e.offsetY;



let centerX=card.offsetWidth/2;

let centerY=card.offsetHeight/2;



let rotateX=
(y-centerY)/20;



let rotateY=
(centerX-x)/20;



card.style.transform=
`rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-8px)`;



});






card.addEventListener("mouseleave",()=>{


card.style.transform="";



});



});








// ===============================
// PAGE LOAD ANIMATION
// ===============================



window.addEventListener("load",()=>{


document.body.style.opacity="1";


});
