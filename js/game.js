"use strict";

var intentoMaximo = 8;
var jugadorHumano = "Invitado";
var jugadorSecreto = null;
var intentosUsados = 0;
var intentosRealizados = [];
var partidaActiva = false;
var temporizador = null;
var segundosTranscurridos = 0;
var elementoBusqueda = null;
var elementoSugerencias = null;
var elementoTablero = null;
var elementoContador = null;
var elementoTemporizador = null;
var elementoMensaje = null;
var elementoNombreJugador = null;
var elementoModalNombre = null;
var elementoModalResultado = null;
var elementoModalHistorial = null;
var elementoPistaFoto = null;
var elementoFotoSecreta = null;
var elementoPistaProgresiva = null;
var elementoDificultad = null;

function iniciarAplicacion() {
  elementoBusqueda = document.getElementById("playerSearch");
  elementoSugerencias = document.getElementById("suggestionList");
  elementoTablero = document.getElementById("attemptBoard");
  elementoContador = document.getElementById("attemptCounter");
  elementoTemporizador = document.getElementById("timer");
  elementoMensaje = document.getElementById("gameMessage");
  elementoNombreJugador = document.getElementById("playerNameDisplay");
  elementoModalNombre = document.getElementById("nameModal");
  elementoModalResultado = document.getElementById("resultModal");
  elementoModalHistorial = document.getElementById("historyModal");
  elementoPistaFoto = document.getElementById("photoHint");
  elementoFotoSecreta = document.getElementById("secretPhoto");
  elementoPistaProgresiva = document.getElementById("progressHint");
  elementoDificultad = document.getElementById("difficultySelect");

  document.getElementById("guessForm").addEventListener("submit", registrarIntento);
  elementoBusqueda.addEventListener("input", buscarSugerencias);
  elementoBusqueda.addEventListener("keydown", ocultarSugerenciasTeclado);
  document.getElementById("restartButton").addEventListener("click", reiniciarPartida);
  document.getElementById("startForm").addEventListener("submit", iniciarDesdeNombre);
  document.getElementById("closeResultButton").addEventListener("click", cerrarResultado);
  document.getElementById("historyButton").addEventListener("click", abrirHistorial);
  document.getElementById("closeHistoryButton").addEventListener("click", cerrarHistorial);
  document.getElementById("historySort").addEventListener("change", ordenarHistorial);
  document.getElementById("themeToggle").addEventListener("click", cambiarTema);
  elementoDificultad.addEventListener("change", reiniciarPartida);

  if (localStorage.getItem("futbolleTema") === "oscuro") {
    document.body.className = "dark-theme";
  }
  elementoModalNombre.className = "modal";
  elementoBusqueda.disabled = true;
  document.getElementById("guessButton").disabled = true;
  document.getElementById("humanName").focus();
}

function iniciarDesdeNombre(evento) {
  var nombre = null;
  var error = null;
  evento.preventDefault();
  nombre = document.getElementById("humanName").value.trim();
  error = document.getElementById("startError");
  if (nombre.length < 3) {
    error.textContent = "Ingresa un nombre de al menos 3 caracteres.";
    return;
  }
  jugadorHumano = nombre;
  elementoNombreJugador.textContent = "Jugador: " + jugadorHumano;
  elementoModalNombre.className = "modal hidden";
  elementoBusqueda.disabled = false;
  document.getElementById("guessButton").disabled = false;
  reiniciarPartida();
}

function reiniciarPartida() {
  if (temporizador !== null) {
    window.clearInterval(temporizador);
  }
  intentosUsados = 0;
  intentosRealizados = [];
  segundosTranscurridos = 0;
  partidaActiva = false;
  elementoTablero.innerHTML = "";
  elementoMensaje.textContent = "";
  elementoBusqueda.value = "";
  elementoSugerencias.className = "suggestions hidden";
  elementoPistaFoto.className = "photo-hint hidden";
  elementoPistaProgresiva.className = "progress-hint hidden";
  elementoTemporizador.textContent = "Tiempo: 00:00";
  actualizarIntentosRestantes();
  elementoDificultad.disabled = false;
  elementoBusqueda.disabled = false;
  document.getElementById("guessButton").disabled = false;
  obtenerJugadorAleatorio().then(configurarNuevaPartida).catch(mostrarErrorRed);
}

