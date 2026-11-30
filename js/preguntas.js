/* HOLA, Si estas aqui es xq quieres ver las respuetas del quiz, sientete libre de ver mi terrible codigo y aprender de el si lo necesitas. */
/* HELLO, If you're here it's because you want to see the quiz answers, feel free to take a look at my horrible coding skills and learn from it if you need to. */
/* ------------- */
/* ------------- */
/* ------------- */
/* ------------- */
/* ------------- */
/* ------------- */
/* ------------- */
/* ------------- */
/* ------------- */
/* ------------- */

const preguntas = [
    {
        pregunta: "Cuando pides algo en línea, ¿como reaccionas?",
        imagen: "./media/imagenes/preguntas/1.jpg",
        opciones: [
            { respuesta: "Espero pacientemente a que llegue", animal: ['conejo'] },
            { respuesta: "Espero impacientemente a que llegue", animal: ['perro'] },
            { respuesta: "Me olvido que lo pedí hasta que llega.", animal: ['gato'] }
        ]
    },
    {
        pregunta: "Cuando chocas con alguien en la calle, ¿cual es tu primer instinto?",
        imagen: "./media/imagenes/preguntas/2.jpg",
        opciones: [
            { respuesta: "Es su culpa y me voy sin decir nada", animal: ['gato'] },
            { respuesta: "Fue mi culpa y pido perdón", animal: ['conejo'] },
            { respuesta: "Solo lo ignoro", animal: ['perro'] }
        ]
    },
    {
        pregunta: "¿Cómo te describirías?",
        imagen: "./media/imagenes/preguntas/3.jpg",
        opciones: [
            { respuesta: "Introvertido y sensible", animal: ['conejo'] },
            { respuesta: "Despreocupado y relajado", animal: ['gato'] },
            { respuesta: "Extrovertido y de buen caracter", animal: ['perro'] },
        ]
    },
    {
        pregunta: "Cada día despiertas y...",
        imagen: "./media/imagenes/preguntas/4.jpg",
        opciones: [
            { respuesta: "Haces tu rutina diaria", animal: ['perro'] },
            { respuesta: "Solo quieres volver a dormir", animal: ['gato'] },
            { respuesta: "Dejas que él dia fluya", animal: ['conejo'] },
        ]
    },
    {
        pregunta: "Cuando alguien te habla sobre algo que no te interesa...",
        imagen: "./media/imagenes/preguntas/5.jpg",
        opciones: [
            { respuesta: "Finges escucharlo", animal: ['conejo'] },
            { respuesta: "Lo escuchas con atención", animal: ['perro'] },
            { respuesta: "No le prestas atención en lo absoluto", animal: ['gato'] },
        ]
    },
    {
        pregunta: "¿Qué tipo de sabor prefieres al comprar un snack?",
        imagen: "./media/imagenes/preguntas/6.jpg",
        opciones: [
            { respuesta: "Algo dulce que me ayude para aguantar él día", animal: ['perro', 'conejo'] },
            { respuesta: "Algo salado que realmente disfrute", animal: ['gato'] },
        ]
    },
    {
        pregunta: "¿Cuál es tu cita ideal?",
        imagen: "./media/imagenes/preguntas/7.jpg",
        opciones: [
            { respuesta: "Dormir juntos", animal: ['gato'] },
            { respuesta: "Picnic juntos", animal: ['conejo'] },
            { respuesta: "Paseo tranquilo", animal: ['perro'] }
        ]
    },
    {
        pregunta: "Cuando alguien cerca de ti empieza a llorar...",
        imagen: "./media/imagenes/preguntas/8.jpg",
        opciones: [
            { respuesta: "Intentas consolarlo", animal: ['perro'] },
            { respuesta: "No sabes que hacer y te quedas parado", animal: ['gato'] },
            { respuesta: "Lloras con él", animal: ['conejo'] }
        ]
    },
    {
        pregunta: "¿Qué te motiva a seguir adelante?",
        imagen: "./media/imagenes/preguntas/9.jpg",
        opciones: [
            { respuesta: "No tengo un plan, solo quiero fluir", animal: ['gato'] },
            { respuesta: "Mis metas a futuro", animal: ['perro'] },
            { respuesta: "Mis personas cercanas", animal: ['conejo', 'perro'] }
        ]
    },
    {
        pregunta: "Cuando tienes tiempo libre...",
        imagen: "./media/imagenes/preguntas/10.jpg",
        opciones: [
            { respuesta: "Te dedicas a buscar algo nuevo", animal: ['perro', 'conejo'] },
            { respuesta: "Miras él celular por horas", animal: ['perro', 'gato'] },
            { respuesta: "Tomas un buen descanso y duermes por horas", animal: ['conejo', 'gato'] }
        ]
    }
];

