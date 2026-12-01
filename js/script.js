const preguntas = [
  {
    id: 1,
    texto: "De quin país és aquesta bandera?",
    imagen: "assets/egipte.png",
    opciones: ["Xina", "Islàndia", "Egipte", "Hèlsinki"],
    correcta: 2
  },
  {
    id: 2,
    texto: "Quina és la capital de Nova Zelanda? 🇳🇿",
    opciones: ["Auckland", "Wellington", "Christchurch", "Hamilton"],
    correcta: 1
  },
  {
    id: 3,
    texto: "De quin país és aquesta bandera?",
    imagen: "assets/polonia.png",
    opciones: ["Polònia", "Turquia", "Suïssa", "Ucraïna"],
    correcta: 0
  },
  {
    id: 4,
    texto: "Quina és la capital de Grècia? 🇬🇷",
    opciones: ["Roma", "Atenes", "Lisboa", "Istanbul"],
    correcta: 1
  },
  {
    id: 5,
    texto: "Quina és la capital d'aquesta bandera?",
    imagen: "assets/portugal.png",
    opciones: ["Oslo", "Hèlsinki", "Lisboa", "Copenhaguen"],
    correcta: 2
  },
  {
    id: 6,
    texto: "Quina és la capital del Japó? 🇯🇵",
    opciones: ["Pequín", "Seül", "Tòquio", "Bangkok"],
    correcta: 2
  },
  {
    id: 7,
    texto: "Quina és la capital d'Alemanya?",
    imagen: "assets/alemanya.png",
    opciones: ["Berlín", "Viena", "Brussel·les", "Amsterdam"],
    correcta: 0
  },
  {
    id: 8,
    texto: "Quina és la capital de Suïssa? 🇨🇭",
    opciones: ["Zuric", "Ginebra", "Berna", "Basilea"],
    correcta: 2
  },
  {
    id: 9,
    texto: "De quin país és aquesta bandera?",
    imagen: "assets/noruega.png",
    opciones: ["Noruega", "Irlanda", "Mèxic", "Bulgària"],
    correcta: 0
  },
  {
    id: 10,
    texto: "Quina és la capital d'Austràlia? 🇦🇺",
    opciones: ["Sydney", "Melbourne", "Canberra", "Perth"],
    correcta: 2
  },
  {
    id: 11,
    texto: "Quina d'aquestes banderes és la de Brasil?",
    opciones: [
      { imagen: "assets/brasil.png" },
      { imagen: "assets/argentina.png" },
      { imagen: "assets/alemanya.png" },
      { imagen: "assets/estats units.png" }
    ],
    correcta: 0
  },
  {
    id: 12,
    texto: "Quin és el país de Ottawa? 🇨🇦",
    opciones: ["Tailàndia", "Croàcia", "Marroc", "Canadà"],
    correcta: 3
  },
  {
    id: 13,
    texto: "Quina és la capital d'Itàlia? 🇮🇹",
    opciones: ["Venècia", "Roma", "Milà", "Nàpols"],
    correcta: 1
  },
  {
    id: 14,
    texto: "Quina d'aquestes banderes és la d'Irlanda?",
    opciones: [
      { imagen: "assets/ecuador.png" },
      { imagen: "assets/irlanda.png" },
      { imagen: "assets/canada.png" },
      { imagen: "assets/singapur.png" }
    ],
    correcta: 1
  },
  {
    id: 15,
    texto: "Quina és la capital de Mèxic? 🇲🇽",
    opciones: ["Lima", "Bogotà", "Ciutat de Mèxic", "Santiago de Xile"],
    correcta: 2
  },
  {
    id: 16,
    texto: "De quin país és aquesta bandera?",
    imagen: "assets/suecia.png",
    opciones: ["Espanya", "Suècia", "Rússia", "Portugal"],
    correcta: 1
  },
  {
    id: 17,
    texto: "Quin oceà té el país de Suïssa?",
    opciones: ["Oceà Atlàntic", "Oceà Pacífic", "Oceà Índic", "Cap"],
    correcta: 3
  },
  {
    id: 18,
    texto: "Quin oceà toca l'Uruguai?",
    opciones: ["Oceà Atlàntic", "Oceà Pacífic", "Oceà Índic", "Cap"],
    correcta: 0
  },
  {
    id: 19,
    texto: "Quants oceans hi ha al món?",
    opciones: ["7", "3", "5", "6"],
    correcta: 2
  },
  {
    id: 20,
    texto: "Quants continents hi ha segons el model de 7 continents?",
    opciones: ["6", "4", "5", "7"],
    correcta: 3
  },
  {
    id: 21,
    texto: "Quin és el riu més llarg del món?",
    opciones: ["Ebre", "Nil", "Tàmesi", "Sena"],
    correcta: 1
  },
  {
    id: 22,
    texto: "Quin és el país més petit del món?",
    opciones: ["Mònaco", "Malta", "Vaticà", "Andorra"],
    correcta: 2
  },
  {
    id: 23,
    texto: "Quin és l'oceà més gran?",
    opciones: ["Atlàntic", "Índic", "Àrtic", "Pacífic"],
    correcta: 3
  },
  {
    id: 24,
    texto: "Quin és el desert més gran del món?",
    opciones: ["Sàhara", "Gobi", "Kalahari", "Antàrtida"],
    correcta: 3
  },
  {
    id: 25,
    texto: "De quin país és aquesta bandera?",
    imagen: "assets/argentina.png",
    opciones: ["Brasil", "Argentina", "Uruguai", "Xile"],
    correcta: 1
  },
  {
    id: 26,
    texto: "Quina és la capital de França? 🇫🇷",
    opciones: ["Roma", "París", "Berlín", "Londres"],
    correcta: 1
  },
  {
    id: 27,
    texto: "De quin país és aquesta bandera?",
    imagen: "assets/brasil.png",
    opciones: ["Mèxic", "Colòmbia", "Brasil", "Perú"],
    correcta: 2
  },
  {
    id: 28,
    texto: "Quina és la capital de Noruega? 🇳🇴",
    opciones: ["Oslo", "Estocolm", "Hèlsinki", "Copenhaguen"],
    correcta: 0
  },
  {
    id: 29,
    texto: "De quin país és aquesta bandera?",
    imagen: "assets/ecuador.png",
    opciones: ["Equador", "Veneçuela", "Bolívia", "Paraguai"],
    correcta: 0
  },
  {
    id: 30,
    texto: "Quin és el país més gran del món?",
    opciones: ["Canadà", "Estats Units", "Xina", "Rússia"],
    correcta: 3
  },
  {
    id: 31,
    texto: "De quin país és aquesta bandera?",
    imagen: "assets/suecia.png",
    opciones: ["Finlàndia", "Suècia", "Noruega", "Dinamarca"],
    correcta: 1
  },
  {
    id: 32,
    texto: "Quina és la capital de Portugal? 🇵🇹",
    opciones: ["Porto", "Lisboa", "Madrid", "Faro"],
    correcta: 1
  },
  {
    id: 33,
    texto: "Quin és el continent més gran?",
    opciones: ["Àfrica", "Europa", "Àsia", "Oceania"],
    correcta: 2
  },
  {
    id: 34,
    texto: "De quin país és aquesta bandera?",
    imagen: "assets/canada.png",
    opciones: ["Estats Units", "Canadà", "Regne Unit", "Austràlia"],
    correcta: 1
  },
  {
    id: 35,
    texto: "Quin riu passa per París?",
    opciones: ["Nil", "Sena", "Tàmesi", "Danubi"],
    correcta: 1
  },
  {
    id: 36,
    texto: "De quin país és aquesta bandera?",
    imagen: "assets/irlanda.png",
    opciones: ["Escòcia", "Irlanda", "Itàlia", "França"],
    correcta: 1
  },
  {
    id: 37,
    texto: "Quina és la capital de l'Argentina? 🇦🇷",
    opciones: ["Lima", "Buenos Aires", "Santiago", "Montevideo"],
    correcta: 1
  },
  {
    id: 38,
    texto: "Quin país té forma de bota?",
    opciones: ["Grècia", "Portugal", "Itàlia", "França"],
    correcta: 2
  },
  {
    id: 39,
    texto: "De quin país és aquesta bandera?",
    imagen: "assets/alemanya.png",
    opciones: ["Bèlgica", "Alemanya", "Àustria", "Països Baixos"],
    correcta: 1
  },
  {
    id: 40,
    texto: "Quina és la capital de la Xina? 🇨🇳",
    opciones: ["Tòquio", "Seül", "Pequín", "Bangkok"],
    correcta: 2
  },
  {
    id: 41,
    texto: "Quin oceà separa Amèrica d'Europa?",
    opciones: ["Pacífic", "Índic", "Àrtic", "Atlàntic"],
    correcta: 3
  },
  {
    id: 42,
    texto: "De quin país és aquesta bandera?",
    imagen: "assets/portugal.png",
    opciones: ["Espanya", "Itàlia", "Portugal", "França"],
    correcta: 2
  },
  {
    id: 43,
    texto: "Quin país té més habitants del món?",
    opciones: ["Índia", "Estats Units", "Brasil", "Japó"],
    correcta: 0
  },
  {
    id: 44,
    texto: "Quina és la muntanya més alta del món?",
    opciones: ["Mont Blanc", "K2", "Everest", "Aneto"],
    correcta: 2
  }
];
preguntas.sort(() => Math.random() - 0.5);

