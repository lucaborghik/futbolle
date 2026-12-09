"use strict";

function iniciarContacto() {
  document.getElementById("contactForm").addEventListener("submit", validarContacto);
  document.getElementById("closeContactModal").addEventListener("click", cerrarModalContacto);
  document.getElementById("contactThemeToggle").addEventListener("click", cambiarTemaContacto);
  if (localStorage.getItem("futbolleTema") === "oscuro") {
    document.body.className = "dark-theme";
  }
}

function validarContacto(evento) {
  var nombre = null;
  var correo = null;
  var mensaje = null;
  var expresionCorreo = null;
  var expresionNombre = null;
  evento.preventDefault();
  nombre = document.getElementById("contactName").value.trim();
  correo = document.getElementById("contactEmail").value.trim();
  mensaje = document.getElementById("contactMessage").value.trim();
  expresionCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  expresionNombre = /^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑ ]+$/;
  if (!expresionNombre.test(nombre)) {
    document.getElementById("contactError").textContent = "El nombre solo puede contener caracteres alfanumericos.";
    return;
  }
  if (!expresionCorreo.test(correo)) {
    document.getElementById("contactError").textContent = "Ingresa un correo electronico valido.";
    return;
  }
  if (mensaje.length <= 5) {
    document.getElementById("contactError").textContent = "El mensaje debe tener mas de 5 caracteres.";
    return;
  }
  document.getElementById("contactError").textContent = "";
  document.getElementById("contactModal").className = "modal";
  window.location.href = "mailto:" + correo + "?subject=" +
    encodeURIComponent("Consulta desde Futbolle") + "&body=" +
    encodeURIComponent("Nombre: " + nombre + "\nCorreo: " + correo + "\n\n" + mensaje);
}

function cerrarModalContacto() {
  document.getElementById("contactModal").className = "modal hidden";
}

function cambiarTemaContacto() {
  var tema = "";
  if (document.body.className === "dark-theme") {
    document.body.className = "";
    tema = "claro";
  } else {
    document.body.className = "dark-theme";
    tema = "oscuro";
  }
  localStorage.setItem("futbolleTema", tema);
  document.getElementById("contactThemeToggle").textContent = tema === "oscuro" ? "Claro" : "Oscuro";
}

window.addEventListener("load", iniciarContacto);