function configurarNuevaPartida(jugador) {
  jugadorSecreto = jugador;
  partidaActiva = true;
  elementoDificultad.disabled = true;
  if (elementoDificultad.value === "facil") {
    elementoPistaFoto.className = "photo-hint";
    elementoFotoSecreta.src = jugador.photo;
    elementoFotoSecreta.style.filter = "blur(12px)";
  } else if (elementoDificultad.value === "medio") {
    elementoPistaProgresiva.className = "progress-hint";
  }
  elementoBusqueda.focus();
}

function buscarSugerencias() {
  var texto = elementoBusqueda.value.trim();
  if (texto.length < 2) {
    elementoSugerencias.innerHTML = "";
    elementoSugerencias.className = "suggestions hidden";
    return;
  }
  buscarJugadores(texto, 8).then(mostrarSugerencias).catch(mostrarErrorRed);
}

function mostrarSugerencias(jugadores) {
  var indice = 0;
  var elemento = null;
  var imagen = null;
  var texto = null;
  elementoSugerencias.innerHTML = "";
  if (jugadores.length === 0) {
    elementoSugerencias.className = "suggestions hidden";
    return;
  }
  for (indice = 0; indice < jugadores.length; indice += 1) {
    elemento = document.createElement("li");
    elemento.setAttribute("role", "option");
    elemento.tabIndex = 0;
    elemento.dataset.playerId = jugadores[indice].id;
    elemento.dataset.playerName = jugadores[indice].name;
    imagen = document.createElement("img");
    imagen.src = jugadores[indice].photo;
    imagen.alt = "";
    texto = document.createElement("span");
    texto.textContent = jugadores[indice].name;
    elemento.appendChild(imagen);
    elemento.appendChild(texto);
    elemento.addEventListener("mousedown", seleccionarSugerencia);
    elemento.addEventListener("keydown", seleccionarSugerenciaTeclado);
    elementoSugerencias.appendChild(elemento);
  }
  elementoSugerencias.className = "suggestions";
}

function seleccionarSugerencia(evento) {
  evento.preventDefault();
  elementoBusqueda.value = evento.currentTarget.dataset.playerName;
  elementoBusqueda.dataset.playerId = evento.currentTarget.dataset.playerId;
  elementoSugerencias.className = "suggestions hidden";
}

function seleccionarSugerenciaTeclado(evento) {
  if (evento.key === "Enter") {
    seleccionarSugerencia(evento);
  }
}

function ocultarSugerenciasTeclado(evento) {
  if (evento.key === "Escape") {
    elementoSugerencias.className = "suggestions hidden";
  }
}

function registrarIntento(evento) {
  var nombre = null;
  var jugadorSeleccionado = null;
  var texto = null;
  evento.preventDefault();
  if (!partidaActiva) {
    elementoMensaje.textContent = "Espera a que cargue el jugador secreto.";
    return;
  }
  nombre = elementoBusqueda.value.trim();
  if (nombre.length < 3) {
    elementoMensaje.textContent = "El nombre debe tener al menos 3 letras.";
    return;
  }
  jugadorSeleccionado = elementoBusqueda.dataset.playerId;
  if (jugadorSeleccionado === undefined) {
    elementoMensaje.textContent = "Selecciona un jugador existente del autocompletado.";
    return;
  }
  texto = elementoBusqueda.value.trim().toLowerCase();
  if (yaFueIntentado(texto)) {
    elementoMensaje.textContent = "Ese jugador ya fue intentado en esta partida.";
    return;
  }
  elementoBusqueda.dataset.playerId = "";
  buscarJugadorPorNombre(nombre).then(procesarIntento).catch(mostrarErrorRed);
}

function buscarJugadorPorNombre(nombre) {
  return buscarJugadores(nombre, 25).then(function (jugadores) {
    var coincidencia = null;
    var indice = 0;
    for (indice = 0; indice < jugadores.length; indice += 1) {
      if (jugadores[indice].name.toLowerCase() === nombre.toLowerCase()) {
        coincidencia = jugadores[indice];
        break;
      }
    }
    if (coincidencia === null) {
      throw new Error("El nombre seleccionado no existe en el dataset.");
    }
    return coincidencia;
  });
}

function yaFueIntentado(nombre) {
  var indice = 0;
  for (indice = 0; indice < intentosRealizados.length; indice += 1) {
    if (intentosRealizados[indice].name.toLowerCase() === nombre) {
      return true;
    }
  }
  return false;
}

