globalThis.toolId = 6;

const preset = document.getElementById("preset");

function random(array){
    return array[Math.floor(Math.random() * array.length)];
}

function randomNum(min, max) {
    return Math.random() * (max - min) + min;
}

const diccionarios = {
    fantastico:{
        estructuras: [
            {s:"CV", p: 0.6},
            {s:"CCV", p: 0.15},
            {s:"CVC", p: 0.2},
            {s:"S", p: 0.05}
        ],

        vocales: [
            "a", "e", "i", "o", "u",
            "ia", "ie", "io", "iu",
            "ai", "ae", "ei", "eo",
            "oi", "ou",
            "ua", "ue", "ui", "uo",
            "ia", "ia"
        ],

        consonantes: [
            "d", "f",
            "k", "l", "m",
            "n", "p", "r", "s",
            "t", "v", "w", "y"
        ],

        dobles: [
            "dr", "fr", "kr", "tr",
            "br", "gr", "pr",
            "fl", "pl", "cl",
            "st", "sk", "sw", "vr"
        ],

        cvc: [
            "kan", "kin", "kun", "ken", "kon",
            "san", "shin", "sun", "sen", "son",
            "tan", "tin", "tun", "ten", "ton",
            "nan", "nin", "nun", "nen", "non",
            "han", "hin", "hun", "hen", "hon",
            "man", "min", "mun", "men", "mon",
            "ran", "rin", "run", "ren", "ron"
        ],

        silabas: [
            "ael", "aer", "eil", "eir", "iael", "iel",
            "ara", "eri", "iri", "ora", "uru",
            "thal", "thel", "thir", "thar",
            "ryn", "ryl", "rien", "riel",
            "vael", "vel", "vyr", "vian",
            "kael", "kair", "kaer",
            "laer", "leir", "lior",
            "maer", "meir", "myr",
            "nael", "neir",
            "syl", "syr", "siel",
            "fael", "feir",
            "drae", "drei", "dria",
            "aura", "eira", "oria"
        ],

        iniciales: [
            "da", "de", "di", "do", "du",
            "ka", "ke", "ki", "ko", "ku",
            "la", "le", "li", "lo", "lu",
            "ma", "me", "mi", "mo", "mu",
            "na", "ne", "ni", "no", "nu",
            "ra", "re", "ri", "ro", "ru",
            "sa", "se", "si", "so", "su",
            "ta", "te", "ti", "to", "tu",
            "va", "ve", "vi", "vo", "vu",

            "dra", "dre", "dri", "dro", "dru",
            "fra", "fre", "fri", "fro", "fru",
            "tra", "tre", "tri", "tro", "tru",

            "gra", "gre", "gri", "gro", "gru",
            "kra", "kre", "kri", "kro", "kru",
            "pra", "pre", "pri", "pro", "pru",

            "ala", "ale", "ali", "alo", "alu",
            "ela", "ele", "eli", "elo", "elu",
            "ila", "ile", "ili", "ilo", "ilu",
            "ora", "ore", "ori", "oro", "oru",
            "ula", "ule", "uli", "ulo", "ulu",

            "ael", "aer",
            "aria", "eria", "iria", "oria", "uria",
            "elia", "ilia", "olia", "ulia",

            "drae", "drei",
            "lae", "lei",
            "rae", "rei",
            "vae", "vei"
        ],

        finales: [
            "an", "en", "in", "on", "un",
            "ar", "er", "ir", "or", "ur",
            "al", "el", "il", "ol", "ul",

            "lan", "len", "lin", "lon", "lun",
            "lar", "ler", "lir", "lor", "lur",

            "man", "men", "min", "mon", "mun",
            "mar", "mer", "mir", "mor", "mur",

            "nal", "nel", "nil", "nol", "nul",
            "ran", "ren", "rin", "ron", "run",
            "ral", "rel", "ril", "rol", "rul",

            "san", "sen", "sin", "son", "sun",
            "sal", "sel", "sil", "sol", "sul",

            "des", "der", "del", "den",
            "les", "ler", "len",
            "mes", "mer", "men",
            "nes", "ner", "nen",
            "res", "rer", "ren",
            "ses", "ser", "sen",
            "tes", "ter", "ten",

            "ria", "rio", "riah",
            "lia", "lio", "liah",
            "nia", "nio", "niah",
            "mia", "mio", "miah",
            "sia", "sio", "siah",

            "ram", "rem", "rim", "rom", "rum",
            "rian", "rien", "rion",
            "riam",

            "ael", "aer",
            "iel", "ier",
            "oel", "oer",

            "vael", "vel",
            "rael", "riel",

            "ndro", "ndra",
            "vian", "vien", "vion",

            "thar", "ther", "thir",
            "zian", "zier", "zion",

            "wyn", "wen",
            "ryn", "ren",
            "ryl", "riel",

            "mund", "mond",
            "wald", "ward",
            "helm"
        ]
    },

    japones: {
        estructuras: [
            {s:"CV", p: 0.75},
            {s:"CCV", p: 0.05},
            {s:"CVC", p: 0.15},
            {s:"S", p: 0.05}
        ],

        vocales: [
            "a", "i", "u", "e", "o"
        ],

        consonantes: [
            "k", "g", "s",
            "z", "t", "d",
            "n", "h", "f",
            "b", "p", "m", "y", "r",
        ],

        dobles: [
            "ky", "gy", "sh", "ch", "ny",
            "hy", "by", "py", "my", "ry"
        ],

    cvc: [
        "kan", "kin", "kun", "ken", "kon",
        "san", "shin", "sun", "sen", "son",
        "tan", "tin", "tun", "ten", "ton",
        "nan", "nin", "nun", "nen", "non",
        "han", "hin", "hun", "hen", "hon",
        "man", "min", "mun", "men", "mon",
        "ran", "rin", "run", "ren", "ron"
    ],

        silabas: [
            "shi", "chi", "tsu",
            "fu", "ji",
            "kya", "kyu", "kyo",
            "gya", "gyu", "gyo",
            "sha", "shu", "sho",
            "ja", "ju", "jo",
            "cha", "chu", "cho",
            "nya", "nyu", "nyo",
            "hya", "hyu", "hyo",
            "bya", "byu", "byo",
            "pya", "pyu", "pyo",
            "mya", "myu", "myo",
            "rya", "ryu", "ryo"
        ],

        iniciales: [
            "ka", "ki", "ku", "ke", "ko",
            "sa", "shi", "su", "se", "so",
            "za", "ji", "zu", "ze", "zo",
            "ta", "chi", "tsu", "te", "to",
            "da", "de", "do",
            "na", "ni", "nu", "ne", "no",
            "ha", "hi", "fu", "he", "ho",
            "ya", "yu", "yo",
            "ra", "ri", "ru", "re", "ro",
            "wa", "wo",
            "kya", "kyu", "kyo",
            "gya", "gyu", "gyo",
            "sha", "shu", "sho",
            "ja", "ju", "jo",
            "cha", "chu", "cho",
            "nya", "nyu", "nyo",
            "hya", "hyu", "hyo",
            "rya", "ryu", "ryo"
        ],

        finales: [
            "ka", "ki", "ku", "ke", "ko",
            "ga", "gi", "gu", "ge", "go",
            "sa", "shi", "su", "se", "so",
            "za", "ji", "zu", "ze", "zo",
            "ta", "chi", "tsu", "te", "to",
            "da", "de", "do",
            "na", "ni", "nu", "ne", "no",
            "ha", "hi", "fu", "he", "ho",
            "ba", "bi", "bu", "be", "bo",
            "pa", "pi", "pu", "pe", "po",
            "ma", "mi", "mu", "me", "mo",
            "ya", "yu", "yo",
            "ra", "ri", "ru", "re", "ro",
            "aki", "ami", "aya",
            "emi", "eri", "eiko",
            "ika", "iko",
            "ina", "ino",
            "kae", "kao",
            "mai", "mio",
            "nao", "aki", "rei"
        ]
    },

    medieval: {
        estructuras: [
            {s:"CV", p:0.55},
            {s:"CCV", p:0.20},
            {s:"CVC", p:0.15},
            {s:"S", p:0.10}
        ],

        vocales: [
            "a", "e", "i", "o", "u",
            "ae", "ai", "au",
            "ea", "ei", "eo",
            "ia", "ie", "io",
            "oa", "oe",
            "ua", "ue", "ui"
        ],

        consonantes: [
            "b", "c", "d", "f", "g",
            "h", "k", "l", "m", "n",
            "p", "r", "s", "t",
            "v", "w"
        ],

        dobles: [
            "ch", "sh",
            "th",
            "dr", "fr", "gr",
            "kr", "pr", "tr",
            "br"
        ],

        cvc: [
            "bal", "bel", "bol",
            "dar", "der", "dor",
            "fal", "fer", "fir",
            "gal", "gel", "gor",
            "kal", "kel", "kor",
            "lam", "lem", "lor",
            "mar", "mer", "mor",
            "nal", "nel", "nor",
            "ral", "rel", "ror",
            "sal", "sel", "sor",
            "tal", "tel", "tor",
            "val", "vel", "vor",

            "dan", "den", "don",
            "gan", "gen", "gon",
            "kan", "ken", "kon",
            "lan", "len", "lon",
            "ran", "ren", "ron",

            "bas", "bes", "bos",
            "das", "des", "dos",
            "fas", "fes", "fos",
            "gas", "ges", "gos",
            "kas", "kes", "kos",
            "las", "les", "los",
            "mas", "mes", "mos",
            "nas", "nes", "nos",
            "ras", "res", "ros",
            "tas", "tes", "tos"
        ],

        silabas: [
            "ber", "bel",
            "der", "del",
            "fer", "fel",
            "gar", "gal",
            "ger", "gel",
            "kar", "kel",
            "mer", "mel",
            "per", "pel",
            "ver", "vel",

            "bard", "bren",
            "dren", "dran",
            "fran", "fren",
            "gran", "gren",
            "kren", "kran",
            "pren", "pran",
            "tren", "tran",

            "elor", "elan",
            "erian", "erion",
            "ilar", "ilen",
            "orin", "oran",
            "urel", "uran",

            "dan", "den", "din",
            "lan", "len", "lin",
            "man", "men", "min",
            "ran", "ren", "rin",
            "san", "sen", "sin",
            "tan", "ten", "tin",

            "ric", "rik",
            "mund", "mond",
            "gard", "wald",
            "ward",
            "bert"
        ],


        iniciales: [
            "al", "ar", "el", "er",
            "il", "or", "ur",

            "ba", "be", "bi", "bo", "bu",
            "ca", "ce", "ci", "co", "cu",
            "da", "de", "di", "do", "du",
            "fa", "fe", "fi", "fo", "fu",
            "ga", "ge", "gi", "go", "gu",
            "ha", "he", "hi", "ho", "hu",
            "ka", "ke", "ki", "ko", "ku",
            "la", "le", "li", "lo", "lu",
            "ma", "me", "mi", "mo", "mu",
            "na", "ne", "ni", "no", "nu",
            "pa", "pe", "pi", "po", "pu",
            "ra", "re", "ri", "ro", "ru",
            "sa", "se", "si", "so", "su",
            "ta", "te", "ti", "to", "tu",
            "va", "ve", "vi", "vo", "vu",

            "bra", "bre", "bri", "bro", "bru",
            "dra", "dre", "dri", "dro", "dru",
            "fra", "fre", "fri", "fro", "fru",
            "gra", "gre", "gri", "gro", "gru",
            "kra", "kre", "kri", "kro", "kru",
            "pra", "pre", "pri", "pro", "pru",
            "tra", "tre", "tri", "tro", "tru",

            "the", "tha", "thi",
            "sha", "she", "shi",

            "ael", "aer",
            "ela", "eli", "elo",
            "era", "eri", "ero",
            "ira", "iri", "iro",
            "ora", "ori", "oro",
            "ura", "uri", "uro"
        ],

        finales: [
            "an", "en", "in", "on", "un",
            "ar", "er", "ir", "or", "ur",
            "al", "el", "il", "ol", "ul",

            "and", "end", "ind", "ond", "und",
            "ard", "erd", "ird", "ord", "urd",

            "ald", "eld", "ild", "old",
            "arn", "ern", "irn", "orn",
            "ian", "ien", "ion",
            "ian", "ior",
            "iel", "iel",

            "ias", "ies", "ios",
            "ius",

            "eth", "ath", "ith",
            "oth", "uth",

            "ael", "aer",
            "iel", "ier",
            "oel", "oer",
            "ric", "rik",
            "win", "wyn",
            "mund", "mond",
            "bert", "brecht",
            "gard", "garde",
            "helm", "wald",
            "ward"
        ]
    },

    egipcio: {
        estructuras: [
            {s:"CV", p:0.55},
            {s:"CCV", p:0.10},
            {s:"CVC", p:0.20},
            {s:"S", p:0.15}
        ],

        vocales: [
            "a", "e", "i", "o", "u",
            "aa", "ae",
            "ai", "au",
            "ea", "ei",
            "ia", "ie",
            "oa", "oi",
            "ua", "ue"
        ],

        consonantes: [
            "b", "d", "f",
            "g", "h", "k",
            "l", "m", "n",
            "p", "q", "r",
            "s", "t",
            "w", "y", "z"
        ],

        dobles: [
            "kh", "sh", "th", "dj", "wr", "mr", "rn"
        ],

        cvc: [
            "bar", "ber", "bir", "bor",
            "dar", "der", "dir", "dor",
            "far", "fer", "fir", "for",
            "gar", "ger", "gir", "gor",
            "har", "her", "hir", "hor",
            "kar", "ker", "kir", "kor",
            "mar", "mer", "mir", "mor",
            "nar", "ner", "nir", "nor",
            "par", "per", "pir", "por",
            "qar", "qer", "qir", "qor",
            "ras", "res", "ris", "ros",
            "sat", "set", "sit", "sot",
            "tar", "ter", "tir", "tor"
        ],

        silabas: [
            "kha", "khe", "khi", "kho", "khu",
            "sha", "she", "shi", "sho", "shu",
            "dja", "dje", "dji", "djo", "dju",
            "ank", "aun", "mer", "ren"
        ],

        iniciales: [
            "ra", "re", "ri", "ro", "ru",
            "ka", "ke", "ki", "ko", "ku",
            "ma", "me", "mi", "mo", "mu",
            "na", "ne", "ni", "no", "nu",
            "pa", "pe", "pi", "po", "pu",
            "sa", "se", "si", "so", "su",
            "ta", "te", "ti", "to", "tu",

            "ba", "be", "bi", "bo", "bu",
            "da", "de", "di", "do", "du",
            "fa", "fe", "fi", "fo", "fu",
            "ha", "he", "hi", "ho", "hu",

            "kha", "khe", "khi", "kho",
            "sha", "she", "shi", "sho",
            "dja", "dje", "dji", "djo",

            "ank", "amen", "amun",
            "aten", "aton",
            "nefer",
            "mer", "men",
            "set",
            "hor"
        ],

        finales: [
            "an", "en", "in", "on", "un",
            "am", "em", "im", "om", "um",
            "ar", "er", "ir", "or", "ur",

            "as", "es", "is", "os", "us",

            "ah", "eh", "ih", "oh",
            "ak", "ek", "ik", "ok",
            "at", "et", "it", "ot",

            "ra", "re", "ri", "ro",
            "ka", "ke", "ki", "ko",
            "ma", "me", "mi", "mo",
            "na", "ne", "ni", "no",
            "sa", "se", "si", "so",

            "men", "mer",
            "sen", "ser",
            "ren", "rer",
            "ken", "ker",
            "kan", "kar",
            "ankh",
            "hor",
            "set",

            "iah",
            "is",
            "es",
            "us",

            "et",
            "at",
            "em",
            "am",
            "en",
            "an"
        ]
    },

    cientifico: {
        estructuras: [
            {s:"CV", p:0.45},
            {s:"CCV", p:0.10},
            {s:"CVC", p:0.15},
            {s:"S", p:0.30}
        ],

        vocales: [
            "a", "e", "i", "o", "u",

            "ae", "ai", "au",
            "ea", "ei", "eo",
            "ia", "ie", "io",
            "oa", "oe", "oi",
            "ua", "ue", "ui",

            "aei", "eia", "ioa"
        ],

        consonantes: [
            "b", "c", "d", "f",
            "g", "h", "j", "k",
            "l", "m", "n", "p",
            "q", "r", "s", "t",
            "v", "w", "x", "y", "z",
        ],

        dobles: [
            "kr", "kl", "kv",
            "pr", "tr", "dr",
            "gr", "vr",
            "sk", "st",
            "sp", "str",

            "ph", "th",
            "ch",
            "sh",
            "zh",
            "kh",
        ],

        silabas: [
            "bio", "geo", "neo",
            "exo", "xen", "zen",
            "ion", "eon",

            "tek", "tec",
            "tron", "syn",
            "gen", "plex",
            "nex", "rex",

            "mic", "mac",
            "nan", "mol",
            "rad", "vol",

            "phos", "therm",
            "chem", "phys"
        ],

        cvc: [
            "ban", "ben", "bin", "bon",
            "can", "cen", "cin", "con",
            "dan", "den", "din", "don",
            "fan", "fen", "fin", "fon",
            "gan", "gen", "gin", "gon",
            "kan", "ken", "kin", "kon",
            "lan", "len", "lin", "lon",
            "man", "men", "min", "mon",
            "pan", "pen", "pin", "pon",
            "ran", "ren", "rin", "ron",
            "san", "sen", "sin", "son",
            "tan", "ten", "tin", "ton",
            "van", "ven", "vin", "von",

            "bar", "ber", "bir", "bor",
            "car", "cer", "cir", "cor",
            "dar", "der", "dir", "dor",
            "far", "fer", "fir", "for",
            "gar", "ger", "gir", "gor",
            "kar", "ker", "kir", "kor",
            "lar", "ler", "lir", "lor",
            "mar", "mer", "mir", "mor",
            "par", "per", "pir", "por",
            "rar", "rer", "rir", "ror",
            "sar", "ser", "sir", "sor",
            "tar", "ter", "tir", "tor",
            "var", "ver", "vir", "vor",

            "lex", "nex", "rex", "tex",
            "vex", "zex",
            "gen", "syn", "zen"
        ],

        iniciales: [
            "ka", "ke", "ki", "ko", "ku",
            "ra", "re", "ri", "ro", "ru",
            "va", "ve", "vi", "vo", "vu",
            "za", "ze", "zi", "zo", "zu",
            "xa", "xe", "xi", "xo", "xu",

            "al", "el", "il", "ol", "ul",
            "ar", "er", "ir", "or", "ur",

            "kr", "kra", "kre", "kri", "kro",
            "kl", "kla", "kle", "kli", "klo",

            "pr", "pra", "pre", "pri", "pro",
            "tr", "tra", "tre", "tri", "tro",

            "gr", "gra", "gre", "gri", "gro",
            "vr", "vra", "vre", "vri", "vro",

            "sk", "ska", "ske", "ski", "sko",
            "st", "sta", "ste", "sti", "sto",

            "ph", "pha", "phe", "phi", "pho",
            "th", "tha", "the", "thi", "tho",

            "xeno", "xena",
            "xeri", "xero",
            "xavi", "xavi",
            "zeta", "zena",
            "zora", "zori",

            "bio", "bion",
            "geo", "geon",
            "neo", "neon",
            "astro", "aero",
            "quant", "quanta",
            "cyber", "cyra",
            "tech", "techa"
        ],

        finales: [
            "a", "e", "i", "o", "u",

            "an", "en", "in", "on", "un",
            "ar", "er", "ir", "or", "ur",

            "al", "el", "il", "ol", "ul",
            "am", "em", "im", "om", "um",

            "is", "es", "os", "us",
            "ix", "ex", "ox", "ux",
            "ax", "az", "ez", "iz",

            "on", "ion",
            "an", "ian",
            "en", "ien",

            "ium", "eum",
            "ium", "ion",
            "ium",

            "is", "aris",
            "eris", "iris",
            "oris", "uris",

            "ex", "rex",
            "nex", "vex",
            "zex", "xen",

            "tek", "tek",
            "tron", "tron",
            "plex", "flex",
            "gen", "gen",
            "syn", "syn",

            "ael", "iel", "uel",
            "aon", "eon", "ion",

            "ova", "eva", "iva",
            "ora", "era", "ira",

            "ax", "or", "ix",
            "on", "is"
        ]
    }
};

