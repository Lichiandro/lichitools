import { tools } from "/lichitools/layout/data/tools.js";

const contenedor = document.getElementById("toolsContainer");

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

    card.dataset.estado = tool.estado;

    contenedor.appendChild(card);
});

function filtrar(){
    const cards = document.querySelectorAll(".toolCard");

    cards.forEach(card => {
        const tags = card.dataset.estado;

        if(tags == "En proceso"){
            card.style.display = "";
        }else{
            card.style.display = "none";
        }
    });
}

filtrar();