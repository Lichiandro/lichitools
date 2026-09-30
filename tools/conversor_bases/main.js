globalThis.toolId = 3;

const entrada = document.getElementById("entrada");
const salida = document.getElementById("salida");

const entradaSelect = document.getElementById("entradaSelect");
const salidaSelect = document.getElementById("salidaSelect");

const convertir = document.getElementById("convertir");
const invertir = document.getElementById("invertir");

const embed = document.querySelector(".embed");

const simbolos = [
    "0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
    "A", "B", "C", "D", "E", "F",
    "G", "H", "I", "J", "K", "L", "M", "N", "O", "P",
    "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z",
    "a", "b", "c", "d", "e", "f",
    "g", "h", "i", "j", "k", "l", "m", "n", "o", "p",
    "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"
];

let tabla = "";


function pasarADecimal(num, baseEntrada){
    let decimal = 0;
    const code = num.toString().split("");

    tabla = `<h1>Pasar de base ${baseEntrada} a base 10:</h1> <table><tr> <th>Dígitos de ${num}</th> <th>Operación</th> <th>Resultado</th>`;
    code.forEach((n, i) => {
        tabla += `<tr> <td>${n}</td> <td>${simbolos.indexOf(n)} x ${baseEntrada}^${code.length - (i + 1)}</td> <td>${simbolos.indexOf(n) * (baseEntrada ** (code.length - (i + 1)))}</td></tr>`;
        
        decimal = (decimal * baseEntrada) + simbolos.indexOf(n);
    });

    tabla += `<tr> <th>Suma final</th> <td colspan="2">${decimal}</td> </tr> </table>`;
    return decimal;
}

function pasarDesdeDecimal(num, baseSalida){
    let decimal = Number(num);
    let resultado = "";

    tabla += `<h1>Pasar de base 10 a base ${baseSalida}:</h1> <table><tr> <th>Operación</th> <th>Resultado</th> <th>Resto</th> </tr>`;

    while (decimal > 0){
        const resto = decimal % baseSalida;

        resultado = simbolos[resto] + "" + resultado;

        tabla += `<tr> <td>${decimal} / ${baseSalida}</td> <td>${Math.floor(decimal / baseSalida)}</td> <td>${resto}</td> </tr>`;
        decimal = Math.floor(decimal / baseSalida);
    }

    tabla += `<tr> <th colspan="2">Resultado en base ${baseSalida}</th> <td>${resultado}</td> </tr> </table>`
    return resultado;
}

function convertirBase(num, baseEntrada, baseSalida){
    switch (true){
        case baseEntrada == baseSalida:
            salida.value = entrada.value;
            embed.innerHTML = "<h2>Son la misma base...</h2>";
            embed.style.display = "block";
            break;

        case num == "0":
            salida.value = "Mejor otro número...";
            embed.innerHTML = "<h2>El cero es siempre cero...</h2>";
            embed.style.display = "block";
            break;
        
        case num == "1":
            salida.value = "Mejor otro número...";
            embed.innerHTML = "<h2>El uno es siempre uno...</h2>";
            embed.style.display = "block";
            break;

        case baseEntrada == 10:
            salida.value = pasarDesdeDecimal(
                    num,
                    baseSalida
                );

            embed.innerHTML = tabla;
            embed.style.display = "block";
            break;

        case baseSalida == 10:
            salida.value = pasarADecimal(num, baseEntrada);

            embed.innerHTML = tabla;
            embed.style.display = "block";
            break;

        default:
            salida.value = pasarDesdeDecimal(
                    pasarADecimal(num, baseEntrada),
                    baseSalida
                );

            embed.innerHTML = tabla;
            embed.style.display = "block";
            break;
    }

    tabla = "";
}


convertir.addEventListener("click", () => {
    convertirBase(entrada.value, entradaSelect.value, salidaSelect.value);
})

entrada.addEventListener("input", (e) => {
    const disp = simbolos.slice(0, entradaSelect.value);
    const validarEntrada = new RegExp(`[^${disp.join('')}]`, 'g');

    e.target.value = e.target.value.replace(validarEntrada, '');
})

entradaSelect.addEventListener("change", () => {
    entrada.value = "";
    salida.value = "";
})

invertir.addEventListener("click", () => {
    const input = salida.value;
    const select = salidaSelect.value;

    salida.value = entrada.value;
    entrada.value = input;

    salidaSelect.value = entradaSelect.value;
    entradaSelect.value = select;
})


for (let i = 2; i <= 62; i++) {
    const opcionEntrada = document.createElement("option");
    opcionEntrada.value = i;
    opcionEntrada.textContent = `Base ${i}`;

    const opcionSalida = opcionEntrada.cloneNode(true);

    entradaSelect.appendChild(opcionEntrada);
    salidaSelect.appendChild(opcionSalida);
}