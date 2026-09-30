export const tools = [
    { //1 Conversor de Brainfuck [terminado]
        id: 1,
        nombre: "Conversor de Brainfuck",
        descripcion: "Convierte texto a Brainfuck y Brainfuck a texto.",
        info:
        `<p>Esta herramienta permite convertir texto común al lenguaje Brainfuck y traducir código Brainfuck nuevamente a texto.</p>

        <p><strong>Permite convertir:</strong></p>

        <ul>
            <li>Texto normal a Brainfuck.</li>
            <li>Brainfuck a texto legible.</li>
        </ul>

        <p>Es una herramienta útil para programadores (o curiosos) que quieran aprender o trabajar con Brainfuck de forma rápida y sencilla.</p>`,

        icono: "🧠💻",
        ruta: "/lichitools/tools/conversor_bf/index.html",

        autores: ["Lichiandro"],
        relacionadas: [2, 5],
        tags: ["texto", "programación", "conversor", "codificación", "educación", "destacada"],
        
        version: "1.1.0",
        fechaCreacion: "17-07-2026",
        ultimaActualizacion: "25-08-2026",
        estado: "Terminado"
    },
    { //2 Calculadora de porcentajes [terminado]
        id: 2,
        nombre: "Calculadora de porcentajes",
        descripcion: "Ofrece calculos para resolver porcentajes.",
        info:
        `<p>Esta herramienta reúne cinco calculadoras de porcentajes en una sola página.</p>

        <p><strong>Permite calcular:</strong></p>

        <ul>
            <li>El porcentaje de un número.</li>
            <li>Qué porcentaje representa un valor respecto a otro.</li>
            <li>Aumentos porcentuales.</li>
            <li>Disminuciones porcentuales.</li>
            <li>Diferencias porcentuales.</li>
        </ul>

        <p>Además del resultado, muestra el <strong>desarrollo paso a paso</strong>, la fórmula utilizada y una explicación de cómo se obtiene cada operación.</p>

        <p>Está pensada tanto para resolver cálculos rápidos como para aprender porcentajes.</p>`,

        icono: "🧠💡",
        ruta: "/lichitools/tools/porcentajes/index.html",

        autores: ["Lichiandro"],
        relacionadas: [1, 5],
        tags: ["matemática", "educación", "destacada"],
        
        version: "1.0.0",
        fechaCreacion: "04-08-2026",
        ultimaActualizacion: "04-08-2026",
        estado: "Terminado"
    },
    { //3 Conversor de bases [terminado]
        id: 3,
        nombre: "Conversor de bases",
        descripcion: "Convierte un número a distintas bases.",
        info:
        `<p>Esta herramienta convierte números entre distintos sistemas de numeración, desde las bases más comunes hasta cualquier base compatible.</p>

        <p><strong>Permite conversiones:</strong></p>

        <ul>
            <li>Entre binario, octal, decimal y hexadecimal.</li>
            <li>Entre bases numéricas de x32, x64 o x128.</li>
            <li>Usando bases customizadas.</li>
        </ul>

        <p>Ofrece también los calculos utilizados para alcanzar los resultados.</p>

        <p>Resulta especialmente útil para estudiantes de informática, programación y electrónica, así como para cualquier persona que necesite realizar conversiones numéricas.</p>`,

        icono: "🧮➗",
        ruta: "/lichitools/tools/conversor_bases/index.html",

        autores: ["Lichiandro"],
        relacionadas: [2, 1, 8],
        tags: ["matemática", "programación", "conversor", "educación", "destacada"],
        
        version: "0.0.0",
        fechaCreacion: "DD-MM-YYYY",
        ultimaActualizacion: "DD-MM-YYYY",
        estado: "Terminado"
    },
    { //4 Ruleta trucada [terminado]
        id: 4,
        nombre: "Ruleta trucada",
        descripcion: "Ruleta de valores totalmente modificables.",
        info:
        `<p>Esta herramienta genera una ruleta totalmente personalizable, permitiendo modificar los valores y controlar el comportamiento de los resultados.</p>

        <p><strong>La ruleta permite:</strong></p>

        <ul>
            <li>Agregar, editar y eliminar opciones.</li>
            <li>Modificar el peso o la probabilidad de cada resultado.</li>
            <li>Realizar sorteos o tomar decisiones al azar.</li>
        </ul>

        <p>Puede utilizarse tanto como una ruleta tradicional como para crear sorteos con probabilidades personalizadas.</p>`,

        icono: "🎰🎲",
        ruta: "/lichitools/tools/ruleta/index.html",

        autores: ["Lichiandro"],
        relacionadas: [1, 2, 5],
        tags: ["matemática", "entretenimiento", "utilidades"],
        
        version: "1.0.0",
        fechaCreacion: "30-09-2026",
        ultimaActualizacion: "30-09-2026",
        estado: "Terminado"
    },
    { //5 Traductor de código morse [terminado]
        id: 5,
        nombre: "Traductor de código morse",
        descripcion: "Traduce código morse a texto y viceversa.",
        info:
        `<p>Esta herramienta traduce texto al código Morse y permite convertir mensajes escritos en Morse nuevamente a texto.</p>

        <p><strong>Permite:</strong></p>
        <ul>
            <li>Traducir texto a código Morse.</li>
            <li>Interpretar mensajes escritos en Morse.</li>
            <li>Reproducir código Morse con audio.</li>
            <li>Descargar archivos de audio con mensajes en Morse.</li>
        </ul>

        <p>Es útil para aprender código Morse, resolver ejercicios o simplemente experimentar con este sistema de comunicación.</p>
        
        <p>La función de audio permite manipular la velociad y frecuencia con la que se reproduce.</p>`,

        icono: "🔊💡",
        ruta: "/lichitools/tools/traductor_morse/index.html",

        autores: ["Lichiandro"],
        relacionadas: [1, 2],
        tags: ["conversor", "entretenimiento", "utilidades", "codificación", "destacada"],
        
        version: "1.0.0",
        fechaCreacion: "06-08-2026",
        ultimaActualizacion: "06-08-2026",
        estado: "Terminado"
    },
    { //6 Generador de nombres [en proceso]
        id: 6,
        nombre: "Generador de nombres",
        descripcion: "Genera nombres de fantasía, creados al azar.",
        info:
        `<p>Esta herramienta . . .</p>

        <p>Permite:</p>

        <ul>
            <li>. . .</li>
        </ul>

        <p>. . .</p>`,

        icono: "🖋📜",
        ruta: "/lichitools/tools/generador_nombres/index.html",

        autores: ["Lichiandro"],
        relacionadas: [1, 2, 5],
        tags: ["entretenimiento", "utilidades", "texto"],
        
        version: "0.0.0",
        fechaCreacion: "DD-MM-YYYY",
        ultimaActualizacion: "DD-MM-YYYY",
        estado: "En proceso"
    },
    { //7 Corrector de texto [en proceso]
        id: 7,
        nombre: "Corrector de texto",
        descripcion: "Elimina caracteres duplicados y errores en los espacios.",
        info:
        `<p>Esta herramienta . . .</p>

        <p>Permite:</p>

        <ul>
            <li>. . .</li>
        </ul>

        <p>. . .</p>`,

        icono: "🔎📖",
        ruta: "/lichitools/tools/corrector_texto/index.html",

        autores: ["Lichiandro"],
        relacionadas: [1, 2, 5],
        tags: ["texto", "utilidades"],
        
        version: "0.0.0",
        fechaCreacion: "DD-MM-YYYY",
        ultimaActualizacion: "DD-MM-YYYY",
        estado: "En proceso"
    },
    {//8 Conversor de números romanos [terminado]
        id: 8,
        nombre: "Conversor de números romanos",
        descripcion: "Pasa números decimales a romanos, y romanos a decimales.",
        info:
        `<p>Esta herramienta . . .</p>

        <p>Permite:</p>

        <ul>
            <li>. . .</li>
        </ul>

        <p>. . .</p>`,

        icono: "🧮⚱",
        ruta: "/lichitools/tools/conversor_romanos/index.html",

        autores: ["Lichiandro"],
        relacionadas: [3, 2, 5],
        tags: ["matemática", "conversor", "educación"],
        
        version: "1.0.0",
        fechaCreacion: "16-09-2026",
        ultimaActualizacion: "16-09-2026",
        estado: "Terminado"
    },
    {//9 Generador de Fibonacci [en proceso]
        id: 9,
        nombre: "Generador de Fibonacci",
        descripcion: "Genera números siguiendo la sucesión de Fibonacci.",
        info:
        `<p>Esta herramienta . . .</p>

        <p>Permite:</p>

        <ul>
            <li>. . .</li>
        </ul>

        <p>. . .</p>`,

        icono: "🧮⚡",
        ruta: "/lichitools/tools/fibonacci/index.html",

        autores: ["Lichiandro"],
        relacionadas: [1, 2, 5],
        tags: ["matemática", "educación"],
        
        version: "0.0.0",
        fechaCreacion: "DD-MM-YYYY",
        ultimaActualizacion: "DD-MM-YYYY",
        estado: "En proceso"
    },
    {//10 Generador de contraseñas [futuro]
        id: 10,
        nombre: "Generador de contraseñas",
        descripcion: "Genera códigos para utilizar en contraseñas.",
        info:
        `<p>Esta herramienta . . .</p>

        <p>Permite:</p>

        <ul>
            <li>. . .</li>
        </ul>

        <p>. . .</p>`,

        icono: "🔒🔑",
        ruta: "/lichitools/tools/passwords/index.html",

        autores: ["Lichiandro"],
        relacionadas: [1, 2, 5],
        tags: ["utilidades"],
        
        version: "0.0.0",
        fechaCreacion: "DD-MM-YYYY",
        ultimaActualizacion: "DD-MM-YYYY",
        estado: "Futuro"
    },
    {//11 Salvapantallas [futuro]
        id: 11,
        nombre: "Salvapantallas",
        descripcion: "Un salvapantallas normal.",
        info:
        `<p>. . .</p>

        <p>Permite:</p>
        <ul>
            <li>. . .</li>
        </ul>

        <p>. . .</p>`,

        icono: "💻💿",
        ruta: "/lichitools/tools/screensaver/index.html",

        autores: ["Lichiandro"],
        relacionadas: [1, 2, 5],
        tags: ["utilidad"],
        
        version: "0.0.0",
        fechaCreacion: "DD-MM-YYYY",
        ultimaActualizacion: "DD-MM-YYYY",
        estado: "Futuro"
    },
    {//12 codificador de cifrado Cesar [futuro]
        id: 12,
        nombre: "Cifrado Cesar",
        descripcion: "Codifica utilizando el Cifrado Cesar.",
        info:
        `<p>. . .</p>

        <p>Permite:</p>

        <ul>
            <li>. . .</li>
        </ul>

        <p>. . .</p>`,

        icono: "🔒⚱",
        ruta: "/lichitools/tools/cesar/index.html",

        autores: ["Lichiandro"],
        relacionadas: [1, 2, 5],
        tags: ["utilidades"],
        
        version: "0.0.0",
        fechaCreacion: "DD-MM-YYYY",
        ultimaActualizacion: "DD-MM-YYYY",
        estado: "Futuro"
    },
    {//13 Generador de figuras geométricas [futuro]
        id: 13,
        nombre: "Generador de figuras geométricas",
        descripcion: "Genera figuras geométricas de X vértices.",
        info:
        `<p>. . .</p>

        <p>Permite:</p>

        <ul>
            <li>. . .</li>
        </ul>

        <p>. . .</p>`,

        icono: "⭕🟥",
        ruta: "/lichitools/tools/geometry/index.html",

        autores: ["Lichiandro"],
        relacionadas: [1, 2, 5],
        tags: ["entretenimiento"],
        
        version: "0.0.0",
        fechaCreacion: "DD-MM-YYYY",
        ultimaActualizacion: "DD-MM-YYYY",
        estado: "Futuro"
    },
    {//14 Conversor de medidas [en proceso]
        id: 14,
        nombre: "Conversor de sistemas métricos",
        descripcion: "Convierte sistemas de medición a otros.",
        info:
        `<p>. . .</p>

        <p>Permite:</p>

        <ul>
            <li>. . .</li>
        </ul>

        <p>. . .</p>`,

        icono: "📏🏃‍♀️",
        ruta: "/lichitools/tools/metrica/index.html",

        autores: ["Lichiandro"],
        relacionadas: [1, 2, 5],
        tags: ["conversor"],
        
        version: "0.0.0",
        fechaCreacion: "DD-MM-YYYY",
        ultimaActualizacion: "DD-MM-YYYY",
        estado: "En proceso"
    }
];