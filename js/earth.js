
// ===============================
// Interactive Earth Movement
// ===============================



const earth=document.querySelector(".earth");



if(earth){



document.addEventListener("mousemove",(event)=>{


    let x=(window.innerWidth/2-event.clientX)/40;

    let y=(window.innerHeight/2-event.clientY)/40;



    earth.style.transform=
    `rotateY(${x}deg) rotateX(${y}deg)`;


});






// Reset when mouse leaves


document.addEventListener("mouseleave",()=>{


    earth.style.transform=
    "rotateY(0deg) rotateX(0deg)";


});



}