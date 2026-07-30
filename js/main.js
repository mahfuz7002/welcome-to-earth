
// ===============================
// Welcome To Earth Main Script
// ===============================



// Loading Screen

window.addEventListener("load",()=>{


    const loader=document.querySelector(".loader");


    if(loader){

        setTimeout(()=>{

            loader.style.opacity="0";

            setTimeout(()=>{

                loader.style.display="none";

            },500);


        },1500);


    }


});







// Navbar Scroll Effect


window.addEventListener("scroll",()=>{


    const navbar=document.querySelector(".navbar");


    if(navbar){


        if(window.scrollY > 50){


            navbar.style.background="rgba(0,0,0,0.75)";


        }

        else{


            navbar.style.background="rgba(0,0,0,0.35)";


        }


    }


});







// Smooth Button Interaction


const buttons=document.querySelectorAll("button,.explore-btn");


buttons.forEach(button=>{


    button.addEventListener("click",()=>{


        button.style.transform="scale(.95)";


        setTimeout(()=>{


            button.style.transform="scale(1)";


        },150);


    });


});






// Gallery Fullscreen Viewer


const galleryImages=document.querySelectorAll(".gallery-card img");

const viewer=document.querySelector(".image-viewer");

const viewerImage=document.querySelector(".image-viewer img");

const closeViewer=document.querySelector(".close-viewer");



galleryImages.forEach(image=>{


    image.addEventListener("click",()=>{


        if(viewer){


            viewer.style.display="flex";

            viewerImage.src=image.src;


        }


    });


});




if(closeViewer){


closeViewer.addEventListener("click",()=>{


    viewer.style.display="none";


});


}






// Click outside image close


if(viewer){


viewer.addEventListener("click",(e)=>{


    if(e.target===viewer){


        viewer.style.display="none";


    }


});


}