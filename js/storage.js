"use strict";

var HISTORIAL_CLAVE = "futbolleHistorial";

function cargarHistorial() {
  var historial = localStorage.getItem(HISTORIAL_CLAVE);
  if (historial === null) {
    return [];
  }
  try {
    return JSON.parse(historial);
  } catch (error) {
    return [];
  }
}

function guardarPartida(partida) {
  var historial = cargarHistorial();
  historial.push(partida);
  localStorage.setItem(HISTORIAL_CLAVE, JSON.stringify(historial));
}
