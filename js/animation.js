
// ===============================
// Scroll Animation & Counters
// ===============================



const revealElements=document.querySelectorAll(
".info-card,.universe-card,.gallery-card,.environment-card,.stat-box"
);




const revealOnScroll=()=>{


    revealElements.forEach(element=>{


        const position=
        element.getBoundingClientRect().top;


        const screenHeight=
        window.innerHeight;



        if(position < screenHeight - 100){


            element.style.opacity="1";

            element.style.transform="translateY(0)";


        }



    });


};





revealElements.forEach(element=>{


    element.style.opacity="0";

    element.style.transform="translateY(50px)";

    element.style.transition="all .8s ease";


});





window.addEventListener(
"scroll",
revealOnScroll
);


revealOnScroll();







// Statistics Counter


const counters=document.querySelectorAll("[data-number]");



counters.forEach(counter=>{


let started=false;



const startCounter=()=>{


if(started) return;


started=true;



let target=
Number(counter.dataset.number);


let count=0;



let speed=
target/80;



const update=()=>{


count+=speed;



if(count<target){


counter.innerText=
Math.floor(count);


requestAnimationFrame(update);


}

else{


counter.innerText=target+"%";


}


};



update();



};






window.addEventListener("scroll",()=>{


const top=
counter.getBoundingClientRect().top;


if(top < window.innerHeight){


startCounter();


}


});



});








// Universe Star Animation


const stars=document.querySelector(".stars");



if(stars){


document.addEventListener("mousemove",(e)=>{


let moveX=
(e.clientX/window.innerWidth)*30;


let moveY=
(e.clientY/window.innerHeight)*30;



stars.style.transform=
`translate(${moveX}px,${moveY}px)`;


});


}