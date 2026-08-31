globalThis.toolId = 11;

const canvas = document.getElementById("screensaver");
const ctx = canvas.getContext("2d");
const particulas = [];

const pOrigen = document.getElementById("pOrigen");

const pSize = document.getElementById("pSize");
const pSizeLabel = document.getElementById("pSizeLabel");

const pCantidad = document.getElementById("pCantidad");
const pCantidadLabel = document.getElementById("pCantidadLabel");

const pGx = document.getElementById("pGx");
const pGxLabel = document.getElementById("pGxLabel");
const pGy = document.getElementById("pGy");
const pGyLabel = document.getElementById("pGyLabel");

const pVida = document.getElementById("pVida");
const pVidaLabel = document.getElementById("pVidaLabel");

const pVelx = document.getElementById("pVelx");
const pVelxLabel = document.getElementById("pVelxLabel");

const pVely = document.getElementById("pVely");
const pVelyLabel = document.getElementById("pVelyLabel");

const pExtra = document.getElementById("pExtra");
const pExtraLabel = document.getElementById("pExtraLabel");

const pR = document.getElementById("pR");
const pG = document.getElementById("pG");
const pB = document.getElementById("pB");

const pRandColor = document.getElementById("pRandColor");
const pRandColorLabel = document.getElementById("pRandColorLabel");

const pRail = document.getElementById("rail");

const activarYa = document.getElementById("activarYa");

function randomNum(min, max) {
    return Math.random() * (max - min) + min;
}

/* ===========================
   FUNCIONES
=========================== */
pSize.addEventListener("input", () => {
    pSizeLabel.innerHTML = "Tamaño: <strong>" + pSize.value + "</strong>";
})

pCantidad.addEventListener("input", () => {
    pCantidadLabel.innerHTML = "Frecuencia: <strong>" + pCantidad.value + "</strong>";
})

pGx.addEventListener("input", () => {
    pGxLabel.innerHTML = "Gravedad X: <strong>" + pGx.value + "</strong>";
})

pGy.addEventListener("input", () => {
    pGyLabel.innerHTML = "Gravedad Y: <strong>" + pGy.value + "</strong>";
})

pVida.addEventListener("input", () => {
    pVidaLabel.innerHTML = "Frames de vida: <strong>" + pVida.value + "</strong>";
})

pVelx.addEventListener("input", () => {
    pVelxLabel.innerHTML = "Velocidad X: <strong>" + pVelx.value + "</strong>";
})

pVely.addEventListener("input", () => {
    pVelyLabel.innerHTML = "Velocidad Y: <strong>" + pVely.value + "</strong>";
})

pExtra.addEventListener("input", () => {
    pExtraLabel.innerHTML = "Movimiento extra: <strong>" + pExtra.value + "</strong>";
})

pR.addEventListener("input", () => {
    if (pR.value > 255){ pR.value = 255; }
    if (pR.value < 0){ pR.value = 0; }
})

pG.addEventListener("input", () => {
    if (pG.value > 255){ pG.value = 255; }
    if (pG.value < 0){ pG.value = 0; }
})

pB.addEventListener("input", () => {
    if (pB.value > 255){ pB.value = 255; }
    if (pB.value < 0){ pB.value = 0; }
})

pRandColor.addEventListener("input", () => {
    pRandColorLabel.innerHTML = "Randomización de color: <strong>" + pRandColor.value + "%</strong>"
})

function limitarRGB(valor) {
    return Math.max(0, Math.min(255, valor));
}

/* ===========================
   CREAR, ACTUALIZAR Y DIBUJAR PARTICULAS
=========================== */
function crearParticula(canvas, ctx) {
    const origen = {x: 0, y:0};
    const c = {r: pR.value, g: pG.value, b: pB.value}
    const margen = 255 * (Number(pRandColor.value) / 100);

    const escala = Math.min(
        canvas.width / 500,
        canvas.height / 300
    );
    
                switch(pOrigen.value){
        case "abajo":
            origen.x = Math.random() * canvas.width;
            origen.y = Math.random() * canvas.height + canvas.height;
            break;

        case "arriba":
            origen.x = Math.random() * canvas.width;
            origen.y = 0;
            break;

        case "derecha":
            origen.x = Math.random() * canvas.width + canvas.width;
            origen.y = Math.random() * canvas.height;
            break;

        case "izquierda":
            origen.x = 0;
            origen.y = Math.random() * canvas.height;
            break;

        case "centro":
            origen.x = Math.random() * canvas.width;
            origen.y = Math.random() * canvas.height;
            break;
        }

    return {
        x: origen.x,
        y: origen.y,
        size: pSize.value * escala,

        vx: randomNum(Number(pVelx.value) - Number(pExtra.value), Number(pVelx.value) + Number(pExtra.value)) * escala,
        vy: randomNum(Number(pVely.value) - Number(pExtra.value), Number(pVely.value) + Number(pExtra.value)) * escala,
        gx: Number(pGx.value) * escala,
        gy: Number(pGy.value) * escala,

        color: {
            r: limitarRGB(c.r + randomNum(-margen, margen)),
            g: limitarRGB(c.g + randomNum(-margen, margen)),
            b: limitarRGB(c.b + randomNum(-margen, margen)),
            a: 1
        },
        vida: pVida.value,

        rail: pRail.value
    };
}

function actualizar(canvas, ctx) {
    for (let i = particulas.length - 1; i >= 0; i--) {
        const p = particulas[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx += p.gx;
        p.vy += p.gy;
        p.size -= (p.size / p.vida) * 0.5;

        p.vida--;
        p.color.a -= (1 / p.vida);

        if (p.vida <= 0) {
            particulas.splice(i, 1);
        }
    }
}

function draw(canvas, ctx) {
    if (Math.random() < Number(pCantidad.value) / 10) {
        particulas.push(crearParticula(canvas, ctx));
    }

    for (const p of particulas) {
        ctx.fillStyle = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${p.color.a})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
    }
}


function iniciarScreensaver(canvasDestino) {
    const ctxDestino = canvasDestino.getContext("2d");

    function animarFullscreen() {
        if (pRail.checked){
            ctxDestino.fillStyle = "rgba(0, 0, 0, 0.1)";
        } else {
            ctxDestino.fillStyle = "black";
        }
        ctxDestino.fillRect(0, 0, canvasDestino.width, canvasDestino.height);

        actualizar(canvasDestino, ctxDestino);
        draw(canvasDestino, ctxDestino);

        requestAnimationFrame(animarFullscreen);
    }

    animarFullscreen();
}


function animar() {
    if (pRail.checked){
        ctx.fillStyle = "rgba(0, 0, 0, 0.1)";
    } else {
        ctx.fillStyle = "black";
    }
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    actualizar(canvas, ctx);
    draw(canvas, ctx);

    requestAnimationFrame(animar);
}

animar();


/* ===========================
    PREVIEW
=========================== */
function crearPreview() {
    const overlay = document.createElement("div");
    overlay.id = "screensaverPreview";

    const canvasFullscreen = document.createElement("canvas");
    canvasFullscreen.id = "screensaverFullscreen";

    canvasFullscreen.width = window.innerWidth;
    canvasFullscreen.height = window.innerHeight;

    overlay.appendChild(canvasFullscreen);
    document.body.appendChild(overlay);
    iniciarScreensaver(canvasFullscreen);
    return overlay;
}


/* ===========================
    BOTÓN VISTA PREVIA
=========================== */
activarYa.addEventListener("click", () => {
    document.body.style.overflow = "hidden";
    document.documentElement.requestFullscreen();
    crearPreview();
});