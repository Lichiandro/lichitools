globalThis.toolId = 4;

let asignableID = 0;

const canvas = document.getElementById("ruleta");
const ctx = canvas.getContext("2d");

const addButton = document.getElementById("add");
const miniAddButton = document.getElementById("miniAdd");

const normalizarBtn = document.getElementById("normalizar");
const igualarBtn = document.getElementById("igualar");
const cambiarBtn = document.getElementById("cambiar");

const nombreRuleta = document.getElementById("nombreRuleta");


function randomNum(min, max) {
    return Math.random() * (max - min) + min;
}

function randomArray(array){
    return array[Math.floor(Math.random() * array.length)];
}

const colorPresets = [
    "#f00", "#0f0", "#00f",
    "#900", "#090", "#009",
    "#ff0", "#9f0", "#f90",
    "#f0f", "#90f", "#f09",
    "#0ff", "#0f9", "#09f",
    "#990", "#9f0", "#f90",
    "#909", "#409", "#904",
    "#099", "#094", "#049"
]

function actualizar(modificada) {
    const probabilidades = all.querySelectorAll(".probabilidad");
    const valorModificado = Number(modificada.value);
    const restantes = 100 - valorModificado;
    let sumaOtros = 0;

    probabilidades.forEach(probabilidad => {
        if (probabilidad !== modificada) {
            sumaOtros += Number(probabilidad.value);
        }
    });

    const factor = restantes / sumaOtros;

    probabilidades.forEach(probabilidad => {
        if (probabilidad !== modificada) {
            probabilidad.value = Number(probabilidad.value) * factor;
        }
    });
}

function newOption() {
    const id = asignableID;
    asignableID ++;

    const all = document.getElementById("all");
    const miniAll = document.getElementById("miniAll");

    const option = document.createElement("div");
    option.classList.add("option");

    const miniOption = document.createElement("div");
    miniOption.classList.add("miniOption");


    //NOMBRE
    const nameLabel = document.createElement("label");
    nameLabel.textContent = "Texto de la opción:";
    option.appendChild(nameLabel);

    const name = document.createElement("input");
    const miniName = document.createElement("input");
    name.classList.add("name");
    name.placeholder = "Texto...";
    miniName.placeholder = "Texto...";
    name.type = "text";
    miniName.type = "text";
    name.value = `Opción ${id}`;
    miniName.value = `Opción ${id}`;
    nameLabel.appendChild(name);
    miniOption.appendChild(miniName);

    name.addEventListener("blur", () => {
        if(!name.value.trim()){
            name.value = `Opción ${id}`;
        }

        miniName.value = name.value;
    })

    miniName.addEventListener("blur", () => {
        if(!miniName.value.trim()){
            miniName.value = `Opción ${id}`;
        }

        name.value = miniName.value;
    })
    

    //PESO
    const pesoLabel = document.createElement("label");
    pesoLabel.textContent = "Peso visual:";
    option.appendChild(pesoLabel);

    const peso = document.createElement("input");
    peso.classList.add("peso");
    peso.value = 1;
    peso.placeholder = "Peso visual...";
    peso.type = "number";
    pesoLabel.appendChild(peso);

    peso.addEventListener("blur", () => {
        if(peso.value < 0 || !peso.value){
            peso.value = 0.01;
        }
    })


    //PROBABILIDAD REAL
    const probabilidadLabel = document.createElement("label");
    probabilidadLabel.textContent = "Probabilidad real:";
    option.appendChild(probabilidadLabel);

    const probabilidad = document.createElement("input");
    probabilidad.classList.add("probabilidad");
    probabilidad.value = 100;
    probabilidad.placeholder = "Probabilidad...";
    probabilidad.type = "number";
    probabilidadLabel.appendChild(probabilidad);

    probabilidad.addEventListener("blur", () => {
        if(probabilidad.value < 0 || !probabilidad.value){
            probabilidad.value = 0;
        }
        comprobar();
        //actualizar(probabilidad);
    })


    //COLOR
    const colorLabel = document.createElement("label");
    colorLabel.textContent = "Color:";
    option.appendChild(colorLabel);

    const colorParte = document.createElement("input");
    colorParte.classList.add("colorParte");
    colorParte.value = randomArray(colorPresets);
    colorParte.placeholder = "Color...";
    colorParte.type = "text";
    colorLabel.appendChild(colorParte);

    colorParte.addEventListener("blur", () => {
        if(!colorParte.value.trim()){
            colorParte.value = "#fff";
        }
    })


    //ELIMINAR
    const eliminar = document.createElement("button");
    eliminar.textContent = "Eliminar";
    option.appendChild(eliminar);

    eliminar.addEventListener("click", () => {
        const l = all.querySelectorAll(".option");
        if (l.length > 2){
            option.remove();
            miniOption.remove();
        }
        comprobar();
    });

    const miniEliminar = document.createElement("button");
    miniEliminar.textContent = "X";
    miniOption.appendChild(miniEliminar);
    
    miniEliminar.addEventListener("click", () => {
        const l = all.querySelectorAll(".option");
        if (l.length > 2){
            option.remove();
            miniOption.remove();
        }
        comprobar();
    });

    all.appendChild(option);
    miniAll.appendChild(miniOption);
}

