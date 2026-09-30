/* ===========================
   HEADER, FOOTER, HELP
=========================== */
async function cargar(id, archivo) {
    const respuesta = await fetch(archivo);
    const html = await respuesta.text();

    document.getElementById(id).innerHTML = html;
}

await Promise.all([
    cargar("header", "/lichitools/layout/components/header.html"),
    cargar("footer", "/lichitools/layout/components/footer.html"),
    cargar("help", "/lichitools/layout/components/help.html")
]);

const nav = document.getElementById("navbar");
const menu = document.getElementById("desplegar-menu");

menu.addEventListener("click", () => {
    nav.classList.toggle("abierto");
})

/* ===========================
   TOOLS RELACIONADAS
=========================== */
import { tools } from "/lichitools/layout/data/tools.js";

const tool = tools.find(t => t.id === globalThis.toolId);
if (tool){
    document.getElementById("toolNombre").innerHTML = tool.nombre;
    document.getElementById("toolNumero").innerHTML = "#" + tool.id;
    document.getElementById("toolVersion").innerHTML = tool.version;
    document.getElementById("toolCreacion").innerHTML = tool.fechaCreacion;
    document.getElementById("toolActualizacion").innerHTML = tool.ultimaActualizacion;
    const autores = document.getElementById("toolAutores");

    autores.innerHTML = tool.autores.join(", ");

    const relaciones = document.getElementById("listaRelacionadas");
    tool.relacionadas.forEach(t => {
        const tul = tools.find(tu => tu.id === t);
        relaciones.innerHTML += `<li><a href="${tul.ruta}">${tul.icono} ${tul.nombre}</a></li>`;
    });

    document.getElementById("helpTitle").innerHTML = tool.icono + " " + tool.nombre;
    document.getElementById("helpInfo").innerHTML = tool.info;
    document.getElementById("helpButton").style.display = "inline";
} else {
    document.getElementById("toolInfo").style.display = "none";
    document.getElementById("toolRelacionadas").style.display = "none";
  
}


/* ===========================
   LOADER
=========================== */
const loader = document.getElementById("loader");

loader.classList.add("oculto");

setTimeout(() => {
    loader.remove();
}, 500);


/* ===========================
   HELP
=========================== */
const helpButton = document.getElementById("helpButton");
const helpPopup = document.getElementById("helpPopup");
const helpClose = document.getElementById("helpClose");

helpButton.addEventListener("click", () => {
    helpPopup.classList.add("visible");
});

helpClose.addEventListener("click", () => {
    helpPopup.classList.remove("visible");
});


/* ===========================
   SETUP
=========================== */
window.scrollTo(0, 0);
document.body.style.visibility = "visible";


/* ===========================
   PREFERENCIAS
=========================== */
function getPreference(key, defaultValue){
    return localStorage.getItem(key) ?? defaultValue;
}

function setPreference(key, value){
    localStorage.setItem(key, value);
}

/* ===========================
   TEMA
=========================== */
const selectorTema = document.getElementById("tema");
const tema = getPreference("tema", "tema-claro");

document.documentElement.dataset.theme = tema;
selectorTema.value = tema;

selectorTema.addEventListener("change", () => {
    document.documentElement.dataset.theme = selectorTema.value;
    setPreference("tema", selectorTema.value);
});


/* ===========================
   FUNCIONES COMUNES
=========================== */
async function copiarTexto(texto){
    try{
        await navigator.clipboard.writeText(texto);
        mostrarPopup("Texto copiado");
    }catch(error){
        console.error(error);
        mostrarPopup("No se pudo copiar");
    }
}

function mostrarPopup(texto){
    const popup = document.createElement("div");
    popup.className = "popup";
    popup.textContent = texto;
    document.body.appendChild(popup);

    requestAnimationFrame(() => {
        popup.classList.add("mostrar");
    });

    setTimeout(()=>{
        popup.classList.remove("mostrar");
        setTimeout(()=>popup.remove(),300);
    },1800);
}


/* ===========================
   ICONOS
=========================== */
document.querySelectorAll("[data-icon]").forEach(icon => {
    const file = icon.dataset.icon;

    icon.style.maskImage = `url("/lichitools/layout/assets/${file}.svg")`;
    icon.style.webkitMaskImage = `url("/lichitools/layout/assets/${file}.svg")`;
});


/* ===========================
   SECRETOS
=========================== */
const rvTag = document.querySelectorAll("rv");
if (rvTag){
    rvTag.forEach(rv => {
        rv.addEventListener("click", () => {
            rv.innerHTML = rv.dataset.rv;
            rv.classList.add("revealed");
        })
    });
}

function randomNum(min, max) {
    return Math.random() * (max - min) + min;
}

import { bot } from "/lichitools/layout/data/lichibot.js";
import { botPocoComun } from "/lichitools/layout/data/lichibot.js";
import { botRaro } from "/lichitools/layout/data/lichibot.js";
import { botMuyRaro } from "/lichitools/layout/data/lichibot.js";
import { botRarisimo } from "/lichitools/layout/data/lichibot.js";
import { botEspectacular } from "/lichitools/layout/data/lichibot.js";

let frases = [];
let copia = [];
while (frases.length < 50){
    const rareza = randomNum(0, 100);
    if (rareza > 30){
        copia = [...bot].sort(() => Math.random() - 0.5).slice(0,1);

    } else if (rareza > 15){
        copia = [...botPocoComun].sort(() => Math.random() - 0.5).slice(0,1);

    } else if (rareza > 5.5){
        copia = [...botRaro].sort(() => Math.random() - 0.5).slice(0,1);

    } else if (rareza > 2.5){
        copia = [...botMuyRaro].sort(() => Math.random() - 0.5).slice(0,1);

    } else if (rareza > 0.5){
        copia = [...botRarisimo].sort(() => Math.random() - 0.5).slice(0,1);

    } else{
        copia = [...botEspectacular].sort(() => Math.random() - 0.5).slice(0,1);
    }

    if (!frases.includes(copia[0])){
        frases.push(...copia);
    }
}

function aparecerLichiBot(){
lichiContainer.innerHTML = lichiContainer.dataset.bot;
    lichiContainer.dataset.bot = "";
    lichiContainer.classList.add("revealed");
    lichiContainer.removeEventListener("click", aparecerLichiBot);

    const lichiBot = document.getElementById("lichiFrases");
    if (lichiBot){
        lichiBot.addEventListener("click", () => {
            if (frases.length === 0) {
                lichiBot.classList = "";
                lichiBot.innerHTML = "Me quedé sin frases.";
                return;
            }

            lichiBot.innerHTML = frases[0].texto;
            lichiBot.classList = frases[0].efecto;
            frases.shift();
        });
    }
}

const lichiContainer = document.querySelector("#lichiContainer");
if (lichiContainer){
    lichiContainer.addEventListener("click", aparecerLichiBot);
}