/* ESTA SECCION FUE SIMPLIFICADA POR IA, PORQUE LO HICE DE LA MANERA MAS COMPLEJA POSIBLE*/
/* THIS SECTION WAS SIMPLIFIED BY AI BECAUSE */

const puntos = {
    gato: 0,
    perro: 0,
    conejo: 0
};

let preguntaActual = 0;

/* iniciar */

const iniciar = document.getElementById('start')
const main = document.getElementById('main')

iniciar?.addEventListener('click', function () {
    console.log('Quiz iniciado')
    cambiarPantalla('quiz')
    nuevaPregunta()
});

function nuevaPregunta() {
    const pre = preguntas[preguntaActual];
    document.getElementById('pregunta').textContent = pre.pregunta;

    const imagenQuiz = document.getElementById('quiz_img')
    imagenQuiz.src = pre.imagen;

    const inside = document.getElementById('opcion');
    inside.innerHTML = '';

    pre.opciones.forEach(op => {
        const opcion = document.createElement('button');
        opcion.textContent = op.respuesta;
        opcion.onclick = () => responder(op.animal);
        inside.appendChild(opcion);
    });

}

/* siguiente pantalla */
function cambiarPantalla(xd) {
    const screenActiva = document.querySelector('.screen.activa')
    const nuevaScreen = document.getElementById(xd)
    screenActiva.classList.remove('activa')
    nuevaScreen.classList.add('activa')
}

/* fin y buscar el ganador d arribaa */

function finalizarQuiz() {
    const max = Math.max(...Object.values(puntos));
    const ganadores = Object.keys(puntos).filter(animal => puntos[animal] === max);
    const ganador = ganadores[Math.floor(Math.random() * ganadores.length)];
    console.log(ganador);
    console.log(puntos);
    cambiarPantalla('resultados')
    resultados(ganador)
}

function resultados(ganador) {

    const datosAnimales = {
        gato: {
            titulo: '¡Eres un gato!',
            descripcion: 'Eres alguien independiente, curioso, energetico, tranquilo y aveces cariñoso. Te gusta explorar tus alrededores, salir a nuevos lugares y descansar muy bien.',
            imagen: './media/imagenes/cat.gif',
            share: 'Soy un gato 🐈 !! Checa este gran quiz:'
        },
        perro: {
            titulo: '¡Eres un perro!',
            descripcion: 'Eres alguien alegre, sociable y lleno de energía. Disfrutas pasar tiempo con las personas que quieres, te gusta sentirte acompañado y sueles demostrar tu cariño sin miedo. Siempre estas abierto a nuevas experiencias y te encanta hacer sentir bien a los demás.',
            imagen: './media/imagenes/dog.gif',
            share: 'Soy un perro 🐕 !! Checa este gran quiz:'
        },
        conejo: {
            titulo: '¡Eres un conejo!',
            descripcion: 'Eres alguien tranquilo, sociable y sensible. Disfrutas mucho de la compañía de los demás, prefieres no tener conflictos y siempre quieres tener un ambiente donde puedas estar tranquilo.',
            imagen: './media/imagenes/bunny.gif',
            share: 'Soy un conejoo 🐇 !! Checa este gran quiz:'
        }
    };

    console.log('ganador:', ganador);
    const datos = datosAnimales[ganador];

    document.getElementById('resultado_titulo').textContent = datos.titulo;
    document.getElementById('resultado_desc').textContent = datos.descripcion;
    const img = document.getElementById('resultado_img');
    img.src = datos.imagen;
    img.alt = ganador;

    const url = 'https://quiz.umiieru.dev/'
    const mensaje = datos.share + ' ' + url;
    console.log('mensaje:', mensaje);

    document.getElementById('share').onclick = async function () {
        if (navigator.share) {
            try {
                await navigator.share({ text: mensaje });
            } catch (e) { }
        } else {
            try {
                await navigator.clipboard.writeText(mensaje);
                this.textContent = 'copiado';
            } catch (e) {
                this.textContent = 'no se pudo copiar';
            }
        }
    };
};


/* responder ya y q te mande al final */

function responder(animales) {
    animales.forEach(animal => {
        puntos[animal]++;
    });

    preguntaActual++;
    if (preguntaActual < preguntas.length) {
        nuevaPregunta();
    } else {
        finalizarQuiz();
    }
}

/* boton d reiniciar*/

const reiniciar = document.querySelectorAll('.restart');

reiniciar.forEach(boton => {
    boton.addEventListener('click', function () {
        cambiarPantalla('inicio');
        console.clear();

        preguntaActual = 0;
        puntos.gato = 0;
        puntos.perro = 0;
        puntos.conejo = 0;
    });
});

/* boton d compartir*/

