const webPhotos = [
    "img/web/222125_0.jpg",
    "img/web/222126_0.jpg",
    "img/web/222127_0.jpg",
    "img/web/222619.jpg"
];

let photoIndex = 0;

// 修正 1：不要加點，直接寫 id 名稱
// 修正 2：抓圖片標籤本身 (display-photo)
const displayImg = document.getElementById('display-photo');
const nextBtn = document.getElementById('btn-next');
const prevBtn = document.getElementById('btn-prev');

function switchPhoto(newIndex) {
    if(!displayImg) {
        console.log("找不到圖片標籤，請檢查 HTML 是否有 id='display-photo'");
        return; 
    }
    displayImg.src = webPhotos[newIndex];
}

// 修正 3：對準正確的按鈕 ID
if(nextBtn && prevBtn) {
    nextBtn.onclick = () => {
        photoIndex = (photoIndex + 1) % webPhotos.length;
        switchPhoto(photoIndex);
    };

    prevBtn.onclick = () => {
        photoIndex = (photoIndex - 1 + webPhotos.length) % webPhotos.length;
        switchPhoto(photoIndex);
    };
};
// --- Figma 稿的照片陣列 ---
const figmaPhotos = [
    "figma/file cover - 1.png",
    "figma/file cover - 2.jpg",
    "figma/file cover - 3.jpg",
    "figma/file cover - 4.jpg",
    "figma/file cover - 5.jpg",
];

let figmaIndex = 0;

// 抓取 Figma 區塊的元素
const figmaImg = document.getElementById('display-photo-figma');
const figmaNext = document.getElementById('btn-next-figma');
const figmaPrev = document.getElementById('btn-prev-figma');

function switchFigmaPhoto(newIndex) {
    if (figmaImg) {
        figmaImg.src = figmaPhotos[newIndex];
    }
}

// 綁定 Figma 區塊的按鈕
if (figmaNext && figmaPrev) {
    figmaNext.onclick = () => {
        figmaIndex = (figmaIndex + 1) % figmaPhotos.length;
        switchFigmaPhoto(figmaIndex);
    };

    figmaPrev.onclick = () => {
        figmaIndex = (figmaIndex - 1 + figmaPhotos.length) % figmaPhotos.length;
        switchFigmaPhoto(figmaIndex);
    };
};
const t1 =gsap.timeline();
t1.fromTo(".web h1",{x:-300,
    opacity: 0  ,
     duration: 1 
},{x:0,
     opacity: 1  ,
     duration: 1 
});
