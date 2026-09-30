import { updates } from "/lichitools/layout/data/updates.js";

function randomNum(min, max) {
    return Math.round(Math.random() * (max - min) + min);
}

const contenedor = document.getElementById("updatesContainer");

updates.reverse().forEach(update => {
    const card = document.createElement("div");
    card.className = "embed";

    let listaFunciones = "";
    if(update.funciones){
        listaFunciones += "<h3>Nuevas funciones:</h3> <ul>";
        update.funciones.forEach(u => {
            listaFunciones += `<li>${u}</li>`;
        });
        listaFunciones += "</ul>";
    }

    let listaHerramientas = "";
    if(update.herramientas){
        listaHerramientas += "<h3>Nuevas herramientas añadidas:</h3> <ul>";
        update.herramientas.forEach(u => {
            listaHerramientas += `<li>${u}</li>`;
        });
        listaHerramientas += "</ul>";
    }

    let listaMejoras = "";
    if(update.mejoras){
        listaMejoras += "<h3>Nuevas funciones:</h3> <ul>";
        update.mejoras.forEach(u => {
            listaMejoras += `<li>${u}</li>`;
        });
        listaMejoras += "</ul>";
    }

    let listaCorrecciones = "";
    if(update.correcciones){
        listaCorrecciones += "<h3>Arreglos y correcciones:</h3> <ul>";
        update.correcciones.forEach(u => {
            listaCorrecciones += `<li>${u}</li>`;
        });
        listaCorrecciones += "</ul>";
    }

    let listaEstilo = "";
    if(update.estilo){
        listaEstilo += "<h3>Cambios de estilo:</h3> <ul>";
        update.estilo.forEach(u => {
            listaEstilo += `<li>${u}</li>`;
        });
        listaEstilo += "</ul>";
    }

    let createGif = randomNum(0,5);
    if (!createGif){
        createGif = "";
    }

    card.innerHTML = `
    <div>
        <div class="top">
            <p>Versión: <strong class="tip" data-tooltip="número de versión">${update.version}</strong></p>
            <p><strong class="tip" data-tooltip="fecha de publicación">${update.fecha}</strong></p>
        </div>
            
        <h2 class="updateName">${update.nombre}</h2>

        ${listaFunciones}

        ${listaHerramientas}

        ${listaMejoras}

        ${listaCorrecciones}

        ${listaEstilo}

        <p><strong class="tip" data-tooltip="firma del desarrollador principal">Lichiandro</strong></p>
    </div>

    <div class='gif-content'>
        <img class='lichi-gif' src='/lichitools/layout/assets/cat${createGif}.gif' alt='gato bailando'>
    </div>
    `;

    contenedor.appendChild(card);
});

document.querySelectorAll(".lichi-gif").forEach(e => {
    e.addEventListener("click", () => {
        let numGif = randomNum(0,5);
        if (!numGif){
            numGif = "";
        }

        e.src = `/lichitools/layout/assets/cat${numGif}.gif`
    })
})