gsap.registerPlugin(ScrollTrigger);

const tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".about-container", // 使用這一頁的容器作為觸發點
    start: "top 0%",           
    end: "bottom bottom",             // 到達 20% 時動畫結束
    scrub: 1,                   // 動畫隨捲軸進度播放
   toggleActions: "play pause play restart",
  }
});

// 2. 在時間軸中加入動畫（這裡不需要再重複寫 scrollTrigger）
tl.fromTo(".ba-1",
  { 
    x: -100,          // 初始：左側偏移
    opacity: 0        // 初始：透明
  }, 
  { 
    x: 0,             // 回歸原點
    opacity: 1, 
    duration: 1 
  }
)
.fromTo(".software-icons",
  { 
    x: -100,          // 初始：左側偏移
    opacity: 0        // 初始：透明
  }, 
  { 
    x: 0,             // 回歸原點
    opacity: 1, 
    duration: 1 
  }
,"<");
tl.fromTo(".bs-1",
  { 
    x: 300,          
    opacity: 0  ,
    duration: 1      // 初始：透明
  }, 
  { 
    x: 0,             // 回歸原點
    opacity: 1, 
    duration: 1 
  }
);
const t2 = gsap.timeline({
 scrollTrigger: {
  trigger: ".e-container", // 使用這一頁的容器作為觸發點
    start: "top 0%",           
   end: "bottom bottom",             // 到達 20% 時動畫結束
    scrub: 1,                   // 動畫隨捲軸進度播放
   toggleActions: "play pause play restart",
 }
});
t2.fromTo(".ba-2",
  { 
    x: -300,          // 初始：左側偏移
    opacity: 0  ,
    duration: 1      // 初始：透明
  }, 
  { 
    x: 0,             // 回歸原點
    opacity: 1, 
    duration: 1 
  }
);
t2.fromTo(".bs-3",
  { 
    x: 300,          
    opacity: 0  ,
    duration: 1      // 初始：透明
  }, 
  { 
    x: 0,             // 回歸原點
    opacity: 1, 
    duration: 1 
  }
);
