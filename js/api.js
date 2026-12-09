"use strict";

var API_BASE_URL = "https://futbolle-daw-uai-2026.onrender.com/api/players";

function buscarJugadores(texto, limite) {
  var url = API_BASE_URL + "/search?q=" + encodeURIComponent(texto) + "&limit=" + limite;
  return fetch(url).then(function (respuesta) {
    if (!respuesta.ok) {
      throw new Error("No se pudo consultar el listado de jugadores.");
    }
    return respuesta.json();
  });
}

function obtenerJugadorAleatorio() {
  var url = API_BASE_URL + "/random";
  return fetch(url).then(function (respuesta) {
    if (!respuesta.ok) {
      throw new Error("No se pudo obtener el jugador secreto.");
    }
    return respuesta.json();
  });
}
