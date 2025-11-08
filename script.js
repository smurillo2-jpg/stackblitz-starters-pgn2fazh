
const habitaciones = {
  comenzar: {
    nombre: "Entrada de la Cueva",
    tipo: "INICIO",
    descripcion: `Te detienes frente a la entrada de una cueva olvidada. El viento sopla desde su interior con un murmullo que parece pronunciar tu nombre.
Dicen que quien logra adentrarse y regresar con el artefacto del susurro podrá escuchar la verdad... o enloquecer para siempre.`,
    opciones: [
      { texto: "Entrar en la oscuridad", destino: "camino_lagrimas" },
      { texto: "Esperar y escuchar los susurros", destino: "esperar_fuera" },
      { texto: "Retroceder y abandonar la misión", destino: "retroceder" }
    ]
  },

  retroceder: {
    nombre: "El Susurro Exterior",
    tipo: "TRAMPA",
    descripcion: `Das un paso atrás, pero el suelo se abre a tus pies. 
El eco de una risa distante se mezcla con tu grito: nadie abandona la cueva sin permiso.`,
    opciones: []
  },

  esperar_fuera: {
    nombre: "El Murmullo del Umbral",
    tipo: "ZONA",
    descripcion: `Te quedas quieto. Los susurros se entrelazan hasta formar una frase: 
"Lo que buscas no brilla con la luz... sino con el miedo."
Una ráfaga helada te obliga a avanzar.`,
    opciones: [
      { texto: "Entrar finalmente", destino: "camino_lagrimas" }
    ]
  },

  camino_lagrimas: {
    nombre: "El Pasillo de las Lágrimas",
    tipo: "ZONA",
    descripcion: `Gotas caen del techo, como si la cueva misma llorara. Las paredes palpitan con vida propia.
Tres puentes aparecen ante ti.`,
    opciones: [
      { texto: "Avanzar hacia la sala de los reflejos", destino: "sala_reflejos" },
      { texto: "Cruzar un estrecho puente sobre el vacío", destino: "puente_eco" },
      { texto: "Explorar un pasadizo angosto a la izquierda", destino: "camara_silencio" }
    ]
  },

  puente_eco: {
    nombre: "El Puente del Eco",
    tipo: "TRAMPA",
    descripcion: `Cada paso resuena con un eco que no es tuyo. 
Cuando intentas mirar atrás, una sombra te imita... y te empuja.`,
    opciones: [
      { texto: "Despertar con el cuerpo dolorido en el pasillo", destino: "camino_lagrimas" }
    ]
  },

  sala_reflejos: {
    nombre: "La Sala de los Reflejos",
    tipo: "ZONA",
    descripcion: `Tu reflejo no te devuelve la mirada. En cambio, sonríe y susurra:
"Solo uno de nosotros es real. Si me tocas, sabrás quién miente."
Debes elegir con cuidado.`,
    opciones: [
      { texto: "Tocar el reflejo", destino: "camara_silencio" },
      { texto: "Huir", destino: "puente_eco" }
    ]
  },

  camara_silencio: {
    nombre: "La Cámara del Silencio",
    tipo: "ZONA",
    descripcion: `El sonido muere aquí. Tu respiración parece ajena.
En el centro, una estatua sostiene una lapida con inscripciones antiguas.`,
    opciones: [
      { texto: "Leer las inscripciones", destino: "inscripcion_riddle" },
      { texto: "Continuar por un pasaje de huesos", destino: "pasaje_huesos" }
    ]
  },

  inscripcion_riddle: {
    nombre: "El Enigma del Cuenco",
    tipo: "ACERTIJO",
    descripcion: `En la lapida hay polvol de oro y ceniza. 
Un grabado dice: "Lo que das te hace menos, lo que tomas te hace más. ¿Qué soy?"`,
    opciones: [
      { texto: "La respiración", destino: "pasaje_huesos" },
      { texto: "Respuesta incorrecta", destino: "pozo_perdido" }
    ]
  },

  pozo_perdido: {
    nombre: "El Pozo Perdido",
    tipo: "TRAMPA",
    descripcion: `El suelo se abre y caes eternamente. Tu cuerpo desaparece, pero tu voz sigue cayendo, susurrando sin fin.`,
    opciones: []
  },

  pasaje_huesos: {
    nombre: "El Pasaje de los Huesos",
    tipo: "ZONA",
    descripcion: `Calaveras empotradas en las paredes parecen observarte.
Al fondo, una puerta custodiada por símbolos brillantes, pero un eco con un tono lamentoso te llama desde un túnel más atrás.`,
    opciones: [
      { texto: "Cruzar la puerta de símbolos", destino: "camara_corazon" },
      { texto: "Descansar un momento en un rincón oscuro", destino: "refugio_oscuro" },
      { texto: "Seguir el eco lastimero por el túnel lateral", destino: "galeria_susurrante" }
    ]
  },

  galeria_susurrante: {
    nombre: "La Galería Susurrante",
    tipo: "ZONA",
    descripcion: `El túnel te lleva a una galería llena de estatuas de aventureros petrificados en poses de agonía. Los ecos parecen venir de sus labios de piedra, un coro silencioso de advertencias.`,
    opciones: [
      { texto: "Tocar una de las estatuas", destino: "trampa_petrea" },
      { texto: "Examinar el altar polvoriento del fondo", destino: "altar_olvidado" },
      { texto: "Regresar al Pasaje de los Huesos", destino: "pasaje_huesos" }
    ]
  },

  trampa_petrea: {
    nombre: "El Toque de Piedra",
    tipo: "TRAMPA",
    descripcion: `Al tocar la fría superficie, un escalofrío recorre tu brazo. Sientes tus músculos endurecerse, tu piel volverse gris y áspera. Te unes al coro silencioso de la galería, una advertencia más para los que vendrán.`,
    opciones: []
  },

  altar_olvidado: {
    nombre: "El Altar Olvidado",
    tipo: "OBJETO",
    descripcion: `En el altar polvoriento encuentras un amuleto de hueso tallado. Al recogerlo, sientes una extraña calidez, como si te protegiera de las miradas de las estatuas. Te sientes con fuerzas renovadas.`,
    opciones: [
      { texto: "Volver al pasaje con el amuleto", destino: "pasaje_huesos" }
    ]
  },

  refugio_oscuro: {
    nombre: "El Refugio Oscuro",
    tipo: "OBJETO",
    descripcion: `Encuentras un fragmento de cristal oscuro. Al sostenerlo, los susurros se calman...
por un instante. Sientes que ahora puedes soportar un poco más el miedo.`,
    opciones: [
      { texto: "Seguir adelante con el cristal en mano", destino: "camara_corazon" }
    ]
  },

  camara_corazon: {
    nombre: "La Cámara del Corazón",
    tipo: "ZONA",
    descripcion: `En el centro late un artefacto de piedra negra. 
Una voz resuena en tu mente: "Soy la verdad y la mentira. 
Tómame y saldrás... o te perderás para siempre."`,
    opciones: [
      { texto: "Tomar el artefacto", destino: "el_colapso" },
      { texto: "Rechazar la tentación", destino: "maldicion_final" }
    ]
  },

  el_colapso: {
    nombre: "El Colapso",
    tipo: "ZONA",
    descripcion: `Al tomar el artefacto, la cueva ruge. Las paredes tiemblan y el polvo cae del techo. El camino de vuelta ha desaparecido. Dos nuevos pasajes se abren en la roca viva, uno de ellos promete una salida fácil.`,
    opciones: [
      { texto: "Correr por el túnel que huele a humedad", destino: "desafio_final" },
      { texto: "Escapar por la grieta que promete aire fresco", destino: "salida_falsa" }
    ]
  },

  salida_falsa: {
    nombre: "La Salida Falsa",
    tipo: "TRAMPA",
    descripcion: `Corres hacia la luz, pero es un engaño. Es el brillo de unos ojos gigantescos que se abren en la oscuridad. El verdadero guardián te ha encontrado. El artefacto cae de tus manos mientras la oscuridad te devora.`,
    opciones: []
  },

  desafio_final: {
    nombre: "El Desafío del Guardián",
    tipo: "ACERTIJO",
    descripcion: `Llegas a una cámara circular. En el centro, una figura hecha de sombra y roca te bloquea el paso. 'Has tomado el corazón', retumba su voz, 'pero no has demostrado ser su dueño. Responde a mi última pregunta, y quizás veas el sol de nuevo.'`,
    opciones: [
      { texto: "Tu nombre", destino: "salida_verdadera" },
      { texto: "Respuesta incorrecta", destino: "prision_eterna" }
    ]
  },

  prision_eterna: {
    nombre: "Prisión Eterna",
    tipo: "TRAMPA",
    descripcion: `La figura de sombra niega lentamente. 'Indigno'. Las paredes de la cámara se cierran, sellándote para siempre con tu premio inútil. Te has convertido en el nuevo corazón de la cueva, latiendo en silencio por la eternidad.`,
    opciones: []
  },

  salida_verdadera: {
    nombre: "La Salida Verdadera",
    tipo: "ESCAPE",
    descripcion: `La figura de sombra se disuelve, abriendo un camino hacia la luz. Sales de la cueva, con el artefacto en tu mano. No solo has sobrevivido, has demostrado ser digno. Los susurros se han calmado. Ahora, eres tú quien decide qué verdades escuchar.`,
    opciones: []
  },

  maldicion_final: {
    nombre: "El Eco de la Maldición",
    tipo: "TRAMPA",
    descripcion: `La voz ríe. Todo se oscurece. 
No moriste... pero nunca saliste. 
Ahora eres uno más de los que susurran desde las paredes.`,
    opciones: []
  }
};

let habitacionActual = "comenzar";

function mostrarHabitacion() {
  const habitacion = habitaciones[habitacionActual];
  const descripcionElem = document.getElementById("description");
  const opcionesElem = document.getElementById("options");

  descripcionElem.textContent = habitacion.descripcion;
  opcionesElem.innerHTML = "";

  if (habitacion.opciones.length === 0) {
    const finMensaje = document.createElement("p");
    finMensaje.textContent = "Fin del juego.";
    opcionesElem.appendChild(finMensaje);
    return;
  }

  habitacion.opciones.forEach(opcion => {
    const boton = document.createElement("button");
    boton.textContent = opcion.texto;
    boton.onclick = () => {
      habitacionActual = opcion.destino;
      mostrarHabitacion();
    };
    opcionesElem.appendChild(boton);
  });
}

mostrarHabitacion();