function procesarIntento(jugadorIntentado) {
  var acertado = false;
  if (temporizador === null) {
    temporizador = window.setInterval(actualizarTemporizador, 1000);
  }
  intentosUsados += 1;
  intentosRealizados.push(jugadorIntentado);
  acertado = jugadorIntentado.id === jugadorSecreto.id;
  agregarFilaIntento(jugadorIntentado);
  actualizarPistasAdicionales();
  elementoBusqueda.value = "";
  elementoBusqueda.dataset.playerId = "";
  elementoSugerencias.className = "suggestions hidden";
  actualizarIntentosRestantes();
  if (acertado) {
    finalizarPartida(true);
  } else if (intentosUsados >= intentoMaximo) {
    finalizarPartida(false);
  } else {
    elementoMensaje.textContent = "Intento registrado.";
  }
}

function agregarFilaIntento(jugador) {
  var fila = null;
  fila = document.createElement("div");
  fila.className = "attempt-row";
  fila.appendChild(crearCeldaJugador(jugador));
  fila.appendChild(crearCeldaComparacion(jugador.nationality, jugadorSecreto.nationality));
  fila.appendChild(crearCeldaComparacion(jugador.club, jugadorSecreto.club));
  fila.appendChild(crearCeldaComparacion(jugador.position, jugadorSecreto.position));
  fila.appendChild(crearCeldaNumero(jugador.age, jugadorSecreto.age));
  fila.appendChild(crearCeldaNumero(jugador.overall, jugadorSecreto.overall));
  fila.appendChild(crearCeldaNumero(jugador.heightCm, jugadorSecreto.heightCm));
  elementoTablero.insertBefore(fila, elementoTablero.firstChild);
}

function crearCeldaJugador(jugador) {
  var celda = null;
  var imagen = null;
  celda = document.createElement("div");
  celda.className = "attempt-cell attempt-player";
  imagen = document.createElement("img");
  imagen.src = jugador.photo;
  imagen.alt = jugador.name;
  celda.appendChild(imagen);
  celda.appendChild(document.createTextNode(jugador.name));
  return celda;
}

function crearCeldaComparacion(valorIntento, valorSecreto) {
  var celda = null;
  celda = document.createElement("div");
  celda.className = "attempt-cell";
  celda.textContent = valorIntento;
  if (valorIntento === valorSecreto) {
    celda.className = "attempt-cell correct";
  }
  return celda;
}

function crearCeldaNumero(valorIntento, valorSecreto) {
  var celda = null;
  celda = document.createElement("div");
  celda.className = "attempt-cell";
  if (valorIntento === valorSecreto) {
    celda.className = "attempt-cell correct";
    celda.textContent = valorIntento + " =";
  } else if (valorIntento < valorSecreto) {
    celda.className = "attempt-cell up";
    celda.textContent = valorIntento + " ↑";
  } else {
    celda.className = "attempt-cell down";
    celda.textContent = valorIntento + " ↓";
  }
  return celda;
}

function actualizarPistasAdicionales() {
  var dificultad = elementoDificultad.value;
  var blur = 12;
  var mensaje = "";
  if (dificultad === "facil") {
    blur = Math.max(0, 12 - intentosUsados * 2);
    elementoFotoSecreta.style.filter = "blur(" + blur + "px)";
  } else if (dificultad === "medio") {
    mensaje = "Pista progresiva: ";
    if (intentosUsados >= 2) {
      mensaje += "altura " + jugadorSecreto.heightCm + " cm.";
    }
    if (intentosUsados >= 4) {
      mensaje += " | edad " + jugadorSecreto.age + " años.";
    }
    if (intentosUsados >= 6) {
      mensaje += " | overall " + jugadorSecreto.overall + ".";
    }
    elementoPistaProgresiva.textContent = mensaje;
  }
}

function actualizarTemporizador() {
  var minutos = 0;
  var resto = 0;
  segundosTranscurridos += 1;
  minutos = Math.floor(segundosTranscurridos / 60);
  resto = segundosTranscurridos % 60;
  elementoTemporizador.textContent = "Tiempo: " + completarCero(minutos) + ":" + completarCero(resto);
}

function completarCero(numero) {
  if (numero < 10) {
    return "0" + numero;
  }
  return String(numero);
}

function actualizarIntentosRestantes() {
  elementoContador.textContent = "Intentos restantes: " + (intentoMaximo - intentosUsados);
}

