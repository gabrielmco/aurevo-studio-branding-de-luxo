// Lenis smooth scroll
gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({
    duration: 1.1,
    lerp: 0.08,
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.2,
});

lenis.on("scroll", ScrollTrigger.update);

gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

window.addEventListener("load", () => {
    lenis.resize();
    ScrollTrigger.refresh();
});

// ── Custom Cursors ────────────────────────────────────────────────────────────
const cursor1 = document.querySelector("#cursor1");
const cursor2 = document.querySelector("#cursor2");
const page1   = document.querySelector("#page1");
const page5   = document.querySelector("#page5");

// quickTo: smooth magnetic tracking with weighted feel
const cursor1X = gsap.quickTo("#cursor1", "x", { duration: 0.55, ease: "power3.out" });
const cursor1Y = gsap.quickTo("#cursor1", "y", { duration: 0.55, ease: "power3.out" });
const cursor2X = gsap.quickTo("#cursor2", "x", { duration: 0.55, ease: "power3.out" });
const cursor2Y = gsap.quickTo("#cursor2", "y", { duration: 0.55, ease: "power3.out" });

// Anchor both cursors to top-left so GSAP x/y = exact viewport coords
gsap.set("#cursor1, #cursor2", { xPercent: -50, yPercent: -50, scale: 0, opacity: 0 });

// Page 1 cursor
page1.addEventListener("mousemove", (e) => {
    cursor1X(e.clientX);
    cursor1Y(e.clientY);
});

page1.addEventListener("mouseenter", () => {
    cursor1.textContent = "Ver marca";
    cursor1.style.backgroundColor = "#ff5f38";
    gsap.to("#cursor1", { scale: 1, opacity: 1, rotate: "0deg", duration: 0.45, ease: "back.out(1.4)" });
});

page1.addEventListener("mouseleave", () => {
    gsap.to("#cursor1", { scale: 0, opacity: 0, rotate: "15deg", duration: 0.5, ease: "power3.inOut" });
});

// Page 5 cursor
page5.addEventListener("mousemove", (e) => {
    cursor2X(e.clientX);
    cursor2Y(e.clientY);
});

page5.addEventListener("mouseenter", () => {
    cursor2.textContent = "Garanta!";
    cursor2.style.backgroundColor = "#0e0e0e";
    gsap.to("#cursor2", { scale: 1, opacity: 1, rotate: "0deg", duration: 0.45, ease: "back.out(1.4)" });
});

page5.addEventListener("mouseleave", () => {
    gsap.to("#cursor2", { scale: 0, opacity: 0, rotate: "15deg", duration: 0.5, ease: "power3.inOut" });
});