function comprobar(){
    const warning = document.getElementById("warning");
    warning.innerHTML = "";

    const opciones = document.querySelectorAll(".option");
    let probs = 0;
    opciones.forEach(o => {
        const opcion = o.querySelector(".probabilidad");
        probs += Number(opcion.value);
    })

    if (!(probs == 100 || probs == 99.99)){
        warning.innerHTML = `<span class='warning'>Advertencia: </span> la suma de probabilidaes no da 100% <span class='warning'> (actualmente ${probs.toFixed(2)}%)</span>`;
    }
}

function igualar(opcion){
    let radio = opcion;

    if(radio == undefined){
        radio = document.querySelector('input[name="igualar"]:checked').value;
    }

    const probs = document.querySelectorAll(".probabilidad");
    const pesos = document.querySelectorAll(".peso");

    if(radio == "probabilidad"){
        const valor = 100 / probs.length;

        probs.forEach(opcion => {
            opcion.value = valor.toFixed(2);
        });

    } else {
        const valor = 100 / pesos.length;

        pesos.forEach(opcion => {
            opcion.value = (valor / 100).toFixed(2);
        });
    }

    comprobar();
}

function normalizar(){
    const opciones = document.querySelectorAll(".option");
    const radio = document.querySelector('input[name="normalizar"]:checked');
    let total = 0;

    if (radio.value == "probabilidad"){
        opciones.forEach(opcion => {
            const input = opcion.querySelector(".probabilidad");
            total += Number(input.value);
        });

        if (total === 0) return;
        
        opciones.forEach(opcion => {
            const input = opcion.querySelector(".probabilidad");
            input.value = (Number(input.value) / total * 100).toFixed(2);
        });

    } else {
        opciones.forEach(opcion => {
            const input = opcion.querySelector(".peso");
            total += Number(input.value);
        });

        if (total === 0) return;
        
        opciones.forEach(opcion => {
            const input = opcion.querySelector(".peso");
            input.value = (Number(input.value) / total).toFixed(2);
        });
    }

    comprobar();
}

function valorTo(){
    const opciones = document.querySelectorAll(".option");
    const radio = document.querySelector('input[name="cambiar"]:checked');

    opciones.forEach(opcion => {
        const prob = opcion.querySelector(".probabilidad");
        const peso = opcion.querySelector(".peso");

        if(radio.value == "probabilidad"){
            prob.value = (Number(peso.value) * 100).toFixed(2);

        } else {
            peso.value = (Number(prob.value) / 100).toFixed(2);
        }
    });

    comprobar();
}

function dibujarCentro(centroX, centroY){
    ctx.beginPath();
    ctx.arc(centroX, centroY, 15, 0, Math.PI * 2);

    ctx.fillStyle = "#fff";
    ctx.fill();
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 2;
    ctx.stroke();
}

