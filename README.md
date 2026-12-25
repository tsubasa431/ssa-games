# SSA Games

El salón arcade con los juegos que creamos nosotros: https://ssagames.net. Página en 12 idiomas.

## Qué hay dentro

- `index.html`: la página (diseño y programa).
- `idiomas.js`: todos los textos en 12 idiomas.
- `juegos.js`: la lista de juegos con sus descripciones traducidas.
- `portadas/`, `cartel.jpg` y `cartel-ancho.jpg`: las imágenes de la página.
- `juegos/<id>/index.html`: el código completo de cada juego, con todo lo que necesita en su carpeta.

| Juego | Carpeta |
| --- | --- |
| Bestikart: carrera | `juegos/bestikart/` |
| Bestikart Fútbol | `juegos/bestikart-futbol/` |
| Estrella de la moda (2D y 3D) | `juegos/estrella-de-la-moda/` |
| The Cool Party | `juegos/party/` |
| Hide and Seek | `juegos/hide-and-seek/` |

## Cómo probarla en tu ordenador

Descarga el código (**Code > Download ZIP**), descomprímelo y, dentro de la carpeta, ejecuta `python3 -m http.server`. Después abre http://localhost:8000.

## Para tener en cuenta

- El progreso se guarda en el navegador de cada persona (localStorage). No pasa de un aparato a otro.
- Para añadir un juego, pon su carpeta en `juegos/` y escríbelo en `juegos.js`.
- Estrella de la moda se juega contra rivales automáticas. Para jugar en línea con otras personas haría falta un servidor de salas.
- Las letras Lilita One, Nunito y Baloo 2 vienen de Google Fonts. Sin internet se usa otra letra.
- `three.min.js` es la biblioteca three.js (licencia MIT, https://threejs.org).

## Derechos de autor

© 2026 Samuel Saavedra Amaya y Sarah Saavedra Amaya. Todos los derechos reservados.

La biblioteca three.js y las letras de Google Fonts pertenecen a sus autores y conservan sus propias licencias.