// Loader and Image Preloading Animation
function loaderAnimation() {
    const images = Array.from(document.querySelectorAll("img"));
    const criticalAssets = [
        "./assets/aurevo/aurevo-hero.webp",
        "./assets/aurevo/aurevo-case-fragrance.webp",
        "./assets/aurevo/aurevo-case-fragrance-hover.webp",
        "./assets/aurevo/aurevo-case-fashion.webp",
        "./assets/aurevo/aurevo-case-fashion-hover.webp",
        "./assets/aurevo/aurevo-case-hospitality.webp",
        "./assets/aurevo/aurevo-case-hospitality-hover.webp",
        "./assets/aurevo/aurevo-slide-01.webp",
        "./assets/aurevo/aurevo-slide-02.webp",
        "./assets/aurevo/aurevo-slide-03.webp",
        "./assets/aurevo/aurevo-slide-04.webp",
        "./assets/aurevo/aurevo-slide-05.webp"
    ];

    // Combine all unique image paths
    const assetSources = Array.from(new Set([
        ...images.map(img => img.getAttribute("src")).filter(Boolean),
        ...criticalAssets
    ]));

    let loadedCount = 0;
    const totalAssets = assetSources.length;
    let imagesLoaded = false;
    let entranceComplete = false;

    // Create GSAP timeline for loader entrance
    const tl1 = gsap.timeline({
        onComplete: () => {
            entranceComplete = true;
            checkReadyToExit();
        }
    });

    // Entrance Animation
    tl1.from("#loader h3", {
        x: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out"
    });

    tl1.from(".loader-progress", {
        opacity: 0,
        y: 10,
        duration: 0.8,
        ease: "power2.out"
    }, "-=0.5");

    // Preloading logic
    function assetLoaded() {
        loadedCount++;
        const targetPercentage = Math.round((loadedCount / totalAssets) * 100);
        
        // Butter smooth progress count using GSAP
        gsap.to(".loader-percentage", {
            innerText: targetPercentage,
            duration: 0.4,
            snap: { innerText: 1 },
            onUpdate: function() {
                const val = Math.round(this.targets()[0].innerText);
                this.targets()[0].innerText = val < 10 ? '0' + val : val;
            },
            onComplete: () => {
                if (loadedCount === totalAssets) {
                    imagesLoaded = true;
                    checkReadyToExit();
                }
            }
        });
    }

    if (totalAssets === 0) {
        imagesLoaded = true;
        gsap.to(".loader-percentage", {
            innerText: 100,
            duration: 0.5,
            onUpdate: function() {
                const val = Math.round(this.targets()[0].innerText);
                this.targets()[0].innerText = val;
            },
            onComplete: () => {
                checkReadyToExit();
            }
        });
    } else {
        assetSources.forEach(src => {
            const img = new Image();
            img.onload = assetLoaded;
            img.onerror = assetLoaded; // Prevent locking screen on broken paths
            img.src = src;
        });
    }

    function checkReadyToExit() {
        if (imagesLoaded && entranceComplete) {
            exitLoader();
        }
    }

    function exitLoader() {
        const exitTl = gsap.timeline();

        exitTl.to("#loader h3", {
            x: -40,
            opacity: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: "power3.in"
        });

        exitTl.to(".loader-progress", {
            opacity: 0,
            y: -10,
            duration: 0.6,
            ease: "power2.in"
        }, "-=0.6");

        exitTl.to("#loader", {
            y: "-100%",
            opacity: 0,
            duration: 1.2,
            ease: "power4.inOut",
            pointerEvents: "none",
            onComplete: () => {
                gsap.set("#loader", { display: "none" });
            }
        }, "-=0.3");

        exitTl.from("#page1-content h1 span", {
            y: 100,
            opacity: 0,
            stagger: 0.1,
            duration: 1.2,
            ease: "power4.out"
        }, "-=0.6");
    }
}
loaderAnimation();


// Text Animation in page2
function page2Animation(){
    const tl = gsap.timeline({scrollTrigger: {
        trigger: "#page2",
        start: "top 78%",
        toggleActions: "play none none reverse",
        invalidateOnRefresh: true,
    }});

    tl.fromTo("#p2-title-part1 h2, #p2-title-part2 h1",{
        y: 80,
        opacity: 0,
    },{
        y: 0,
        opacity: 1,
        stagger: 0.2,
        ease: Power3.out,
        duration: 0.85,
    })
    tl.fromTo("#page2 .line", {
            scaleX: 0,
    }, {
            scaleX: 1,
            duration: 0.65,
            ease: Power4.InOut
    }, "-=0.45");
    tl.fromTo("#about-us .span-wrapper span",{
        y: "4vw",
    },{
        y: 0,
        duration: 0.85,
        ease: Power3.out,
        stagger: 0.04,
    }, "-=0.35")
}
page2Animation();

function page3Animation(){
    const tl2 = gsap.timeline({
        scrollTrigger: {
            trigger: "#page3",
            start: "top 75%",
            end: "bottom 20%",
            invalidateOnRefresh: true,
        }
    })

    tl2.fromTo("#page3-text h3",{
        x: 30,
        opacity: 0,
    },{
        x: 0,
        opacity: 1,
        duration: 1,
    })
    tl2.fromTo("#page3-text h1",{
        y: "7vw",
    },{
        y: 0,
        duration: 1,
    })
    tl2.fromTo("#box-top h2",{
        x: -50,
        opacity: 0,
    },{
        x: 0,
        duration: 1,
        opacity: 1,
        delay: 0.5,
    })
    tl2.fromTo(".box",{
        x: -50,
        opacity: 0,
    },{
        x: 0,
        duration: 1.5,
        opacity: 1,
        delay: 0.6,
        stagger: 0.1,
    })
}
page3Animation();