const SEGONS_PER_PREGUNTA = 15;

const progreso = document.querySelector("#progreso");
const pregunta = document.querySelector("#pregunta");
const puntos = document.querySelector("#puntos");
const tiempo = document.querySelector("#tiempo");
const respuestas = document.querySelector("#respuestas");
const botones = document.querySelectorAll(".respuesta");
const mensaje = document.querySelector("#mensaje");
const siguiente = document.querySelector("#siguiente");
const reiniciar = document.querySelector("#reiniciar");

let preguntaActual = 0;
let aciertos = 0;
let respondida = false;
let temporizador;
let fechaLimite;

function actualizarTiempo() {
  const segundosRestantes = Math.max(
    0,
    Math.ceil((fechaLimite - Date.now()) / 1000)
  );

  tiempo.textContent = `${segundosRestantes} s`;
  tiempo.classList.toggle("urgente", segundosRestantes <= 5);

  if (segundosRestantes === 0) {
    comprobarRespuesta(null);
  }
}

function mostrarPregunta() {
  clearInterval(temporizador);

  const actual = preguntas[preguntaActual];
  respondida = false;

  progreso.textContent =
    `PREGUNTA ${preguntaActual + 1} / ${preguntas.length}`;

  pregunta.replaceChildren();

  const texto = document.createElement("span");
  texto.textContent =
    `PREGUNTA ${preguntaActual + 1}: ${actual.texto}`;

  pregunta.appendChild(texto);

  if (actual.imagen) {
    const imagen = document.createElement("img");
    imagen.src = actual.imagen;
    imagen.alt = "Bandera de la pregunta";
    imagen.className = "bandera-pregunta";

    pregunta.appendChild(imagen);
  }

  puntos.textContent = `${aciertos}/${preguntas.length}`;
  mensaje.textContent = "";

  siguiente.hidden = true;
  reiniciar.hidden = true;
  respuestas.hidden = false;

  botones.forEach((boton, indice) => {
    const contenido = boton.querySelector("span");
    const opcion = actual.opciones[indice];

    contenido.replaceChildren();

    if (opcion.imagen) {
      const imagen = document.createElement("img");

      imagen.src = opcion.imagen;
      imagen.alt = "Bandera";
      imagen.className = "bandera-opcion";

      contenido.appendChild(imagen);
    } else {
    contenido.textContent = opcion;
    }

  boton.disabled = false;
  boton.classList.remove("correcta", "incorrecta");
});

  fechaLimite = Date.now() + SEGONS_PER_PREGUNTA * 1000;

  actualizarTiempo();
  temporizador = setInterval(actualizarTiempo, 200);
}

