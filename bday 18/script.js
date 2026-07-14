// ===== Countdown =====
let number = 3;

const counter = document.getElementById("count");
const intro = document.getElementById("intro");
const main = document.getElementById("main");

const timer = setInterval(() => {

    number--;

    if(number > 0){
        counter.textContent = number;
    }else{

        clearInterval(timer);

        counter.textContent = "🎉";

        setTimeout(()=>{

            intro.style.opacity = "0";

            setTimeout(()=>{
                intro.style.display = "none";
                main.style.display = "block";
            },800);

        },700);

    }

},1000);

// ===== Surprise Button =====
const btn = document.getElementById("surpriseBtn");
const surprise = document.getElementById("surprise");

btn.onclick = () => {

    if(surprise.style.display==="block"){
        surprise.style.display="none";
        btn.innerHTML="🎁 Open Your Surprise";
    }else{
        surprise.style.display="block";
        btn.innerHTML="❤️ Happy Birthday!";
    }

}

// ===== Slider =====
const slides=document.querySelectorAll(".slide");
let current=0;

function showSlide(index){

    slides.forEach(s=>s.classList.remove("active"));

    if(index>=slides.length) current=0;
    if(index<0) current=slides.length-1;

    slides[current].classList.add("active");

}

document.querySelector(".next").onclick=()=>{

    current++;
    showSlide(current);

}

document.querySelector(".prev").onclick=()=>{

    current--;
    showSlide(current);

}

// setInterval(()=>{
//     current++;
//     showSlide(current);
// },3500);

// ===== Hearts =====
const hearts=document.getElementById("hearts");

setInterval(()=>{

    const heart=document.createElement("span");

    heart.innerHTML="❤️";

    heart.style.left=Math.random()*100+"vw";

    heart.style.animationDuration=(5+Math.random()*5)+"s";

    heart.style.fontSize=(15+Math.random()*20)+"px";

    hearts.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },10000);

},400);

// ===== Balloons =====
const balloons=document.getElementById("balloons");

const emojis=["🎈","🎈","🎈","🎈","🎉"];

setInterval(()=>{

    const b=document.createElement("span");

    b.innerHTML=emojis[Math.floor(Math.random()*emojis.length)];

    b.style.left=Math.random()*100+"vw";

    b.style.animationDuration=(7+Math.random()*5)+"s";

    balloons.appendChild(b);

    setTimeout(()=>{
        b.remove();
    },12000);

},900);

// ===== Candles =====
document.querySelectorAll(".candle").forEach(candle=>{

    candle.addEventListener("click",()=>{

        candle.classList.add("off");

    });

});