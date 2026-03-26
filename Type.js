gsap.registerPlugin(ScrollTrigger);
const t1 =gsap.timeline();
t1.fromTo(".web h1",{x:-300,
    opacity: 0  ,
     duration: 1 
},{x:0,
     opacity: 1  ,
     duration: 1 
});
t1.fromTo(".web img",{x:-300,
    opacity: 0  ,
     duration: 1 
},{x:0,
     opacity: 1  ,
     duration: 1 
});
// --- 下一頁：左圖右內文動畫 ---
const t2 = gsap.timeline({
  scrollTrigger: {
    trigger: ".one-container", // 假設這是你「左圖右內文」所在的容器
    start: "top 100%",       // 一探頭就觸發，反應最快
    end: "top 30%",         // 滾動到螢幕上方 30% 時動畫結束
    scrub: 1,                // 動畫隨捲軸進度播放
    toggleActions: "play reverse play reverse" // 滑過去會重置，往回滑會出現
  }
});

// 1. 圖片從左側滑入
t2.fromTo(".one-container", 
  { 
    x: 150, 
    opacity: 0 
  }, 
  { 
    x: 0, 
    opacity: 1, 
    duration: 1.5,
    ease: "power2.out"
  }
)

// 2. 內文從右側滑入 (與圖片同步或稍微延遲)
.fromTo(".three-container", 
  { 
    x: -150,         // 從右邊 150px 開始
    opacity: 0 
  }, 
  { 
    x: 0, 
    opacity: 1, 
    duration: 1.5,
    ease: "power2.out"
  }, 
  "-=1"             // 讓內文在圖片動到一半時就跟著跑出來，更有節奏感
);
const t3 = gsap.timeline({
  scrollTrigger: {
    trigger: ".two-container", // 假設這是你「左圖右內文」所在的容器
    start: "top 100%",       // 一探頭就觸發，反應最快
    end: "top 30%",         // 滾動到螢幕上方 30% 時動畫結束
    scrub: 1,                // 動畫隨捲軸進度播放
    toggleActions: "play reverse play reverse" // 滑過去會重置，往回滑會出現
  }
});

// 1. 圖片從左側滑入
t3.fromTo(".two-container", 
  { 
    x: 150, 
    opacity: 0 
  }, 
  { 
    x: 0, 
    opacity: 1, 
    duration: 1.5,
    ease: "power2.out"
  }
)

// 2. 內文從右側滑入 (與圖片同步或稍微延遲)
.fromTo(".four-container", 
  { 
    x: -150,         // 從右邊 150px 開始
    opacity: 0 
  }, 
  { 
    x: 0, 
    opacity: 1, 
    duration: 1.5,
    ease: "power2.out"
  }, 
  "-=1"             // 讓內文在圖片動到一半時就跟著跑出來，更有節奏感
);


