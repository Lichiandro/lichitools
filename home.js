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

    card.dataset.tags = tool.tags.join(",");

    contenedor.appendChild(card);
});

function filtrarTag(tag){
    const cards = document.querySelectorAll(".toolCard");

    cards.forEach(card => {
        const tags = card.dataset.tags.split(",");

        if(tags.includes(tag)){
            card.style.display = "";
        }else{
            card.style.display = "none";
        }
    });
}

filtrarTag("destacada");


/*
const track = document.getElementById("track");
track.innerHTML += track.innerHTML + track.innerHTML;

const botonRandom = document.getElementById("randomTool");


botonRandom.addEventListener("click", () => {
    const random = Math.floor(Math.random() * tools.length);
    location.href = tools[random].ruta;
});
*/

function randomNum(min, max) {
    return Math.round(Math.random() * (max - min) + min);
}

document.querySelectorAll(".lichi-gif").forEach(e => {
    e.addEventListener("click", () => {
        let numGif = randomNum(0,5);
        if (!numGif){
            numGif = "";
        }

        e.src = `/lichitools/layout/assets/cat${numGif}.gif`
    })
})