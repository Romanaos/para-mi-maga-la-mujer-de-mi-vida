function mostrarSeccion(id) {
  document.querySelectorAll('.pantalla').forEach(sec => {
    sec.classList.remove('activa');
  });

  const destino = document.getElementById(id);
  destino.classList.add('activa');
}


// QUIZ
const preguntas = [
  {
    texto: "¿Dónde interactuamos por primera vez?",
    opciones: ["Tik Tok", "Instagram", "Discord"],
    correcta: [0]
  },
  {
    texto: "¿Qué es lo que más amo de vos?",
    opciones: ["Tu sonrisa", "Tu forma de ser","Como me tratas", "Todo"],
    correcta: [3]
  },
  {
    texto: "¿PAPOI?",
    opciones: ["SISI", "ÑAM ÑAM", "YAP YAP"],
    correcta: [0, 1, 2]
  },
  {
    texto: "¿Cuando nos casamos?",
    opciones: ["Hoy", "Mañana", "En cualquier momento"],
    correcta: [0, 1, 2] 
  },
  {
    texto: "¿Te gusto?",
    opciones: ["SII", "Te garcho?", "ahhh casi"],
    correcta: [0]
  }
];

let indice = 0;

function cargarPregunta() {
  const pregunta = preguntas[indice];
  document.getElementById("pregunta").innerText = pregunta.texto;

  const opcionesDiv = document.getElementById("opciones");
  opcionesDiv.innerHTML = "";

  pregunta.opciones.forEach((opcion, i) => {
    const btn = document.createElement("button");
    btn.innerText = opcion;
    btn.onclick = () => responder(i);
    opcionesDiv.appendChild(btn);
  });
}

function responder(opcionElegida) {
  const correcta = preguntas[indice].correcta;

  if (Array.isArray(correcta)) {
    if (correcta.includes(opcionElegida)) {
      alert("Bueeena la tenes re clara 💖");
    } else {
      alert("Casi bot, vos la sabes 😘");
    }
  } else {
    if (opcionElegida === correcta) {
      alert("Bueeena la tenes re clara 💖");
    } else {
      alert("Casi bot, vos la sabes 😘");
    }
  }
}



function siguientePregunta() {
  indice++;
  if (indice < preguntas.length) {
    cargarPregunta();
  } else {
    mostrarSeccion("final");
  }
}

// Cargar primera pregunta
cargarPregunta();
