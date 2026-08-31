globalThis.toolId = 1;

const boton = document.getElementById("convertir");
const area1 = document.getElementById("area1");
const area2 = document.getElementById("area2");
const entrada = document.getElementById("entrada");
const salida = document.getElementById("salida");
const modo = document.getElementById("modo");
const copy = document.getElementById("copy");

const optimizarResultado = document.getElementById("optimizar");
const optimizarLabel = document.getElementById("optimizarLabel");
const ordenarLabel = document.getElementById("ordenarLabel");
const ordenar = document.getElementById("ordenar");

const resaltar = document.getElementById("resaltado");

let ejecuciones = 0;
const limite = 1000000;

function txtToBf(e){
    let num = 0;
    
    for (const c of e){
        const char = c.charCodeAt(0);
        let resultado = "";

        if (num < char){
            for(let i = num; i < char; i++){
                resultado += "+";
            } 
        } else {
            for(let i = num; i > char; i--){
                resultado += "-";
            }
        }

        const optimizado = optimizar(num, char);
        num = char;

        let orden = "";
        if (ordenar.checked){
            orden = "\n"
        }

        const op = optimizarResultado.checked;
        if (op){
            if (optimizado.length > resultado.length){
                area2.value += resultado + "." + orden;
            } else {
                area2.value += optimizado + orden;
            }
        } else {
            area2.value += resultado + "." + orden;
        }
    }

    const caracStat = e.split("");
    const statCaracteres = document.getElementById("caracteres");
    const statInstrucciones = document.getElementById("instrucciones");
    const statsBucles = document.getElementById("bucles");
    const statEjecuciones = document.getElementById("ejecuciones");

    statCaracteres.innerHTML = "Caracteres: <strong>" + caracStat.length + "</strong>";
    statInstrucciones.innerHTML = "Instrucciones: -";
    statsBucles.innerHTML = "Bucles: -";
    statEjecuciones.innerHTML = "Ejecuciones: -";
}

function bfToTxt(e){
    const memoria = [];
    const bucles = [];
    memoria.push(0);
    let puntero = 0;

    let bucleVacio = false;
    ejecuciones = 0;
    area2.value = "";

    for (let i = 0; i < e.length; i++){
        ejecuciones++;
        const item = e[i];

        switch(item){
            case !"]":
                if (bucleVacio){ break; }

            case "+":
                memoria[puntero] += 1;
                if (memoria[puntero] > 255){
                    memoria[puntero] = 0;
                };
                break;

            case "-":
                memoria[puntero] -= 1;
                if (memoria[puntero] < 0){
                    memoria[puntero] = 255;
                };
                break;

            case "<":
                if (puntero > 0){
                    puntero--;
                };
                break;

            case ">":
                puntero++;
                break;

            case ".":
                area2.value = area2.value + String.fromCharCode(memoria[puntero]);
                break;

            case ",":
                const p = prompt("Ingrese un caracter.");
                memoria[puntero] = p.charCodeAt(0);
                break;
            
            case "[":
                if (memoria[puntero] == 0){
                    bucleVacio = true;
                } else {
                    bucles.push(i);
                }
                break;
            
            case "]":
                if (bucleVacio){
                    bucleVacio = false;
                } else {
                    if (memoria[puntero] == 0){
                        bucles.pop();
                    }else{
                        i = bucles[bucles.length - 1];
                    };
                }
        }

        if (puntero >= memoria.length){
            memoria.push(0);
        }

        if(ejecuciones >= limite){
            area2.style.color = "#f00"
            area2.value = "Se detectó un bucle sin fin en el código.";
            return;
        }
    }

    const caracStat = e.split("").filter(c => !/\s/.test(c));
    const statCaracteres = document.getElementById("caracteres");

    const instrucStat = e.split("").filter(c => "+-<>[].,".includes(c));
    const statInstrucciones = document.getElementById("instrucciones");

    const bucleStat = e.split("").filter(c => "]".includes(c));
    const statsBucles = document.getElementById("bucles");

    const statEjecuciones = document.getElementById("ejecuciones");

    statCaracteres.innerHTML = "Caracteres: <strong>" + caracStat.length + "</strong>";
    statInstrucciones.innerHTML = "Instrucciones: <strong>" + instrucStat.length + "</strong>";
    statsBucles.innerHTML = "Bucles: <strong>" + bucleStat.length + "</strong>";
    statEjecuciones.innerHTML = "Ejecuciones: <strong>" + ejecuciones + "</strong>";
}

