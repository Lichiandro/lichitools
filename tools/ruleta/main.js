globalThis.toolId = 4;

let asignableID = 0;

const canvas = document.getElementById("ruleta");
const ctx = canvas.getContext("2d");

const addButton = document.getElementById("add");
const miniAddButton = document.getElementById("miniAdd");
const igualar = document.getElementById("igualar");

function randomNum(min, max) {
    return Math.random() * (max - min) + min;
}

function randomArray(array){
    return array[Math.floor(Math.random() * array.length)];
}

const colorPresets = [
    "#ff0000",
    "#00ff00",
    "#0000ff",
    "#ff9900",
    "#ff0099",
    "#00ff99",
    "#99ff00",
    "#9900ff",
    "#0099ff"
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
    const miniOption = document.createElement("div");
    option.classList.add("option");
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
    name.value = `Unnamed${id}`;
    miniName.value = `Unnamed${id}`;
    nameLabel.appendChild(name);
    miniOption.appendChild(miniName);

    name.addEventListener("blur", () => {
        if(!name.value.trim()){
            name.value = `Unnamed${id}`;
        }

        miniName.value = name.value;
    })

    miniName.addEventListener("blur", () => {
        if(!miniName.value.trim()){
            miniName.value = `Unnamed${id}`;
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

    peso.addEventListener("input", () => {
        if(peso.value < 0 || !peso.value){
            peso.value = 0;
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

    probabilidad.addEventListener("input", () => {
        if(probabilidad.value < 0 || !probabilidad.value){
            probabilidad.value = 0;
        }

        actualizar(probabilidad);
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
        if (l.length > 1){
            option.remove();
            miniOption.remove();
        }
    });

    const miniEliminar = document.createElement("button");
    miniEliminar.textContent = "X";
    miniOption.appendChild(miniEliminar);
    
    miniEliminar.addEventListener("click", () => {
        const l = all.querySelectorAll(".option");
        if (l.length > 1){
            option.remove();
            miniOption.remove();
        }
    });

    all.appendChild(option);
    miniAll.appendChild(miniOption);
}

function igualarProbabilidades(){
    const opciones = document.querySelectorAll(".probabilidad")
    const valor = (100 / opciones.length)
    opciones.forEach(opcion => {
        opcion.value = valor.toFixed(2);
    })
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
        const probabilidad =
            Number(opcion.querySelector(".probabilidad").value);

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
let iddleRuleta = 0.001;
let velocidadRuleta = 0;
let anguloObjetivo = 0;
let ganadorRuleta = null;

let friccion = 0.99;
let frenandoRuleta = false;

function girarRuleta() {
    if (girandoRuleta) return;

    ganadorRuleta = elegirGanador();

    if (!ganadorRuleta) return;

    console.log(
        "Ganador:",
        ganadorRuleta.querySelector(".name").value
    );

    iddleRuleta = 0;
    frenandoRuleta = false;
    girandoRuleta = true;
    velocidadRuleta = 0.2;
}

window.addEventListener("resize", ajustarCanvas);

ajustarCanvas();

miniAddButton.addEventListener("click", () => {
    newOption();
    igualarProbabilidades();
});
addButton.addEventListener("click", newOption);
igualar.addEventListener("click", igualarProbabilidades);

function animar() {
    if (girandoRuleta) {
        const angulos = obtenerAnguloGanador(ganadorRuleta);
        const indicador = -Math.PI / 2;

        let posicionIndicador = indicador - anguloNatural;

        posicionIndicador =
            ((posicionIndicador % (Math.PI * 2)) + Math.PI * 2)
            % (Math.PI * 2);

        const ganadorDebajoDelIndicador =
            posicionIndicador >= angulos.inicio &&
            posicionIndicador <= angulos.fin;

        // Durante las primeras 5 vueltas no aplicamos fricción
        const vueltas = anguloNatural / (Math.PI * 2);

        if (vueltas >= 5) {

            if (ganadorDebajoDelIndicador) {
                velocidadRuleta *= friccion;
            } else {
                if (velocidadRuleta < 0.2) {
                    velocidadRuleta = 0.2;
                }
            }

        } else {

            if (velocidadRuleta < 0.2) {
                velocidadRuleta = 0.2;
            }
        }

        anguloNatural += velocidadRuleta;

        if (velocidadRuleta < 0.001 && vueltas >= 5) {
            velocidadRuleta = 0;
            girandoRuleta = false;
            iddleRuleta = 0.001;
        }

    } else {
        anguloNatural += iddleRuleta;
    }

    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    dibujarRuleta();

    requestAnimationFrame(animar);
}


newOption();
newOption();
newOption();
animar();

const girar = document.getElementById("girar");
girar.addEventListener("click", girarRuleta);