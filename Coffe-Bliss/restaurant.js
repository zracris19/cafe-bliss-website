const cards =
document.querySelectorAll(".card");

cards.forEach(card=>{

    card.addEventListener(
    "mouseenter",

    ()=>{

        card.style.boxShadow=
        "0 0 30px orange";

    });

    card.addEventListener(
    "mouseleave",

    ()=>{

        card.style.boxShadow=
        "0 5px 20px rgba(0,0,0,0.1)";

    });

});

// ==========================
// BACK TO TOP
// ==========================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function(){

    if(window.scrollY > 300){

        backToTop.style.display = "block";

    }else{

        backToTop.style.display = "none";

    }

});

backToTop.addEventListener("click", function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});