function colorear(codigo){
    let resultado = "";

    for (const caracter of codigo){
        switch(caracter){
            case "+":
                resultado += '<span class="bf-mas">+</span>';
                break;

            case "-":
                resultado += '<span class="bf-menos">-</span>';
                break;

            case ">":
            case "<":
                resultado += `<span class="bf-movimiento">${caracter}</span>`;
                break;

            case "[":
            case "]":
                resultado += `<span class="bf-corchete">${caracter}</span>`;
                break;

            case ".":
            case ",":
                resultado += `<span class="bf-entrada-salida">${caracter}</span>`;
                break;

            default:
                resultado += caracter;
        }
    }

    return resultado;
}

function buscarMulti(valor){
    const candidatos = [];

    for(let n = 1; n <= Math.sqrt(valor); n++){

        const m1 = Math.floor(valor / n);
        const m2 = Math.ceil(valor / n);

        const k1 = valor - (n * m1);
        const k2 = valor - (n * m2);

        candidatos.push({
            n: n,
            m: m1,
            k: k1
        });

        if(m2 !== m1){
            candidatos.push({
                n: n,
                m: m2,
                k: k2
            });
        }
    }

    return candidatos;
}

function generarCandidato(n, m, k){
    let codigo = "";

    codigo += "+".repeat(n);

    codigo += "[>";
    codigo += "+".repeat(m);
    codigo += "<-]";

    codigo += ">";

    if(k > 0){
        codigo += "+".repeat(k);
    }else{
        codigo += "-".repeat(Math.abs(k));
    }

    codigo += ".";

    return codigo;
}

function optimizar(actual, objetivo){
    const diferencia = objetivo - actual;
    let mejorCodigo;

    if (diferencia >= 0){
        mejorCodigo = "+".repeat(diferencia);
    } else {
        mejorCodigo = "-".repeat(Math.abs(diferencia));
    }

    mejorCodigo += ".";

    for(let m = 1; m <= 255; m++){
        const producto = actual * m;
        const resultado = producto % 256;
        const suma = (objetivo - resultado + 256) % 256;
        const resta = (resultado - objetivo + 256) % 256;

        let codigoSuma = "[>" + "+".repeat(m) + "<-]>" + "+".repeat(suma) + ".";
        let codigoResta = "[>" + "+".repeat(m) + "<-]>" + "-".repeat(resta) + ".";
        let codigo;

        if(codigoSuma.length <= codigoResta.length){
            codigo = codigoSuma;
        }else{
            codigo = codigoResta;
        }

        if(codigo.length < mejorCodigo.length){
            mejorCodigo = codigo;
        }
    }
    return mejorCodigo;
}


boton.addEventListener("click", () => {
    const entrada = area1.value;
    area2.style.color = "var(--color-textarea-texto)"
    area2.value = "";

    if (modo.value == "txtToBf"){
        txtToBf(entrada);
    } else {
        bfToTxt(entrada);
    }
});

modo.addEventListener("change", () => {
    resaltar.innerHTML = "";
    optimizarLabel.classList.toggle("bloqueado");
    ordenarLabel.classList.toggle("bloqueado");
    if (modo.value == "txtToBf"){
        area1.style.color = "var(--color-textarea-texto)";
        area1.placeholder = "Texto...";
        area2.placeholder = "Resultado en Brainfuck...";
        entrada.innerHTML = "Texto:";
        salida.innerHTML = "Resultado Brainfuck:";
        optimizarResultado.disabled = false;
        ordenar.disabled = false;
    } else {
        resaltar.innerHTML = colorear(area1.value);
        area1.style.color = "transparent";
        area1.placeholder = "Código Brainfuck...";
        area2.placeholder = "Resultado de texto...";
        entrada.innerHTML = "Código Brainfuck:";
        salida.innerHTML = "Resultado de texto:";
        optimizarResultado.disabled = true;
        ordenar.disabled = true;
    }
    resaltar.scrollTop = area1.scrollTop;
    resaltar.scrollLeft = area1.scrollLeft;
})

area1.addEventListener("input", () => {
    resaltar.innerHTML = "";
    if (modo.value == "bfToTxt"){
        resaltar.innerHTML = colorear(area1.value);
    }
})

