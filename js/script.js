let preguntas = [];

const SEGONS_PER_PREGUNTA = 15;
const MAX_COMODINES = 2;

const progreso = document.querySelector("#progreso");
const pregunta = document.querySelector("#pregunta");
const puntos = document.querySelector("#puntos");
const tiempo = document.querySelector("#tiempo");
const respuestas = document.querySelector("#respuestas");
const botones = document.querySelectorAll(".respuesta");
const mensaje = document.querySelector("#mensaje");
const siguiente = document.querySelector("#siguiente");
const reiniciar = document.querySelector("#reiniciar");
const comodin = document.querySelector("#comodin");
const dificultad = document.querySelector("#dificultad");

const dificultades = {
  facil: new Set([
    1, 3, 4, 6, 7, 9, 11, 13, 14, 16,
    25, 26, 27, 28, 29, 31, 32, 34,
    36, 37, 38, 39, 40, 42
  ]),
  media: new Set([
    2, 5, 8, 10, 12, 15, 17, 18, 19,
    20, 23, 33, 35, 41
  ]),
  dificil: new Set([
    21, 22, 24, 30, 43, 44
  ])
};

function obtenerDificultad(id) {
  if (dificultades.facil.has(id)) return "facil";
  if (dificultades.media.has(id)) return "media";
  if (dificultades.dificil.has(id)) return "dificil";

  return "facil";
}

function obtenerPuntos(dificultat) {
  const puntosPorDificultad = {
    facil: 10,
    media: 20,
    dificil: 30
  };

  return puntosPorDificultad[dificultat];
}



let preguntaActual = 0;
let aciertos = 0;
let respondida = false;
let temporizador;
let fechaLimite;
let comodinesRestantes = MAX_COMODINES;
let cargando = true;

function mezclarLista(lista) {
  for (let i = lista.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [lista[i], lista[j]] = [lista[j], lista[i]];
  }

  return lista;
}

function mezclarPreguntas() {
  preguntas = mezclarLista(preguntas);
}

function actualizarComodin() {
  comodin.textContent =
    `Comodí (${comodinesRestantes}/${MAX_COMODINES})`;

  comodin.disabled =
    cargando || respondida || comodinesRestantes === 0;
}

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
  const niveles = {
    facil: "Fàcil",
    media: "Mitjana",
    dificil: "Difícil"
  };

  dificultad.textContent = niveles[actual.dificultat];
  dificultad.className = `dificultad ${actual.dificultat}`;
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

   puntos.textContent = `${aciertos} punts`;
  mensaje.textContent = "";

  siguiente.hidden = true;
  reiniciar.hidden = true;
  respuestas.hidden = false;
  comodin.hidden = false;

  botones.forEach((boton, indice) => {
    const contenido = boton.querySelector("span");
    const opcion = actual.opciones[indice];

    contenido.replaceChildren();

    if (typeof opcion === "object" && opcion !== null && opcion.imagen) {
      const imagen = document.createElement("img");
      imagen.src = opcion.imagen;
      imagen.alt = `Bandera de l'opció ${"ABCD"[indice]}`;
      imagen.className = "bandera-opcion";

      contenido.appendChild(imagen);
    } else {
      contenido.textContent = opcion;
    }

    // Recupera las opciones ocultadas en la pregunta anterior.
    boton.hidden = false;
    boton.disabled = false;
    boton.classList.remove("correcta", "incorrecta");
  });

  actualizarComodin();

  fechaLimite = Date.now() + SEGONS_PER_PREGUNTA * 1000;

  actualizarTiempo();
  temporizador = setInterval(actualizarTiempo, 200);
}

function comprobarRespuesta(indiceElegido) {
  if (cargando || respondida) return;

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
  actualizarComodin();

  if (indiceElegido === null) {
    tiempo.textContent = "0 s";
    mensaje.textContent = "S'ha acabat el temps!";
  } else if (indiceElegido === actual.correcta) {
    aciertos += obtenerPuntos(actual.dificultat);
    mensaje.textContent =
      `Resposta correcta! +${obtenerPuntos(actual.dificultat)} punts.`;
  } else {
    botones[indiceElegido].classList.add("incorrecta");

    const opcionCorrecta = actual.opciones[actual.correcta];

    if (typeof opcionCorrecta === "string") {
      mensaje.textContent =
        `Resposta incorrecta. La correcta és: ${opcionCorrecta}.`;
    } else {
      mensaje.textContent =
        `Resposta incorrecta. La correcta és l'opció ${"ABCD"[actual.correcta]}.`;
    }
  }

  puntos.textContent = `${aciertos} punts`;

  siguiente.textContent =
    preguntaActual === preguntas.length - 1
      ? "Veure resultats"
      : "Pregunta següent";

  siguiente.hidden = false;
}

