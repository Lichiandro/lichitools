globalThis.toolId = 8;

const convertir = document.getElementById("convertir");
const entrada = document.getElementById("entrada");
const salida = document.getElementById("salida");

const entradaLabel = document.getElementById("entradaLabel");
const salidaLabel = document.getElementById("salidaLabel");

const copy = document.getElementById("copy");

let modoConversor = true;
const modo = document.getElementById("modo");

const experimental = document.getElementById("experimental");

modo.addEventListener("click", () => {
    modoConversor = !modoConversor;

    if (modoConversor){   
        entrada.placeholder = "número decimal...";
        entrada.type = "number";
        entradaLabel.textContent = "Número en decimal:";

        salida.placeholder = "número romano...";
        salidaLabel.textContent = "Número en romano:";

    } else {
        entrada.placeholder = "número romano...";
        entrada.type = "text";
        entradaLabel.textContent = "Número en romano:";

        salida.placeholder = "número decimal...";
        salidaLabel.textContent = "Número en decimal:";
    }

    entrada.value = salida.value;

    salida.style.color = "var(--color-textarea-texto)";
    if (modoConversor){   
        convertirDecimal(entrada.value);

    } else {
        if (!experimental.checked){
            if (validar(entrada.value)){
                convertirRomano(entrada.value);
            } else {
                salida.style.color = "#f00";
                salida.value = "Número romano inválido";
            }
        } else {
            convertirRomano(entrada.value);
        }
    }
})

entrada.addEventListener("input", (e) => {
    if (modoConversor){
        if (!experimental.checked){
            if (entrada.value < 1){
                entrada.value = 1;
            } else if (entrada.value > 3999){
                entrada.value = 3999;
            }

        }

    } else {
        e.target.value = e.target.value.toUpperCase().replace(/[^IVXLCDM]/g, '');
        
        if(entrada.value == ""){
            entrada.value = "I";
        }
    }

    salida.style.color = "var(--color-textarea-texto)";
    if (modoConversor){   
        convertirDecimal(entrada.value);

    } else {
        if (!experimental.checked){
            if (validar(entrada.value)){
                convertirRomano(entrada.value);
            } else {
                salida.style.color = "#f00";
                salida.value = "Número romano inválido";
            }
        } else {
            convertirRomano(entrada.value);
        }
    }
})

experimental.addEventListener("click", () => {
    salida.style.color = "var(--color-textarea-texto)";
    if (modoConversor){   
        convertirDecimal(entrada.value);

    } else {
        if (!experimental.checked){
            if (validar(entrada.value)){
                convertirRomano(entrada.value);
            } else {
                salida.style.color = "#f00";
                salida.value = "Número romano inválido";
            }
        } else {
            convertirRomano(entrada.value);
        }
    }
})

const romanos = {
    "I": 1,
    "V": 5,
    "X": 10,
    "L": 50,
    "C": 100,
    "D": 500,
    "M": 1000
}

const decimales = {
    "": "",
    0: "",
    1: "I",
    2: "II",
    3: "III",
    4: "IV",
    5: "V",
    6: "VI",
    7: "VII",
    8: "VIII",
    9: "IX",
    10: "X",
    20: "XX",
    30: "XXX",
    40: "XL",
    50: "L",
    60: "LX",
    70: "LXX",
    80: "LXXX",
    90: "XC",
    100: "C",
    200: "CC",
    300: "CCC",
    400: "CD",
    500: "D",
    600: "DC",
    700: "DCC",
    800: "DCCC",
    900: "CM",
    1000: "M",
    2000: "MM",
    3000: "MMM"
}

function convertirDecimal(input){
    const mil = Math.floor(input / 1000) * 1000;
    const centenas = Math.floor((input % 1000) / 100) * 100;
    const decenas = Math.floor((input % 100) / 10) * 10;
    const unidades = input % 10;

    const num = [mil, centenas, decenas, unidades];

    let parte = "";

    num.forEach(n => {
        parte += decimales[n];
    })

    const milesTh = document.getElementById("miles");
    const centenasTh = document.getElementById("centenas");
    const decenasTh = document.getElementById("decenas");
    const unidadesTh = document.getElementById("unidades");
    milesTh.textContent = mil;
    centenasTh.textContent = centenas;
    decenasTh.textContent = decenas;
    unidadesTh.textContent = unidades;

    const milesRom = document.getElementById("milesRom");
    const centenasRom = document.getElementById("centenasRom");
    const decenasRom = document.getElementById("decenasRom");
    const unidadesRom = document.getElementById("unidadesRom");
    milesRom.textContent = decimales[mil] == "" ? "-" : decimales[mil];
    centenasRom.textContent = decimales[centenas] == "" ? "-" : decimales[centenas];
    decenasRom.textContent = decimales[decenas] == "" ? "-" : decimales[decenas];
    unidadesRom.textContent = decimales[unidades] == "" ? "-" : decimales[unidades];

    const final = document.getElementById("finalRom");
    final.textContent = parte;

    salida.value = parte;
}

function convertirRomano(input){
    let anterior = 0;
    let suma = 0;
    let total = 0;

    String(input.toUpperCase()).split("").forEach(n => {
        const actual = romanos[n];

        if (anterior < actual && !(anterior == 0)){
            suma = actual - anterior;
            total += suma;
            suma = 0;
        }

        if (anterior == actual || anterior == 0){
            suma += actual;
        }

        if (anterior > actual){
            total += suma;
            suma = actual;
        }

        anterior = romanos[n];
    })  
    
    total += suma;

    const mil = Math.floor(total / 1000) * 1000;
    const centenas = Math.floor((total % 1000) / 100) * 100;
    const decenas = Math.floor((total % 100) / 10) * 10;
    const unidades = total % 10;

    document.getElementById("miles").textContent = mil;
    document.getElementById("centenas").textContent = centenas;
    document.getElementById("decenas").textContent = decenas;
    document.getElementById("unidades").textContent = unidades;

    document.getElementById("milesRom").textContent = decimales[mil] == "" ? "-" : decimales[mil];
    document.getElementById("centenasRom").textContent = decimales[centenas] == "" ? "-" : decimales[centenas];
    document.getElementById("decenasRom").textContent = decimales[decenas] == "" ? "-" : decimales[decenas];
    document.getElementById("unidadesRom").textContent = decimales[unidades] == "" ? "-" : decimales[unidades];

    document.getElementById("finalRom").textContent = input;

    salida.value = total;
}

function validar(input){
    const romano = String(input).toUpperCase();

    return /^(M{0,3})(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/.test(romano);
}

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
    copiarTexto(salida.value);
});