area1.addEventListener("scroll", () => {
    resaltar.scrollTop = area1.scrollTop;
    resaltar.scrollLeft = area1.scrollLeft;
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

copy.addEventListener("click", () => {
    copiarTexto(area2.value);
});

const fullscreen = document.getElementById("fullscreen");
const areas = document.getElementById("areas");
let full = false;
fullscreen.addEventListener("click", () => {
    areas.classList.toggle("fullscreen");
    if (full){
        area1.style.height = "200px";
        fullscreen.innerHTML = ">_";
        fullscreen.dataset.tooltip = "espacio de programación";
    } else {
        area1.style.height = "400px";
        fullscreen.innerHTML = "Aa";
        fullscreen.dataset.tooltip = "vista de conversor";
    }
    full = !full;
})

function updateSize(){
    const altura = area1.offsetHeight;

    resaltar.style.height = altura + "px";
    area1.parentElement.style.height = altura + "px";
}

function updateScroll() {
    const scrollbar = area1.scrollHeight > area1.clientHeight;

    if (scrollbar) {
        resaltar.style.paddingRight = "30px";
    } else {
        resaltar.style.paddingRight = "15px";
    }
}

const observador = new ResizeObserver((cambios) => {
    for (const cambio of cambios) {
        const elemento = cambio.target;

        updateSize();

        if (!areas.classList.contains("fullscreen")) {
            const altura = elemento.offsetHeight;

            if (elemento === area1) {
                area2.style.height = altura + "px";
            } else if (elemento === area2) {
                area1.style.height = altura + "px";
            }
        }
    updateScroll();
    }
});

observador.observe(area1);
observador.observe(area2);

const ejA = document.getElementById("ej-a");
const ejB = document.getElementById("ej-b");
const ejC = document.getElementById("ej-c");
const ejD = document.getElementById("ej-d");

ejA.dataset.texto = "++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++.[>+++++<-]>---.+++++++..+++.[>+++++<-]>-----------.[>++++<-]>---------.--------.+++.------.--------.[>++++++++<-]>+.";
ejB.dataset.texto = "+++++++++>\n++++++++++++++++++++++++++++++++++++++++++++++++<\n\n[\n  >.+ >\n  +[-]++++++++++++++++++++++++++++++++++++++++++++.------------.\n  < <-\n]\n\n>.";
ejC.dataset.texto = "++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++.++++++++++++++++++++++++++++++++++.---------.++++.--------.+++++++++++++.----------------------------------------------------------------------------------.++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++.++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++.---------------------------------------------------------------------------------------------------------------------------------------------.--------.+++++++++++++.---.-----------------------------------------------------.--------------------------.\n\n,.------------------------------------------------>\n\n++++++++++.[-]\n\n+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++.++++++++++++++++++.++.++++++++++++++.-------.----------.+++++++++++.-------------------------------------------------------------------------------.++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++.++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++.---------------------------------------------------------------------------------------------------------------------------------------------.--------.+++++++++++++.---.-----------------------------------------------------.--------------------------.\n\n,.------------------------------------------------>\n\n++++++++++.+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++.++++++++++++++++++++++++++++++++++.--------.------------.---------------------------------------.--------------------------.[-]<\n\n[-<+>]<\n++++++++++++++++++++++++++++++++++++++++++++++++.";
ejD.dataset.texto = "++++++++++++++++++++++++++++++++.[>+++<-]>-....[>+++<-]>-------------------.[>++++++++++++<-]>++++.[>+++++++++++++++++++++<-]>++.--------------...++++++++++++++.[>++<-]>.[>++++++<-]>--------...[>++<-]>----.[>+++++<-]>----.--------.[>++<-]>++++++++.[>+++++<-]>+++++++.---.-----------.[>+++<-]>+++++++++.------------.[>++++<-]>-------------.----.++++++++++.[>+++++++++++++<-]>-----.[>++<-]>++++++++++++.[>++++++++<-]>+++++++++.------.+++++.+.[>++++++++++<-]>++++++.+++++++++.[>+++++++++++++++++++<-]>-.[>+++<-]>++.[>+++<-]>----.+++....[>++++++<-]>-----------.[>+++++++++++<-]>+++++.[>+++<-]>++..+++++++++++++++.[>++++++++<-]>++++.[>+++++++++<-]>.[>+++<-]>----------.[>+++<-]>++.+++++++++++++++.---------------.[>++++<-]>----.[>+++++++++++++++++++++++<-]>----.[>+++<-]>----.[>+++<-]>----------.[>+++<-]>++..+++++++++++++++.---------------.[>+++<-]>----.[>+++<-]>----------.[>+++<-]>++.+++++++++++++++.---------------...[>+++<-]>----.";

[ejA, ejB, ejC, ejD].forEach(btn => {
    btn.addEventListener("click", () => {
        copiarTexto(btn.dataset.texto)
    });
});