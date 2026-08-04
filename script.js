// =========================
// Loader
// =========================

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    if (loader) {
        loader.style.opacity = "0";

        setTimeout(() => {
            loader.style.display = "none";
        }, 800);
    }
});

// =========================
// AOS
// =========================

AOS.init({
    duration: 1000,
    once: false,
    offset: 80
});

// =========================
// Typing Animation
// =========================

new Typed("#typing", {
    strings: [
        "Data Analyst",
        "Python Developer",
        "Web Developer",
        "UI / UX Designer",
        "Machine Learning Enthusiast"
    ],
    typeSpeed: 70,
    backSpeed: 45,
    backDelay: 1200,
    loop: true
});

// =========================
// Scroll Progress Bar
// =========================

window.addEventListener("scroll", () => {

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =
        (scrollTop / scrollHeight) * 100;

    document.getElementById("progress-bar").style.width =
        progress + "%";
});

// =========================
// Navbar Shadow
// =========================

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if (window.scrollY > 60) {
        header.style.background =
            "rgba(5,8,22,.95)";
    } else {
        header.style.background =
            "rgba(255,255,255,.08)";
    }

});

// =========================
// Mobile Menu
// =========================

const menuBtn = document.querySelector(".menu-btn");

const nav = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    nav.classList.toggle("show");

});

// =========================
// Active Menu
// =========================

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// =========================
// Smooth Scroll
// =========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        document.querySelector(
            this.getAttribute("href")
        ).scrollIntoView({

            behavior:"smooth"

        });

    });

});

// =========================
// Floating Hero Image
// =========================

const image = document.querySelector(".image-box");

if(image){

setInterval(()=>{

image.animate([
{
transform:"translateY(0px)"
},
{
transform:"translateY(-15px)"
},
{
transform:"translateY(0px)"
}
],{

duration:2500,
iterations:1

});

},2500);

}

// =========================
// Particles
// =========================

particlesJS("particles-js",{

particles:{

number:{
value:80
},

color:{
value:"#00f7ff"
},

shape:{
type:"circle"
},

opacity:{
value:0.5
},

size:{
value:3
},

line_linked:{
enable:true,
distance:150,
color:"#00f7ff",
opacity:0.4,
width:1
},

move:{
enable:true,
speed:2
}

},

interactivity:{

events:{

onhover:{
enable:true,
mode:"repulse"
},

onclick:{
enable:true,
mode:"push"
}

},

modes:{

repulse:{
distance:120
},

push:{
particles_nb:4
}

}

},

retina_detect:true

});

// =========================
// Console Welcome
// =========================

console.log("%cWelcome to Mohan Raj Portfolio 🚀",
"color:#00f7ff;font-size:18px;font-weight:bold;");
