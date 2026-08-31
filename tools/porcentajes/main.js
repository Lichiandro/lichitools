globalThis.toolId = 2;

const tabs = document.querySelectorAll("#tabs button");
const titulo = document.getElementById("titulo%");
const subtitulo = document.getElementById("subtitulo%");
const a = document.getElementById("valor1");
const b = document.getElementById("valor2");
const label1 = document.getElementById("label1");
const label2 = document.getElementById("label2");
const btnCalcular = document.getElementById("btnCalcular");
const resultado = document.getElementById("resultado");
const span1 = document.getElementById("span1");
const span2 = document.getElementById("span2");
const span3 = document.getElementById("span3");

const operaciones = document.querySelector(".embed");

const formulaUsada = document.getElementById("formulaUsada");
const pasosCalculo = document.getElementById("pasosCalculo");
const interpretacionResultado = document.getElementById("interpretacionResultado");
const datosExtra = document.getElementById("datosExtra");

let idActiva = "porcentajeDe";
let desarrollo = {};

tabs.forEach(tab =>
    tab.addEventListener("click", () => {
        tabs.forEach(t => t.classList.remove("activo"));
        tab.classList.add("activo");

        cambioCalculo(tab.id);
    })
);

function cambioCalculo(id){
    idActiva = id;
    span1.classList.add("noMostrar");
    span2.classList.add("noMostrar");
    span3.classList.add("noMostrar");

    switch(id){
        case "porcentajeDe":
            titulo.innerHTML = "Porcentaje de un número";
            subtitulo.innerHTML = "Calcula cuánto representa un porcentaje de un número.";
            label1.innerHTML = "Porcentaje:";
            label2.innerHTML = "de:";
            a.placeholder = "Porcentaje %...";
            b.placeholder = "Número...";
            span1.classList.remove("noMostrar");
            break;

        case "porcentajeEs":
            titulo.innerHTML = "¿Qué porcentaje es este número?";
            subtitulo.innerHTML = "Calcula qué porcentaje representa un número respecto a otro.";
            label1.innerHTML = "Número:";
            label2.innerHTML = "de:";
            a.placeholder = "Primer número...";
            b.placeholder = "Segundo número...";
            span3.classList.remove("noMostrar");
            break;

        case "aumento":
            titulo.innerHTML = "Suma de porcentajes";
            subtitulo.innerHTML = "Aumenta un número aplicando un porcentaje.";
            label1.innerHTML = "Número:";
            label2.innerHTML = "se le suma:";
            a.placeholder = "Número...";
            b.placeholder = "Porcentaje %...";
            span2.classList.remove("noMostrar");
            break;

        case "disminucion":
            titulo.innerHTML = "Resta de porcentajes";
            subtitulo.innerHTML = "Disminuye un número aplicando un porcentaje.";
            label1.innerHTML = "Número:";
            label2.innerHTML = "se le resta:";
            a.placeholder = "Número...";
            b.placeholder = "Porcentaje %...";
            span2.classList.remove("noMostrar");
            break;

        case "diferencia":
            titulo.innerHTML = "Calcula la diferencia de porcentajes";
            subtitulo.innerHTML = "Compara dos números y calcula el porcentaje de aumento o disminución entre ellos.";
            label1.innerHTML = "Diferencia entre:";
            label2.innerHTML = "y:";
            a.placeholder = "Primer número...";
            b.placeholder = "Segundo número...";
            span3.classList.remove("noMostrar");
            break;
    }
}


