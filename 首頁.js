gsap.registerPlugin(ScrollTrigger);
const t1 =gsap.timeline();
t1.to(".square" , {x:"-70vw", duration:0.5,ease:"none"});

t1.fromTo(".title" , {opacity:0,
   x:0},{
   opacity:1,
   x:"10vw",
 ease: "power2.out",
 
 duration:2,
});
t1.to(".title",{opacity:0,
 duration:2  });
t1.to(".square",{rotation:360,
    borderRadius: "50%",
    duration:1,
    ease: "power2.inOut",
},"<" );
t1.to(".square",{  borderRadius: "0%",
     duration:1
});
t1.to(".nnav",{opacity:1,
    visibility: "visible",
    ease: "power2.out",
    duration:1,
   
});
t1.to(".square",{x:"-30vw", duration:1,
});
t1.to(".nnav a" ,{color:"#000000",
    duration:1,
    ease:"none"
},"-=0.3");
t1.to(".square", {
    width: "60vw", 
    duration: 0.5,
    x: "+=10vw",
    duration:1,
}); 
t1.to(".nnav",{scale:0.5,y:"-45vh",
    x:0,
    ease: "power3.inOut",
    stagger: 0,
    duration:1,
})
.to(".nnav a", { // 讓字體變回白色
    color: "#FFFFFF",
    duration: 1
}, "<")
.to(".square",{scale:0.5,y:"-45vh",
  x:"0vw",
    ease: "power3.inOut",
    stagger: 0,
    duration:1,
    width: "10vw",
},"<");
t1.to(".square",{left: "5vw",
    top: "5vh",
    y:"0",x: "0",
     duration:1,
     ease: "power2.out"
});
t1.fromTo(".by-1",{opacity:0,
     x:"-100vw",
   duration:1, }
,{opacity:1,x:"-31vw",
    duration:1,
})
.fromTo(".by-2",{opacity:0,
     x:"100vw",
   duration:1, }
,{opacity:1,x:"30vw",
    duration:1,
},"<");
t1.fromTo([".bigfont,.ba-1 p"],{opacity:0,
     x: "-20vw",
     },{opacity:1,
       x: "0", 
       ease: "power2.out",
       duration:1,
     })
.fromTo(".secondfont h6",{opacity:0,
 x: "20vw",   
},{opacity:1,
       x: "0", 
       ease: "power2.out",
       duration:1,
     });

t1.fromTo(".micro-container", 
  { 
    x: "-100vw",      
    opacity: 0 
  }, 
  { opacity: 1, 
    x: "0",            
    duration: 2,    
     ease: "power2.out"   
  }
);
t1.fromTo(".sliding-container", 
  { 
    x: "-100vw",      
    opacity: 0 
  }, 
  { 
    x: "0",            
    opacity: 1, 
    duration: 2,       // duration 在 scrub 模式下控制的是捲動的敏感度
    ease: "power2.out"
  }
);


const items = document.querySelectorAll('.title-about');

items.forEach(item => {
    item.addEventListener('mouseenter', () => {
        // 針對滑鼠指到的那一個文字，抓取它內部的 square 或直接改變背景
        // 這裡我們用 GSAP 模擬「跳出來」的動態
        gsap.to(item, {
            duration: 0.3,
            onStart: () => {
                // 你可以在這裡加入你原本想做的矩形變化
                // 比如讓 item 變圓角或旋轉
            }
        });
    });
});
const t2 =gsap.timeline({scrollTrigger:{
    trigger:".all-container",
    start:"top top",
    //end: "bottom bottom",
    end: "+=1800",
    scrub: 1,
    pin: ".letter-container",
}});
 t2.fromTo(".bs-2",{x: "200vw",opacity:0, },{x: "0",
   opacity:1,
    duration:1,
});
t2.to(".bs-2",{opacity: 1, duration: 0.5,
    
});
t2.to(".bs-2",{opacity: 0, duration: 1,scale: 0.5})
.to(".bs-3",{opacity: 1, scale: 1, duration: 1 }, "<")
.to(".bs-3", { opacity: 0, scale: 0.5, duration: 0.5 })
.to(".bs-4",{opacity: 1, scale: 1, duration: 2},"<");