function page4Animation(){
    const tl3 = gsap.timeline({
        scrollTrigger: {
            trigger: "#page4",
            start: "top 78%",
            toggleActions: "play none none reverse",
            invalidateOnRefresh: true,
        }
    });
    tl3.fromTo("#p4-title-part1 h2",{
        y: 50,
        opacity: 0,
    },{
        y: 0,
        opacity: 1,
        ease: Power2.InOut,
        duration: 0.55,
    });
    tl3.fromTo("#page4 .line", {
            scaleX: 0,
    }, {
            scaleX: 1,
            duration: 0.55,
            ease: Power4.InOut
    }, "-=0.3");
    tl3.fromTo("#motive .span-wrapper span",{
        y: "9vw",
    },{
        y: 0,
        duration: 0.75,
        ease: Power3.out,
        stagger: 0.04,
    }, "-=0.35");
}
page4Animation();

function page6Animation(){
    const tl3 = gsap.timeline({
        scrollTrigger: {
            trigger: "#page6",
            start: "top 78%",
            toggleActions: "play none none reverse",
            invalidateOnRefresh: true,
        }
    });
    tl3.fromTo("#p6-title-part1 h2",{
        y: 50,
        opacity: 0,
    },{
        y: 0,
        opacity: 1,
        ease: Power2.InOut,
        duration: 0.65,
    });
    tl3.fromTo("#page6 .line", {
            scaleX: 0,
    }, {
            scaleX: 1,
            duration: 0.55,
            ease: Power4.InOut
    }, "-=0.35");
    tl3.fromTo("#extra-features .span-wrapper span",{
        y: "9vw",
    },{
        y: 0,
        duration: 0.75,
        ease: Power3.out,
        stagger: 0.04,
    }, "-=0.35");
}
page6Animation();

function page7Animation(){
    const tl4 = gsap.timeline({
        scrollTrigger: {
            trigger: "#page7",
            start: "top 80%",
            end: "bottom 40%",
            invalidateOnRefresh: true,
        }
    });
    tl4.fromTo("#p7-heading",{
        x: -80,
        opacity: 0,
    },{
        x: 0,
        opacity: 1,
        ease: Power2.InOut,
        duration: 1,
    });
    tl4.fromTo("#p7-subheading",{
        x: 80,
        opacity: 0,
    },{
        x: 0,
        opacity: 1,
        ease: Power2.InOut,
        duration: 1,
    });
    tl4.fromTo(".swiper",{
        x: 80,
        opacity: 0,
    },{
        x: 0,
        opacity: 1,
        ease: Power2.InOut,
        duration: 1,
    });
}
page7Animation();

function page8Animation(){
    const tl5 = gsap.timeline({
        scrollTrigger: {
            trigger: "#page8",
            start: "top 82%",
            toggleActions: "play none none reverse",
            invalidateOnRefresh: true,
        }
    });

    tl5.fromTo("#page8-text h3",{
        x: 30,
        opacity: 0,
    },{
        x: 0,
        opacity: 1,
        duration: 0.35,
    });

    tl5.fromTo("#page8-text h1",{
        y: "5vw",
    },{
        y: 0,
        duration: 0.6,
        ease: Power3.out,
    }, "-=0.15");
}   
page8Animation()