function dibujarFlecha(centroX, centroY, radio){
    const puntaY = centroY - radio + 10;
    const ancho = 15;
    const alto = 20;

    ctx.beginPath();

    ctx.moveTo(centroX, puntaY);
    ctx.lineTo(centroX - ancho / 2, puntaY - alto);
    ctx.lineTo(centroX + ancho / 2, puntaY - alto);

    ctx.closePath();

    ctx.fillStyle = "#f00";
    ctx.fill();

    ctx.strokeStyle = "#000";
    ctx.stroke();
}

function dibujarResultado(){
    if (!ganadorRuleta || girandoRuleta) return;

    const nombre = ganadorRuleta.querySelector(".name").value;
    const color = ganadorRuleta.querySelector(".colorParte").value;

    ctx.fillStyle = "#fff9";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.textAlign = "center";
    ctx.font = "30px sans-serif";
    ctx.textBaseline = "middle";
    ctx.lineWidth = 6;
    ctx.strokeStyle = "#000";
    ctx.strokeText(nombre, canvas.width / 2, canvas.height / 2 + 30);
    ctx.fillStyle = color;
    ctx.fillText(nombre, canvas.width / 2, canvas.height / 2 + 30);
    ctx.restore();

    ctx.strokeText(nombreRuleta.value, canvas.width / 2, canvas.height / 2 - 30);
    ctx.fillStyle = "#fff";
    ctx.fillText(nombreRuleta.value, canvas.width / 2, canvas.height / 2 - 30);
    ctx.restore();

    ctx.lineWidth = 2;
}


let anguloNatural = 0;

function dibujarRuleta() {
    const centroX = canvas.width / 2;
    const centroY = canvas.height / 2;
    const radio = Math.min(canvas.width, canvas.height) / 2 -15;

    const opciones = document.querySelectorAll(".option");

    let pesoTotal = 0;

    opciones.forEach(option => {
        const peso = option.querySelector(".peso");
       pesoTotal += Number(peso.value);
    });

    let anguloActual = 0;

    opciones.forEach(option => {
        const peso = Number(option.querySelector(".peso").value);
        const colorParte = option.querySelector(".colorParte");
        const nombre = option.querySelector(".name");

        const angulo = Math.PI * 2 * (peso / pesoTotal);
        const anguloMedio = anguloActual + (angulo / 2) + anguloNatural;

        // Sector
        ctx.beginPath();
        ctx.moveTo(centroX, centroY);
        ctx.arc(centroX, centroY, radio, anguloActual + anguloNatural, anguloActual + angulo + anguloNatural);
        ctx.closePath();

        ctx.fillStyle = colorParte.value;
        ctx.fill();
        ctx.stroke();

        // Texto
        const distanciaTexto = radio * 0.6;
        const textoX = centroX + Math.cos(anguloMedio) * distanciaTexto;
        const textoY = centroY + Math.sin(anguloMedio) * distanciaTexto;

        ctx.save();
        ctx.translate(textoX, textoY);
        let rotacionTexto = anguloMedio % (Math.PI * 2);
        if (rotacionTexto > Math.PI / 2 && rotacionTexto < Math.PI * 1.5){
            rotacionTexto += Math.PI;
        }

        ctx.rotate(rotacionTexto);
        
        ctx.textAlign = "center";
        ctx.font = "16px sans-serif";
        ctx.textBaseline = "middle";
        ctx.lineWidth = 4;
        ctx.strokeStyle = "black";
        ctx.strokeText(nombre.value, 0 ,0);
        ctx.fillStyle = "white"
        ctx.fillText(nombre.value, 0, 0);
        ctx.restore();

        anguloActual += angulo;
    });

    dibujarCentro(centroX, centroY);
    dibujarFlecha(centroX, centroY, radio);
    dibujarResultado();
}

function ajustarCanvas() {
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    dibujarRuleta();
}

function elegirGanador() {
    const opciones = document.querySelectorAll(".option");

    const numero = Math.random() * 100;
    let acumulado = 0;

    for (const opcion of opciones) {
        const probabilidad = Number(opcion.querySelector(".probabilidad").value);
        acumulado += probabilidad;

        if (numero < acumulado) {
            return opcion;
        }
    }

    return null;
}