function calcular(id){
    switch(id){
        case "porcentajeDe":
            resultado.value = Number(a.value) * (Number(b.value) / 100);
            desarrollo = {
                formula: ["(Número / 100) * Porcentaje"],
                pasos:[
                    `Sustituyendo valores: (${b.value} / 100) * ${a.value}`,
                    `Resolviendo el parentesis: (${Number(b.value)/100}) * ${a.value}`,
                    `Resultado final: ${resultado.value}`
                ],
                interpretacion:[
                    `La fórmula divide el número en 100 partes iguales, obteniendo el valor del 1%`,
                    `Se multiplica el valor de 1% (${Number(b.value)/100}) por ${a.value}`,
                    `El resultado de esta multiplicación es el ${a.value}% de ${b.value}`,
                    `El ${a.value}% de ${b.value} es ${resultado.value}`
                ],
                extras:[
                    "La formula más utilizada es <strong>(Número * Porcentaje) / 100</strong>, pero la formula que se utilizó aquí suele ser más intuitiva/fácil de seguir.",
                    `1% de ${b.value} = ${Number(b.value)/100}`,
                    `1% de ${a.value} = ${Number(a.value)/100}`
                ]
            }
            break;

        case "porcentajeEs":
            resultado.value = (Number(a.value) / Number(b.value)) * 100;
            desarrollo = {
                formula:[
                    "(Número A / Número B) × 100"
                ],

                pasos:[
                    `Sustituyendo valores: (${a.value} / ${b.value}) × 100`,
                    `Calculando la división: ${Number(a.value) / Number(b.value)} × 100`,
                    `Resultado final: ${resultado.value}%`
                ],

                interpretacion:[
                    `Primero se calcula qué parte del número B representa el número A.`,
                    `La división da como resultado un número decimal entre 0 y 1 (o mayor que 1 si A es mayor que B).`,
                    `Ese decimal se multiplica por 100 para convertirlo en un porcentaje.`,
                    `${a.value} representa el ${resultado.value}% de ${b.value}.`
                ],

                extras:[
                    "Si el resultado es 100%, ambos números son iguales.",
                    "Si el resultado es menor que 100%, el número A es menor que el número B.",
                    "Si el resultado es mayor que 100%, el número A es mayor que el número B."
                ]
            }
            break;

        case "aumento":
            resultado.value = Number(a.value) + ((Number(a.value) /100) * Number(b.value));
            desarrollo = {
                formula:[
                    "Número + [(Número / 100) × Porcentaje]"
                ],

                pasos:[
                    `Sustituyendo valores: ${a.value} + [(${a.value} / 100) × ${b.value}]`,
                    `Calculando el 1%: ${a.value} + [${Number(a.value) / 100} × ${b.value}]`,
                    `Calculando el aumento: ${a.value} + ${((Number(a.value) / 100) * Number(b.value))}`,
                    `Resultado final: ${resultado.value}`
                ],

                interpretacion:[
                    `Primero se calcula cuánto vale el 1% de ${a.value}.`,
                    `Ese valor se multiplica por ${b.value} para obtener el ${b.value}% del número.`,
                    `El ${b.value}% de ${a.value} es ${((Number(a.value) / 100) * Number(b.value))}.`,
                    `Como se trata de un aumento, ese valor se suma al número original.`,
                    `${a.value} + ${((Number(a.value) / 100) * Number(b.value))} = ${resultado.value}.`
                ],

                extras:[
                    `El aumento aplicado es de ${((Number(a.value) / 100) * Number(b.value))}.`,
                    `El número original era ${a.value}.`,
                    `Después del aumento pasó a ser ${resultado.value}.`
                ]
            }
            break;

        case "disminucion":
            resultado.value = Number(a.value) - ((Number(a.value) /100) * Number(b.value));
            desarrollo = {
                formula:[
                    "Número - [(Número / 100) × Porcentaje]"
                ],

                pasos:[
                    `Sustituyendo valores: ${a.value} - [(${a.value} / 100) × ${b.value}]`,
                    `Calculando el 1%: ${a.value} - [${Number(a.value) / 100} × ${b.value}]`,
                    `Calculando la resta: ${a.value} - ${((Number(a.value) / 100) * Number(b.value))}`,
                    `Resultado final: ${resultado.value}`
                ],

                interpretacion:[
                    `Primero se calcula cuánto vale el 1% de ${a.value}.`,
                    `Ese valor se multiplica por ${b.value} para obtener el ${b.value}% del número.`,
                    `El ${b.value}% de ${a.value} es ${((Number(a.value) / 100) * Number(b.value))}.`,
                    `Como se trata de una sustracción, ese valor se resta al número original.`,
                    `${a.value} - ${((Number(a.value) / 100) * Number(b.value))} = ${resultado.value}.`
                ],

                extras:[
                    `La resta aplicada es de ${((Number(a.value) / 100) * Number(b.value))}.`,
                    `El número original era ${a.value}.`,
                    `Después de la disminución pasó a ser ${resultado.value}.`
                ]
            }
            break;

        case "diferencia":
            resultado.value = ((Number(b.value) - Number(a.value)) / Number(a.value)) * 100;
            desarrollo = {
                formula:[
                    "[(Número final - Número inicial) / Número inicial] × 100"
                ],

                pasos:[
                    `Sustituyendo valores: [(${b.value} - ${a.value}) / ${a.value}] × 100`,
                    `Calculando la diferencia: ${Number(b.value) - Number(a.value)} / ${a.value}`,
                    `Calculando la división: ${(Number(b.value) - Number(a.value)) / Number(a.value)} × 100`,
                    `Resultado final: ${resultado.value}%`
                ],

                interpretacion:[
                    `Primero se calcula cuánto cambió el número original.`,
                    `El cambio obtenido es ${Number(b.value) - Number(a.value)}.`,
                    `Ese cambio se divide por el valor inicial (${a.value}) para saber qué fracción representa del número original.`,
                    `Finalmente, el resultado se multiplica por 100 para expresarlo como un porcentaje.`,
                    `El cambio porcentual entre ${a.value} y ${b.value} es ${resultado.value}%.`
                ],

                extras:[
                    `Cambio absoluto: ${Number(b.value) - Number(a.value)}.`,
                    resultado.value >= 0
                        ? "El resultado es positivo, por lo tanto representa un aumento."
                        : "El resultado es negativo, por lo tanto representa una disminución.",
                    "Un resultado de 0% significa que ambos números son iguales."
                ]
            }
            break;
    }

    mostrarDesarrollo();
}


function mostrarDesarrollo(){
    operaciones.style.display = "block";

    // Fórmula
    formulaUsada.innerHTML = desarrollo.formula.join("<br>");

    // Paso a paso
    pasosCalculo.innerHTML = "";
    desarrollo.pasos.forEach(paso => {
        pasosCalculo.innerHTML += `<p>${paso}</p>`;
    });

    // Interpretación
    interpretacionResultado.innerHTML = "";
    desarrollo.interpretacion.forEach(texto => {
        interpretacionResultado.innerHTML += `<p>${texto}</p>`;
    });

    // Datos extra
    datosExtra.innerHTML = "";
    desarrollo.extras.forEach(dato => {
        datosExtra.innerHTML += `<p>${dato}</p>`;
    });
}

btnCalcular.addEventListener("click", () => {
    calcular(idActiva);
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
    copiarTexto(resultado.value);
});