function footerAnimation(){
    const tl6 = gsap.timeline({
        scrollTrigger: {
            trigger: "footer",
            start: "top 82%",
            toggleActions: "play none none reverse",
            invalidateOnRefresh: true,
        }
    });

    tl6.fromTo("#f1-part1-left,#f1-part1-right",{
        y: 60,
        opacity: 0.4,
    },{
        y: 0,
        duration: 0.85,
        ease: Power3.InOut,
        opacity: 1,
    });

    tl6.fromTo("#f2-info-left",{
        x: -70,
        opacity: 0,
    },{
        x: 0,
        duration: 0.75,
        opacity: 1,
        stagger: 0.1,
        ease: Power3.InOut,
    }, "-=0.3")
    tl6.fromTo("#f2-info-right",{
        x: 70,
        opacity: 0,
    },{
        x: 0,
        duration: 0.75,
        opacity: 1,
        stagger: 0.1,
        ease: Power3.InOut,
    }, "-=0.55")
    tl6.fromTo("#f2-info-bottom h1 span",{
        y: 100,
        opacity: 0,
    },{
        y: 0,
        opacity: 1,
        stagger: 0.1,
        duration: 1,
        ease: Power4.InOut
    }, "-=0.2")
}
footerAnimation();


// Underline Animation for page3 text, page5 overlay text, page8 text
let p3TextH1 = document.querySelectorAll("#page3-text h1");
let p8TextH1 = document.querySelectorAll("#page8-text h1");
let p5OverlayTextH1 = document.querySelector("#p5-overlay-text h1");

p3TextH1.forEach((b)=>{
    b.addEventListener('mouseenter',()=>{
        gsap.to("#block1,#block2",{
            x: 800,
            duration: 0.3,
        })
    })
    b.addEventListener('mouseleave',()=>{
        gsap.to("#block1,#block2",{
            x: 0,
            duration: 0.3,
        })
    })
})

p8TextH1.forEach((b)=>{
    b.addEventListener('mouseenter',()=>{
        gsap.to("#block3",{
            x: 800,
            duration: 0.3,
        })
    })
    b.addEventListener('mouseleave',()=>{
        gsap.to("#block3",{
            x: 0,
            duration: 0.3,
        })
    })
})

p5OverlayTextH1.addEventListener("mouseenter",()=>{
    gsap.to("#block4",{
        x: 1200,
        duration: 0.5,
    })
})

p5OverlayTextH1.addEventListener("mouseleave",()=>{
    gsap.to("#block4",{
        x: 0,
        duration: 0.5,
    })
})

// Page3 Box image switch
let boxes = document.querySelectorAll(".box");
let logoImg = document.querySelectorAll(".logo-img");
let contentImg = document.querySelectorAll(".content-img");
let hoverImg = document.querySelectorAll(".hover-img");

boxes.forEach((box, index)=>{
    box.addEventListener('mouseenter',()=>{
        logoImg[index].style.opacity = 0;
        contentImg[index].style.opacity = 0;
        hoverImg[index].style.opacity = 1;
    })

    box.addEventListener('mouseleave',()=>{
        logoImg[index].style.opacity = 1;
        contentImg[index].style.opacity = 1;
        hoverImg[index].style.opacity = 0;
    })
})

// Swiper JS
var swiper = new Swiper(".mySwiper", {
    slidesPerView: 3,
    centeredSlides: true,
    spaceBetween: 20,
    loop: true,
  });

// Page5 open and remove overlay
let closeButton = document.querySelector("#p5-overlay button");
let p5Overlay = document.querySelector("#p5-overlay"); 

page5.addEventListener("click", () => {
    // Reset the x property to 0 before starting the animation
    gsap.set("#p5-overlay", { x: 0, opacity: 1 });

    gsap.from("#p5-overlay", {
        x: "-100%",
        opacity: 0,
        duration: 2,
        ease: Power3.InOut,
        onStart: () => {
            p5Overlay.style.display = "inline-block";
        },
    });
});

closeButton.addEventListener("click", () => {
    gsap.to("#p5-overlay", {
        x: "-100%",
        opacity: 0,
        duration: 1.5,
        ease: Power3.InOut,
        onComplete: () => {
            p5Overlay.style.display = "none";
        },
    });
});