function obtenerAnguloGanador(ganador) {
    const opciones = document.querySelectorAll(".option");

    let pesoTotal = 0;

    opciones.forEach(opcion => {
        pesoTotal += Number(
            opcion.querySelector(".peso").value
        );
    });

    let anguloActual = 0;

    for (const opcion of opciones) {

        const peso = Number(
            opcion.querySelector(".peso").value
        );

        const angulo =
            Math.PI * 2 * (peso / pesoTotal);

        if (opcion === ganador) {
            return {
                inicio: anguloActual,
                fin: anguloActual + angulo,
                centro: anguloActual + angulo / 2
            };
        }

        anguloActual += angulo;
    }

    return null;
}

let girandoRuleta = false;
let velocidadRuleta = 0;
let anguloObjetivo = 0;
let ganadorRuleta = null;
let friccionAcumulada = 0;

function girarRuleta() {
    if (girandoRuleta) return;

    ganadorRuleta = elegirGanador();

    if (!ganadorRuleta) return;

    const angulos = obtenerAnguloGanador(ganadorRuleta);
    const indicador = -Math.PI / 2;

    // Elegimos un punto aleatorio dentro del sector ganador.
    // Esto permite que el resultado tenga un pequeño margen de ruido.
    const puntoObjetivo = randomNum(
        angulos.inicio,
        angulos.fin
    );

    /*
     * Queremos que:
     *
     * puntoObjetivo + anguloNatural = indicador
     *
     * Por lo tanto:
     *
     * anguloNatural = indicador - puntoObjetivo
     */
    let objetivo = indicador - puntoObjetivo;

    /*
     * Convertimos el objetivo a un ángulo positivo.
     */
    objetivo =
        ((objetivo % (Math.PI * 2)) + Math.PI * 2)
        % (Math.PI * 2);

    /*
     * Averiguamos en qué vuelta está actualmente la ruleta.
     */
    const vueltaActual =
        Math.floor(anguloNatural / (Math.PI * 2));

    /*
     * Queremos darle 5 vueltas COMPLETAS más.
     */
    anguloObjetivo =
        (vueltaActual + 5) * (Math.PI * 2) + objetivo;

    /*
     * Si por alguna razón el objetivo quedó detrás
     * de la posición actual, agregamos otra vuelta.
     */
    if (anguloObjetivo <= anguloNatural) {
        anguloObjetivo += Math.PI * 2;
    }

    console.log("Ganador: ", ganadorRuleta.querySelector(".name").value);

    console.log("Sector ganador:", angulos);
    console.log("Punto objetivo:", puntoObjetivo);
    console.log("Ángulo objetivo:", anguloObjetivo);

    velocidadRuleta = 0.2;
    girandoRuleta = true;
}

window.addEventListener("resize", ajustarCanvas);

ajustarCanvas();

miniAddButton.addEventListener("click", () => {
    newOption();
    igualar("probabilidad");
    igualar("peso");
});

addButton.addEventListener("click", newOption);

normalizarBtn.addEventListener("click", normalizar);
igualarBtn.addEventListener("click", () => {
    igualar();
});
cambiarBtn.addEventListener("click", valorTo);

function animar() {
    if (girandoRuleta) {

        const distanciaRestante = anguloObjetivo - anguloNatural;

        if (distanciaRestante > 2) {
            velocidadRuleta = 0.2;

        } else {
            velocidadRuleta *= 0.98;

            if (velocidadRuleta < 0.001) {
                velocidadRuleta = 0.001;
            }
        }

        if (anguloNatural + velocidadRuleta >= anguloObjetivo) {
            anguloNatural = anguloObjetivo;
            velocidadRuleta = 0;
            girandoRuleta = false;

        } else {
            anguloNatural += velocidadRuleta;
        }
    }

    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    dibujarRuleta();

    requestAnimationFrame(animar);
}


newOption();
newOption();
newOption();
igualar("probabilidad");
igualar("peso");
animar();

const girar = document.getElementById("girar");
girar.addEventListener("click", girarRuleta);