const numSilabas = document.getElementById("numSilabas");
const sliderSilabas = document.getElementById("sliderSilabas");

sliderSilabas.addEventListener("input", () => {
    numSilabas.innerHTML = "Cantidad de sílabas: " + sliderSilabas.value;
});


const initEnd = document.getElementById("initEnd");
const init = document.getElementById("init");
const end = document.getElementById("end");

const inputInit = init.querySelector("input");
const inputEnd = end.querySelector("input");

function actualizarEstado(){
    const activo = initEnd.checked;

    init.classList.toggle("bloqueado", !activo);
    end.classList.toggle("bloqueado", !activo);

    inputInit.disabled = !activo;
    inputEnd.disabled = !activo;
}

initEnd.addEventListener("change", actualizarEstado);
actualizarEstado();



const generar = document.getElementById("generar");
const resultado = document.getElementById("resultado");

function definirSilaba(estructuras){
    const probabilidad = randomNum(0, 1);
    let acumulado = 0;

    for(const e of estructuras){
        acumulado += Number(e.p);

        if(probabilidad < acumulado){
            return e.s;
        }
    }
}

function generarNombres(){
    const d = diccionarios[preset.value];
    let nombre = "";

    if (initEnd.checked && inputInit.value){
        nombre += inputInit.value;
    } else {
        nombre += random(d.iniciales);
    }

    if (sliderSilabas.value > 1){
        for(let i = 0; i < sliderSilabas.value - 2; i++){
            switch (definirSilaba(d.estructuras)){
                case "CV":
                    nombre += random(d.consonantes);
                    nombre += random(d.vocales);
                    break;

                case "CCV":
                    nombre += random(d.dobles);
                    nombre += random(d.vocales);
                    break;

                case "CVC":
                    nombre += random(d.cvc);
                    break;

                case "S":
                    nombre += random(d.silabas);
                    break;
            }
        }

        if (initEnd.checked && inputEnd.value){
            nombre += inputEnd.value;
        } else {
            nombre += random(d.finales);
        }
    }

    return (nombre);
}




const nombres = document.getElementById("nombres");

for (let i = 0; i < 5; i++) {
    const nombreGenerado = document.createElement("div");
    nombreGenerado.classList.add("nombreGenerado");

    const input = document.createElement("input");
    input.classList.add("resultados");
    input.type = "text";

    const copiar = document.createElement("button");
    copiar.classList.add("copiar");
    copiar.textContent = "Copiar";

    nombreGenerado.appendChild(input);
    nombreGenerado.appendChild(copiar);

    nombres.appendChild(nombreGenerado);
}

const resultados = nombres.querySelectorAll(".resultados");
generar.addEventListener("click", () => {
    resultados.forEach(input => {
        input.value = generarNombres();
    });
});