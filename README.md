# Futbolle

Futbolle es un juego web de adivinanza de jugadores de fútbol, desarrollado como proyecto final individual para la materia Desarrollo y Arquitecturas Web 2026 de la Universidad Abierta Interamericana (UAI).

El objetivo es descubrir qué jugador seleccionó aleatoriamente el sistema mediante pistas y comparaciones de atributos.

## Demo online

**Jugar:** https://lucaborghik.github.io/futbolle/

**Repositorio:** https://github.com/lucaborghik/futbolle

## ¿Cómo jugar?

1. Ingresar el nombre del jugador para comenzar la partida.
2. Escribir al menos dos letras en el buscador para recibir sugerencias.
3. Seleccionar un jugador de la lista para registrar un intento.
4. Observar las pistas visuales de cada atributo:
   - Nacionalidad.
   - Club.
   - Posición.
   - Edad.
   - Overall.
   - Altura.
5. Adivinar el jugador secreto antes de agotar los 8 intentos disponibles.

El juego indica si cada atributo coincide, si el jugador secreto tiene un valor mayor o menor y actualiza el contador de intentos restantes.

También permite reiniciar la partida sin recargar la página.

## Ejecutar localmente

Para ejecutar el proyecto en un entorno local:

1. Descargar o clonar el repositorio.
2. Abrir una terminal dentro de la carpeta del proyecto.
3. Ejecutar un servidor local:

```bash
python -m http.server 8000
```

4. Abrir en el navegador:

```text
http://localhost:8000
```

## Tecnologías utilizadas

- HTML5.
- CSS3.
- Flexbox.
- JavaScript ES5.
- API REST proporcionada por la cátedra.
- Fetch API.
- LocalStorage.

## API utilizada

El proyecto obtiene los datos de jugadores mediante los siguientes endpoints:

**Búsqueda de jugadores:**

https://futbolle-daw-uai-2026.onrender.com/api/players/search?q=&limit=8

**Jugador aleatorio:**

https://futbolle-daw-uai-2026.onrender.com/api/players/random

La comparación de atributos se realiza en el frontend mediante JavaScript.

## Estructura del proyecto

```text
futbolle/
├── css/
│   ├── reset.css
│   └── styles.css
├── js/
│   ├── api.js
│   ├── contact.js
│   ├── game.js
│   └── storage.js
├── .gitignore
├── contacto.html
├── index.html
└── README.md
```

## Publicación

El proyecto está publicado mediante GitHub Pages:

https://lucaborghik.github.io/futbolle/

Desarrollado como proyecto final individual de Desarrollo y Arquitecturas Web 2026.