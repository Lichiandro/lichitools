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

document.body.classList.add(tema);
selectorTema.value = tema;

selectorTema.addEventListener("change", () => {
    document.body.classList.remove("tema-claro", "tema-oscuro", "tema-contraste");
    document.body.classList.add(selectorTema.value);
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


const rvTag = document.querySelectorAll("rv");

if (rvTag){
    rvTag.forEach(rv => {
        rv.addEventListener("click", () => {
            rv.textContent = rv.dataset.rv;
            rv.classList.add("revealed");
        })
    });
}