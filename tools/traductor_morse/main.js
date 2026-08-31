globalThis.toolId = 5;

const traducir = document.getElementById("traducir");
const mode = document.getElementById("modo");
const copy = document.getElementById("copy");
const downloadBtn = document.getElementById("download");
const playBtn = document.getElementById("play");
const area1 = document.getElementById("area1");
const area2 = document.getElementById("area2");
const area3 = document.getElementById("area3");

const sliderVel = document.getElementById("velocidad");
const sliderFrec = document.getElementById("frecuencia");

const valorVel = document.getElementById("valorVelocidad");
const valorFrec = document.getElementById("valorFrecuencia");

const morse = {
    "A": ".-",
    "B": "-...",
    "C": "-.-.",
    "D": "-..",
    "E": ".",
    "F": "..-.",
    "G": "--.",
    "H": "----",
    "I": "..",
    "J": ".---",
    "K": "-.-",
    "L": ".-..",
    "M": "--",
    "N": "-.",
    "O": "---",
    "P": ".--.",
    "Q": "-.--",
    "R": ".-.",
    "S": "...",
    "T": "-",
    "U": "..-",
    "V": "...-",
    "W": ".--",
    "X": "-..-",
    "Y": "-.--",
    "Z": "--..",
    "0": "-----",
    "1": ".----",
    "2": "..---",
    "3": "...--",
    "4": "....-",
    "5": ".....",
    "6": "-....",
    "7": "--...",
    "8": "---..",
    "9": "----.",
    ".": ".-.-.-",
    ",": "--..--",
    "?": "..--..",
    "!": "-.-.--",
    ":": "---...",
    ";": "-.-.-.",
    "(": "-.--.",
    ")": "-.--.-",
    "'": ".----.",
    '"': ".-..-.",
    "/": "-..-.",
    "-": "-....-",
    "+": ".-.-.",
    "=": "-...-",
    "@": ".--.-.",
    "&": ".-...",
};

const texto = {};
for (const l in morse){
    texto[morse[l]] = l;
}

/* ===========================
   TRADUCIR
=========================== */
function traducirTxt(texto){
    const t = texto.toUpperCase();
    let r = "";
    for(const l of t){
        if (l == " "){
            r += "/ ";
        }else{
            r += morse[l] + " ";
        }
    }
    area2.value = r;
}

function traducirMorse(morse){
    const m = morse.split(" ");
    let r = "";
    for(const l of m){
        if (l == "/"){
            r += " ";
        }else if (l){
            r += texto[l];
        }
    }
    area2.value = r;
}

/* ===========================
   GENERAR AUDIO
=========================== */
const audio = new AudioContext();
let frecuencia = 700;
let velocidad = 100;

function beep(ms){
    return new Promise(resolve=>{
        const osc = audio.createOscillator();
        const gain = audio.createGain();

        osc.frequency.value = frecuencia;

        osc.connect(gain);
        gain.connect(audio.destination);

        osc.start();

        setTimeout(()=>{
            osc.stop();
            resolve();
        },ms);
    });
}

function sleep(ms){
    return new Promise(resolve=>{
        setTimeout(resolve,ms);
    });
}

async function reproducir(codigo){
    for(const simbolo of codigo){

        if(simbolo == "."){
            await beep(velocidad);
        }

        if(simbolo == "-"){
            await beep(velocidad * 3);
        }

        if(simbolo == " "){
            await sleep(velocidad * 3);
        }

        if(simbolo == "/"){
            await sleep(velocidad * 7);
        }

        await sleep(velocidad);
    }
}


/* ===========================
   GENERAR ARCHIVO DE AUDIO
=========================== */
const SAMPLE_RATE = 44100;
const samples = [];

function prepararAudio(codigo){
    samples.length = 0;
    for(const simbolo of codigo){
        if(simbolo == "."){
            addBeep(velocidad);
        }

        if(simbolo == "-"){
            addBeep(velocidad * 3);
        }

        if(simbolo == " "){
            addSilence(velocidad * 3);
        }

        if(simbolo == "/"){
            addSilence(velocidad * 7);
        }

        addSilence(velocidad);
    }
}

function addBeep(duration, frequency = frecuencia){
    const totalSamples = Math.floor((duration / 1000) * SAMPLE_RATE);

    for(let i = 0; i < totalSamples; i++){
        const time = i / SAMPLE_RATE;

        // volumen = 0.4 para no saturar
        samples.push(
            Math.sin(2 * Math.PI * frequency * time) * 0.4
        );
    }
}

function addSilence(duration){
    const totalSamples = Math.floor((duration / 1000) * SAMPLE_RATE);
    for(let i = 0; i < totalSamples; i++){
        samples.push(0);
    }
}

function downloadAudio(codigo){
    prepararAudio(codigo);
    const numSamples = samples.length;
    const buffer = new ArrayBuffer(44 + numSamples * 2);
    const view = new DataView(buffer);

    function writeString(offset, string){
        for(let i = 0; i < string.length; i++){
            view.setUint8(offset + i, string.charCodeAt(i));
        }
    }

    writeString(0, "RIFF");
    view.setUint32(4, 36 + numSamples * 2, true);
    writeString(8, "WAVE");
    writeString(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, SAMPLE_RATE, true);
    view.setUint32(28, SAMPLE_RATE * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeString(36, "data");
    view.setUint32(40, numSamples * 2, true);

    let offset = 44;

    for(const s of samples){
        const value = Math.max(-1, Math.min(1, s));
        view.setInt16(
            offset,
            value * 32767,
            true
        );

        offset += 2;
    }

    const blob = new Blob(
        [buffer],
        { type: "audio/wav" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `LichiTools-Morse.wav`;
    link.click();

    URL.revokeObjectURL(url);
}



/* ===========================
   FUNCIONES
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

traducir.addEventListener("click", () => {
    if (modo.value == "txtToMorse"){
        traducirTxt(area1.value);
    } else {
        traducirMorse(area1.value);
    }
});

playBtn.addEventListener("click", () => {
    reproducir(area3.value);
});

downloadBtn.addEventListener("click", () => {
    downloadAudio(area3.value);
});

sliderVel.addEventListener("input", () => {
    valorVel.textContent = "Velocidad: " + sliderVel.value + "WPM";
    velocidad = 1200 / sliderVel.value;
});

sliderFrec.addEventListener("input", () => {
    valorFrec.textContent = "Frecuencia: " + sliderFrec.value + "Hz";
    frecuencia = sliderFrec.value;
});