function mostrarResultados() {
  clearInterval(temporizador);
  respondida = true;

  progreso.textContent = "PARTIDA ACABADA";

  pregunta.textContent =
    `Has aconseguit ${aciertos} punts!`;
  
  tiempo.textContent = "FI";
  tiempo.classList.remove("urgente");

  respuestas.hidden = true;
  siguiente.hidden = true;
  comodin.hidden = true;
  actualizarComodin();

  mensaje.textContent = "Gràcies per jugar!";

  reiniciar.hidden = false;
  reiniciar.focus();
}

// Responder una pregunta.
botones.forEach(boton => {
  boton.addEventListener("click", () => {
    comprobarRespuesta(Number(boton.dataset.indice));
  });
});

// Pasar a la siguiente pregunta o mostrar resultados.
siguiente.addEventListener("click", () => {
  if (cargando || !respondida) return;

  preguntaActual++;

  if (preguntaActual < preguntas.length) {
    mostrarPregunta();
    botones[0].focus();
  } else {
    mostrarResultados();
  }
});

// Iniciar otra partida con dos comodines y un nuevo orden.
reiniciar.addEventListener("click", () => {
  if (cargando) return;

  preguntaActual = 0;
  aciertos = 0;
  comodinesRestantes = MAX_COMODINES;

  mezclarPreguntas();
  mostrarPregunta();
  botones[0].focus();
});

// Cada comodín elimina una respuesta incorrecta visible.
// Se pueden utilizar los dos en una misma pregunta.
comodin.addEventListener("click", () => {
  if (cargando || respondida || comodinesRestantes === 0) return;

  if (Date.now() >= fechaLimite) {
    comprobarRespuesta(null);
    return;
  }

  const actual = preguntas[preguntaActual];

  const incorrectosVisibles = Array.from(botones).filter(
    (boton, indice) =>
      indice !== actual.correcta &&
      !boton.hidden &&
      !boton.disabled
  );

  if (incorrectosVisibles.length === 0) return;

  const indiceAleatorio = Math.floor(
    Math.random() * incorrectosVisibles.length
  );

  const botonEliminado = incorrectosVisibles[indiceAleatorio];

  botonEliminado.hidden = true;
  botonEliminado.disabled = true;

  comodinesRestantes--;
  actualizarComodin();

  mensaje.textContent =
    `S'ha eliminat una resposta incorrecta. Comodins disponibles: ${comodinesRestantes}.`;

  if (comodin.disabled) {
    const primerBotonDisponible = Array.from(botones).find(
      boton => !boton.hidden && !boton.disabled
    );

    primerBotonDisponible?.focus();
  }
});

// Leer las preguntas desde el archivo JSON.
async function cargarPreguntas() {
  cargando = true;

  botones.forEach(boton => {
    boton.disabled = true;
  });

  respuestas.hidden = true;
  siguiente.hidden = true;
  reiniciar.hidden = true;
  pregunta.textContent = "Carregant preguntes...";
  actualizarComodin();

  try {
    // Esta ruta se calcula desde index.html.
    const respuesta = await fetch("./js/preguntas.json");

    if (!respuesta.ok) {
      throw new Error(
        `Error carregant preguntes: ${respuesta.status}`
      );
    }

    const datos = await respuesta.json();

    const opcionValida = opcion =>
      typeof opcion === "string" ||
      (
        opcion !== null &&
        typeof opcion === "object" &&
        typeof opcion.imagen === "string" &&
        opcion.imagen.trim() !== ""
      );

    const preguntasValidas =
      Array.isArray(datos) &&
      datos.length > 0 &&
      datos.every(actual =>
        actual !== null &&
        typeof actual === "object" &&
        typeof actual.texto === "string" &&
        Array.isArray(actual.opciones) &&
        actual.opciones.length === botones.length &&
        actual.opciones.every(opcionValida) &&
        Number.isInteger(actual.correcta) &&
        actual.correcta >= 0 &&
        actual.correcta < actual.opciones.length
      );

    if (!preguntasValidas) {
      throw new Error("El format de les preguntes no és vàlid.");
    }

    // Conserva los id del JSON o los asigna antes de mezclar.
    preguntas = datos.map((actual, indice) => {
      const id = Number(actual.id ?? indice + 1);
      return {
        ...actual,
        id: id,
        dificultat: obtenerDificultad(id)
      };
    });

    // Seleccionar preguntas según su dificultad.
    const faciles = mezclarLista(
      preguntas.filter(p => p.dificultat === "facil")
    ).slice(0, 10);

    const medias = mezclarLista(
      preguntas.filter(p => p.dificultat === "media")
    ).slice(0, 5);

    const dificiles = mezclarLista(
      preguntas.filter(p => p.dificultat === "dificil")
    ).slice(0, 5);

    // Combinar las 20 preguntas y mezclarlas.
    preguntas = mezclarLista([
      ...faciles,
      ...medias,
      ...dificiles
    ]);

    cargando = false;
    mostrarPregunta();
  } catch (error) {
    pregunta.textContent = "No s'han pogut carregar les preguntes.";

    mensaje.textContent =
      "Comprova js/preguntas.json i obre el joc amb Live Server.";

    console.error(error);
  }
}

cargarPreguntas();