function comprobarRespuesta(indiceElegido) {
  if (respondida) return;

  if (Date.now() >= fechaLimite) {
    indiceElegido = null;
  }

  respondida = true;
  clearInterval(temporizador);

  const actual = preguntas[preguntaActual];

  botones.forEach(boton => {
    boton.disabled = true;
  });

  botones[actual.correcta].classList.add("correcta");

  if (indiceElegido === null) {
    tiempo.textContent = "0 s";
    mensaje.textContent = "S'ha acabat el temps!";
  } else if (indiceElegido === actual.correcta) {
    aciertos++;
    mensaje.textContent = "Resposta correcta!";
  } else {
    botones[indiceElegido].classList.add("incorrecta");

    mensaje.textContent =
      `Resposta incorrecta. La correcta és: ${actual.opciones[actual.correcta]}.`;
  }

  puntos.textContent = `${aciertos}/${preguntas.length}`;

  siguiente.textContent =
    preguntaActual === preguntas.length - 1
      ? "Veure resultats"
      : "Pregunta següent";

  siguiente.hidden = false;
}

function mostrarResultados() {
  clearInterval(temporizador);

  progreso.textContent = "PARTIDA ACABADA";

  pregunta.textContent =
    `Has encertat ${aciertos} de ${preguntas.length} preguntes`;

  tiempo.textContent = "FI";
  tiempo.classList.remove("urgente");

  respuestas.hidden = true;
  siguiente.hidden = true;

  mensaje.textContent = "Gràcies per jugar!";

  reiniciar.hidden = false;
  reiniciar.focus();
}

botones.forEach(boton => {
  boton.addEventListener("click", () => {
    comprobarRespuesta(Number(boton.dataset.indice));
  });
});

siguiente.addEventListener("click", () => {
  preguntaActual++;

  if (preguntaActual < preguntas.length) {
    mostrarPregunta();
    botones[0].focus();
  } else {
    mostrarResultados();
  }
});

reiniciar.addEventListener("click", () => {
  preguntaActual = 0;
  aciertos = 0;

  mostrarPregunta();
  botones[0].focus();
});

mostrarPregunta();
