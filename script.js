
/* -----------------------------------------
   PIXEL MAPS
--------------------------------------------*/

/* Pequeño corazón */
const smallHeart = [
 [0,7,7,0,7,7,0],
 [7,7,7,7,7,7,7],
 [7,7,7,7,7,7,7],
 [7,7,7,7,7,7,7],
 [0,7,7,7,7,7,0],
 [0,0,7,7,7,0,0],
 [0,0,0,7,0,0,0]
];

/* Corazón grande */
const bigHeart = [
 [0,0,7,7,0,0,7,7,0,0],
 [0,7,7,7,7,7,7,7,7,0],
 [7,7,7,7,7,7,7,7,7,7],
 [7,7,7,7,7,7,7,7,7,7],
 [7,7,7,7,7,7,7,7,7,7],
 [0,7,7,7,7,7,7,7,7,0],
 [0,0,7,7,7,7,7,7,0,0],
 [0,0,0,7,7,7,7,0,0,0]
];
/* Girasol simple pixel art */
const sunflower = [
 [0,2,2,0],
 [2,1,1,2],
 [2,1,1,2],
 [0,2,2,0]
];

/* Colores */
const colors = {
 1: "#5c3b00",  // café centro
 2: "#ffe066",   // amarillo pétalos
 7: "#ff0000", // rojo brillante
};

/* Dibujar matriz en canvas */
function drawPixelMap(map, scale, canvas) {
    const ctx = canvas.getContext("2d");
    const rows = map.length;
    const cols = map[0].length;

    canvas.width = cols * scale;
    canvas.height = rows * scale;

    ctx.imageSmoothingEnabled = false;

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const v = map[r][c];
            if (v === 0) continue;
            ctx.fillStyle = colors[v];
            ctx.fillRect(c * scale, r * scale, scale, scale);
        }
    }
}

/* -----------------------------------------
   ANIMACIONES
--------------------------------------------*/

const fxLayer = document.getElementById("fxLayer");
const startBtn = document.getElementById("startBtn");
const msg = document.getElementById("msg");
const bigCanvas = document.getElementById("bigHeart");

/* Girasoles cayendo */
function dropSunflowers(count = 20) {
    for (let i = 0; i < count; i++) {
        const c = document.createElement("canvas");
        c.className = "pixel";
        const scale = 12;

        drawPixelMap(sunflower, scale, c);

        c.style.left = Math.random() * window.innerWidth + "px";
        c.style.top = "-50px";

        fxLayer.appendChild(c);

        const fallTime = 3000 + Math.random() * 2000;

        const startX = parseFloat(c.style.left);
        const endX = startX + (Math.random() * 200 - 100);

        c.animate([
            { transform: `translate(0,0) rotate(0deg)` },
            { transform: `translate(${endX - startX}px, 100vh) rotate(360deg)` }
        ], {
            duration: fallTime,
            easing: "linear"
        });

        setTimeout(() => c.remove(), fallTime);
    }
}

/* Corazones pequeños */
function spawnSmallHearts(count = 10) {
    for (let i = 0; i < count; i++) {
        const c = document.createElement("canvas");
        c.className = "pixel";
        const scale = 10;

        drawPixelMap(smallHeart, scale, c);

        const x = window.innerWidth / 2 + (Math.random() * 200 - 100);
        const y = window.innerHeight / 2;

        c.style.left = x + "px";
        c.style.top = y + "px";

        fxLayer.appendChild(c);

        const dx = Math.random() * 200 - 100;
        const dy = -150 - Math.random() * 100;

        const t = 1200 + Math.random() * 800;

        c.animate([
            { transform: `translate(0,0)`, opacity: 1 },
            { transform: `translate(${dx}px, ${dy}px)`, opacity: 0 }
        ], {
            duration: t,
            easing: "ease-out"
        });

        setTimeout(() => c.remove(), t);
    }
}

/* Corazón grande */
function showBigHeart() {
    drawPixelMap(bigHeart, 25, bigCanvas);
    bigCanvas.classList.add("show");
}

/* -----------------------------------------
   SECUENCIA PRINCIPAL
--------------------------------------------*/

startBtn.onclick = () => {
    startBtn.classList.add("hide");

    dropSunflowers(25);

    setTimeout(() => spawnSmallHearts(12), 600);
    setTimeout(() => dropSunflowers(15), 1200);

    setTimeout(() => showBigHeart(), 1700);

    setTimeout(() => { msg.classList.add("show"); }, 2500);
};