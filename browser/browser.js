import { tools } from "/lichitools/layout/data/tools.js";

const contenedor = document.getElementById("toolsContainer");

function showTools(tools){
    contenedor.innerHTML = "";
    tools.forEach(tool => {
        const card = document.createElement("div");
        card.className = "toolCard";

        card.innerHTML = `
            <div class="toolIcon">
                ${tool.icono}
            </div>

            <div class="toolInfo">
                <h3>
                    ${tool.nombre}
                </h3>
                <p>
                    ${tool.descripcion}
                </p>
            </div>
            <a href="${tool.ruta}">
                Abrir
            </a>
        `;

        card.dataset.tags = tool.tags.join(",");
        card.dataset.estado = tool.estado;

        contenedor.appendChild(card);
    });
}


const container = document.getElementById("toolsContainer");
const botonGrilla = document.getElementById("grilla");
const botonLista = document.getElementById("lista");

botonGrilla.addEventListener("click", () => {
    container.classList.remove("lista");

    botonGrilla.classList.add("activo");
    botonLista.classList.remove("activo");
});

botonLista.addEventListener("click", () => {
    container.classList.add("lista");

    botonLista.classList.add("activo");
    botonGrilla.classList.remove("activo");
});


function filtrar(){
    const cards = document.querySelectorAll(".toolCard");

    cards.forEach(card => {
        const tags = card.dataset.estado;

        if(tags == "Terminado"){
            card.style.display = "";
        }else{
            card.style.display = "none";
        }
    });
}

const selectorTag = document.getElementById("selectorTag");
const browser = document.getElementById("browser");

selectorTag.addEventListener("change", () => {
    actualizarFiltro();
});

browser.addEventListener("input", () => {
    actualizarFiltro();
});


function actualizarFiltro(){
    const texto = browser.value.toLowerCase();
    const tag = selectorTag.value;

    const filtro = tools.filter(tool => {

        const coincideTexto =
            tool.nombre.toLowerCase().includes(texto);

        const coincideTag =
            tag === "" || tool.tags.includes(tag);

        return coincideTexto && coincideTag;
    });

    showTools(filtro);
    filtrar();
}

showTools(tools);
filtrar();