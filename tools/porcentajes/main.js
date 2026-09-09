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
            subtitulo.innerHTML = "Calculá cuánto representa un porcentaje";
            label1.innerHTML = "Porcentaje:";
            label2.innerHTML = "de:";
            a.placeholder = "Porcentaje %...";
            b.placeholder = "Número...";
            span1.classList.remove("noMostrar");
            break;

        case "porcentajeEs":
            titulo.innerHTML = "¿Qué porcentaje es este número?";
            subtitulo.innerHTML = "Descubrí qué porcentaje representa un número";
            label1.innerHTML = "Número:";
            label2.innerHTML = "de:";
            a.placeholder = "Primer número...";
            b.placeholder = "Segundo número...";
            span3.classList.remove("noMostrar");
            break;

        case "aumento":
            titulo.innerHTML = "Aumentar un número";
            subtitulo.innerHTML = "Sumale un porcentaje a un valor";
            label1.innerHTML = "Número:";
            label2.innerHTML = "se le suma:";
            a.placeholder = "Número...";
            b.placeholder = "Porcentaje %...";
            span2.classList.remove("noMostrar");
            break;

        case "disminucion":
            titulo.innerHTML = "Dsiminuir un número";
            subtitulo.innerHTML = "Restale un porcentaje a un valor";
            label1.innerHTML = "Número:";
            label2.innerHTML = "se le resta:";
            a.placeholder = "Número...";
            b.placeholder = "Porcentaje %...";
            span2.classList.remove("noMostrar");
            break;

        case "diferencia":
            titulo.innerHTML = "Cambio porcentual";
            subtitulo.innerHTML = "Calculá cuánto aumentó o disminuyó un valor";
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
                formula: [
                    "Parte = (Porcentaje / 100) × Número"
                ],

                pasos: [
                    `Queremos calcular el ${a.value}% de ${b.value}.`,
                    `${a.value}% significa ${a.value} de cada 100 partes, por eso dividimos ${a.value} entre 100.`,
                    `${a.value} / 100 = ${Number(a.value) / 100}.`,
                    `Ahora multiplicamos ese valor por ${b.value} para obtener el ${a.value}% del número.`,
                    `${Number(a.value) / 100} × ${b.value} = ${resultado.value}.`,
                    `Resultado final: ${resultado.value}.`
                ],

                interpretacion: [
                    `El ${100}% de ${b.value} representa el número completo.`,
                    `El 1% de ${b.value} vale ${Number(b.value) / 100}.`,
                    `Si tomamos ${a.value} veces un 1%, obtenemos ${resultado.value}.`,
                    `Por lo tanto, el ${a.value}% de ${b.value} es ${resultado.value}.`
                ],
                extras: [
                    `El número de referencia es ${b.value}, que representa el 100%.`,
                    `El 1% de ${b.value} vale ${Number(b.value) / 100}.`,
                    `El ${a.value}% representa ${resultado.value} de ${b.value}.`,
                    `Para comprobar el resultado, podemos calcular ${resultado.value} / ${b.value} × 100 = ${resultado.value / Number(b.value) * 100}%.`,
                    `La fórmula equivalente es (${b.value} × ${a.value}) / 100.`
                ]
            }
            break;

        case "porcentajeEs":
            resultado.value = (Number(a.value) / Number(b.value)) * 100;
            desarrollo = {
                formula: [
                    "Porcentaje = (Número A / Número B) × 100"
                ],

                pasos: [
                    `Queremos saber qué porcentaje representa ${a.value} respecto de ${b.value}.`,
                    `Primero dividimos ${a.value} entre ${b.value} para comparar ambos números.`,
                    `${a.value} / ${b.value} = ${Number(a.value) / Number(b.value)}.`,
                    `El resultado ${Number(a.value) / Number(b.value)} indica qué parte de ${b.value} representa ${a.value}.`,
                    `Multiplicamos esa proporción por 100 para expresarla como porcentaje.`,
                    `${Number(a.value) / Number(b.value)} × 100 = ${resultado.value}%.`,
                    `Resultado final: ${resultado.value}%.`
                ],

                interpretacion: [
                    `${b.value} representa el 100%, porque es el número que estamos tomando como referencia.`,
                    `Al dividir ${a.value} entre ${b.value}, averiguamos qué parte del número de referencia representa ${a.value}.`,
                    `La división da como resultado ${Number(a.value) / Number(b.value)}.`,
                    `Al multiplicar por 100, convertimos esa proporción en porcentaje.`,
                    `Por lo tanto, ${a.value} representa el ${resultado.value}% de ${b.value}.`
                ],

                extras: [
                    `Si el resultado es 100%, significa que ${a.value} y ${b.value} son iguales.`,
                    resultado.value < 100
                        ? `Como el resultado es menor que 100%, ${a.value} es menor que ${b.value}.`
                        : resultado.value > 100
                            ? `Como el resultado es mayor que 100%, ${a.value} es mayor que ${b.value}.`
                            : `Como el resultado es 100%, ambos números son iguales.`,
                    `El segundo número (${b.value}), que usamos como referencia, representa el 100%.`
                ]
            }
            break;

        case "aumento":
            resultado.value = Number(a.value) + ((Number(a.value) /100) * Number(b.value));
            desarrollo = {
                formula: [
                    "Resultado = Número + (Número × Porcentaje / 100)"
                ],

                pasos: [
                    `Tenemos un número original de ${a.value} y queremos aumentarlo un ${b.value}%.`,
                    `Primero necesitamos averiguar cuánto representa el ${b.value}% de ${a.value}.`,
                    `Para hacerlo, calculamos el 1% dividiendo ${a.value} entre 100.`,
                    `${a.value} / 100 = ${Number(a.value) / 100}.`,
                    `Ahora multiplicamos el valor del 1% por ${b.value} para obtener el ${b.value}%.`,
                    `${Number(a.value) / 100} × ${b.value} = ${((Number(a.value) / 100) * Number(b.value))}.`,
                    `El aumento es de ${((Number(a.value) / 100) * Number(b.value))}.`,
                    `Como queremos aumentar el número, sumamos ese aumento al valor original.`,
                    `${a.value} + ${((Number(a.value) / 100) * Number(b.value))} = ${resultado.value}.`,
                    `Resultado final: ${resultado.value}.`
                ],

                interpretacion: [
                    `El ${100}% de ${a.value} es ${a.value}, es decir, el número completo.`,
                    `El 1% de ${a.value} vale ${Number(a.value) / 100}.`,
                    `Al tomar ${b.value} de esas partes del 1%, obtenemos un aumento de ${((Number(a.value) / 100) * Number(b.value))}.`,
                    `Como se trata de un aumento, ese valor se agrega al número original.`,
                    `Por eso, después de aumentar ${a.value} un ${b.value}%, obtenemos ${resultado.value}.`
                ],

                extras: [
                    `Número original: ${a.value}.`,
                    `Porcentaje de aumento: ${b.value}%.`,
                    `Cantidad que se agregó: ${((Number(a.value) / 100) * Number(b.value))}.`,
                    `Nuevo valor después del aumento: ${resultado.value}.`,
                    `Un aumento del 0% no modifica el número original.`
                ]
            }
            break;

        case "disminucion":
            resultado.value = Number(a.value) - ((Number(a.value) /100) * Number(b.value));
            desarrollo = {
                formula: [
                    "Resultado = Número - (Número × Porcentaje / 100)"
                ],

                pasos: [
                    `Tenemos un número original de ${a.value} y queremos disminuirlo un ${b.value}%.`,
                    `Primero necesitamos averiguar cuánto representa el ${b.value}% de ${a.value}.`,
                    `Para hacerlo, calculamos el 1% dividiendo ${a.value} entre 100.`,
                    `${a.value} / 100 = ${Number(a.value) / 100}.`,
                    `Ahora multiplicamos el valor del 1% por ${b.value} para obtener el ${b.value}%.`,
                    `${Number(a.value) / 100} × ${b.value} = ${((Number(a.value) / 100) * Number(b.value))}.`,
                    `La disminución es de ${((Number(a.value) / 100) * Number(b.value))}.`,
                    `Como queremos disminuir el número, restamos esa cantidad al valor original.`,
                    `${a.value} - ${((Number(a.value) / 100) * Number(b.value))} = ${resultado.value}.`,
                    `Resultado final: ${resultado.value}.`
                ],

                interpretacion: [
                    `El ${100}% de ${a.value} es ${a.value}, es decir, el número completo.`,
                    `El 1% de ${a.value} vale ${Number(a.value) / 100}.`,
                    `Al tomar ${b.value} de esas partes del 1%, obtenemos una disminución de ${((Number(a.value) / 100) * Number(b.value))}.`,
                    `Como se trata de una disminución, esa cantidad se quita del número original.`,
                    `Por eso, después de disminuir ${a.value} un ${b.value}%, obtenemos ${resultado.value}.`
                ],

                extras: [
                    `Número original: ${a.value}.`,
                    `Porcentaje de disminución: ${b.value}%.`,
                    `Cantidad que se quitó: ${((Number(a.value) / 100) * Number(b.value))}.`,
                    `Nuevo valor después de la disminución: ${resultado.value}.`,
                    `Una disminución del 0% no modifica el número original.`
                ]
            }
            break;

        case "diferencia":
            resultado.value = ((Number(b.value) - Number(a.value)) / Number(a.value)) * 100;
            desarrollo = {
                formula: [
                    "Cambio porcentual = [(Valor final - Valor inicial) / Valor inicial] × 100"
                ],

                pasos: [
                    `El valor inicial es ${a.value} y el valor final es ${b.value}.`,
                    `Primero calculamos cuánto cambió el valor: ${b.value} - ${a.value} = ${Number(b.value) - Number(a.value)}.`,
                    `Ahora comparamos ese cambio con el valor inicial: ${Number(b.value) - Number(a.value)} / ${a.value} = ${(Number(b.value) - Number(a.value)) / Number(a.value)}.`,
                    `Esto nos indica qué parte del valor inicial representa el cambio.`,
                    `Multiplicamos por 100 para convertir esa proporción en porcentaje.`,
                    `${(Number(b.value) - Number(a.value)) / Number(a.value)} × 100 = ${resultado.value}%.`,
                    `Resultado final: ${resultado.value}%.`
                ],

                interpretacion: [
                    `El valor pasó de ${a.value} a ${b.value}.`,
                    `El cambio fue de ${Number(b.value) - Number(a.value)}.`,
                    `Ese cambio representa el ${resultado.value}% del valor inicial.`,
                    resultado.value > 0
                        ? `Como el porcentaje es positivo, hubo un aumento.`
                        : resultado.value < 0
                            ? `Como el porcentaje es negativo, hubo una disminución.`
                            : `Como el porcentaje es 0%, no hubo ningún cambio.`,
                    `Por lo tanto, el cambio porcentual fue del ${resultado.value}%.`
                ],
                extras: [
                    `Cambio absoluto: ${Number(b.value) - Number(a.value)}.`,
                    `Cambio porcentual: ${resultado.value}%.`,
                    `El cambio porcentual siempre toma como referencia el valor inicial (${a.value}).`,
                    resultado.value > 0
                        ? `El resultado es positivo, por lo tanto el valor aumentó.`
                        : resultado.value < 0
                            ? `El resultado es negativo, por lo tanto el valor disminuyó.`
                            : `El resultado es 0%, por lo tanto no hubo ningún cambio.`,
                    `Importante: ${Number(b.value) - Number(a.value)} es cuánto cambió el valor, mientras que ${resultado.value}% indica cuánto representa ese cambio respecto del valor inicial.`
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