function finalizarPartida(gano) {
  var puntaje = 0;
  var titulo = "";
  var texto = "";
  var fecha = new Date();
  partidaActiva = false;
  elementoBusqueda.disabled = true;
  document.getElementById("guessButton").disabled = true;
  elementoDificultad.disabled = false;
  window.clearInterval(temporizador);
  temporizador = null;
  if (gano) {
    puntaje = calcularPuntaje();
    titulo = "Ganaste";
    texto = "Adivinaste a " + jugadorSecreto.name + " en " + intentosUsados + " intento(s). Puntaje: " + puntaje + ".";
  } else {
    titulo = "Perdiste";
    texto = "El jugador secreto era " + jugadorSecreto.name + ".";
  }
  document.getElementById("resultTitle").textContent = titulo;
  document.getElementById("resultText").textContent = texto;
  elementoModalResultado.className = "modal";
  guardarPartida({
    nombreJugador: jugadorHumano,
    jugadorSecreto: jugadorSecreto.name,
    resultado: gano ? "Gano" : "Perdio",
    intentos: intentosUsados,
    duracion: segundosTranscurridos,
    puntaje: puntaje,
    dificultad: elementoDificultad.value,
    fechaHora: fecha.toISOString()
  });
}

function calcularPuntaje() {
  var base = 60;
  var bonus = 0;
  var puntaje = 0;
  if (elementoDificultad.value === "medio") {
    base = 80;
  } else if (elementoDificultad.value === "dificil") {
    base = 100;
  }
  if (segundosTranscurridos < 60) {
    bonus = 20;
  } else if (segundosTranscurridos < 120) {
    bonus = 10;
  }
  puntaje = base - ((intentosUsados - 1) * 10) + bonus;
  if (puntaje < 10) {
    puntaje = 10;
  }
  return puntaje;
}

function cerrarResultado() {
  elementoModalResultado.className = "modal hidden";
}

function abrirHistorial() {
  elementoModalHistorial.className = "modal";
  mostrarHistorial();
}

function cerrarHistorial() {
  elementoModalHistorial.className = "modal hidden";
}

function ordenarHistorial() {
  mostrarHistorial();
}

function mostrarHistorial() {
  var historial = cargarHistorial();
  var tipoOrden = document.getElementById("historySort").value;
  var contenedor = document.getElementById("historyList");
  var indice = 0;
  contenedor.innerHTML = "";
  if (tipoOrden === "intentos") {
    historial.sort(function (a, b) {
      return a.intentos - b.intentos;
    });
  } else {
    historial.sort(function (a, b) {
      return new Date(b.fechaHora).getTime() - new Date(a.fechaHora).getTime();
    });
  }
  if (historial.length === 0) {
    contenedor.textContent = "Todavia no hay partidas registradas.";
    return;
  }
  for (indice = 0; indice < historial.length; indice += 1) {
    contenedor.appendChild(crearElementoHistorial(historial[indice]));
  }
}

function crearElementoHistorial(partida) {
  var elemento = null;
  var fecha = null;
  elemento = document.createElement("div");
  elemento.className = "history-item";
  fecha = new Date(partida.fechaHora);
  elemento.textContent = partida.nombreJugador + " | " + partida.jugadorSecreto + " | " +
    partida.resultado + " | " + partida.intentos + " intentos | " +
    completarCero(Math.floor(partida.duracion / 60)) + ":" +
    completarCero(partida.duracion % 60) + " | " + fecha.toLocaleString("es-AR") +
    " | " + partida.puntaje + " puntos";
  return elemento;
}

function cambiarTema() {
  var tema = "";
  if (document.body.className === "dark-theme") {
    document.body.className = "";
    tema = "claro";
  } else {
    document.body.className = "dark-theme";
    tema = "oscuro";
  }
  localStorage.setItem("futbolleTema", tema);
  document.getElementById("themeToggle").textContent = tema === "oscuro" ? "Claro" : "Oscuro";
}

function mostrarErrorRed(error) {
  var titulo = null;
  var texto = null;
  titulo = document.getElementById("resultTitle");
  texto = document.getElementById("resultText");
  titulo.textContent = "Error de conexion";
  texto.textContent = error.message || "No se pudo conectar con el servicio de jugadores.";
  elementoModalResultado.className = "modal";
}

window.addEventListener("load", iniciarAplicacion);
