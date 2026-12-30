# SSA Games

El salón arcade con los juegos que creamos nosotros: https://ssagames.net. Página en 12 idiomas.

## Qué hay dentro

- `index.html`: la página (diseño y programa).
- `idiomas.js`: todos los textos en 12 idiomas.
- `juegos.js`: la lista de juegos con sus descripciones traducidas.
- `portadas/`, `cartel.jpg` y `cartel-ancho.jpg`: las imágenes de la página.
- `aprende/`: la sección «Aprende cómo funciona», con lecciones animadas en español.
- `nube/`: guarda los perfiles de «Aprende» en Cloud Firestore.
- `admin/`: el panel de administración. `privacidad/`: qué datos se guardan.
- `firestore.rules`: las reglas de seguridad de la base de datos. `pruebas/`: sus pruebas.
- `juegos/<id>/index.html`: el código completo de cada juego, con todo lo que necesita en su carpeta.

| Juego | Carpeta |
| --- | --- |
| Bestikart: carrera | `juegos/bestikart/` |
| Bestikart Fútbol | `juegos/bestikart-futbol/` |
| Estrella de la moda (2D y 3D) | `juegos/estrella-de-la-moda/` |
| The Cool Party | `juegos/party/` |
| Hide and Seek | `juegos/hide-and-seek/` |
| Monstris | `juegos/monstris/` |
| Cocina Estrella | `juegos/cocina-estrella/` |
| Pinta Pinta Pinta | `juegos/pinta-pinta-pinta/` |
| Estrella del baile | `juegos/estrella-del-baile/` |
| Olimpiadas chibi | `juegos/olimpiadas-chibi/` |

## Cómo probarla en tu ordenador

Descarga el código (**Code > Download ZIP**), descomprímelo y, dentro de la carpeta, ejecuta `python3 -m http.server`. Después abre http://localhost:8000.

## Cómo colaborar y crear juegos nuevos

Cada juego es una página web independiente dentro de su propia carpeta. No hay que instalar nada ni compilar: basta con un editor de texto y un navegador.

### 1. Prepara tu copia

- **Si tienes permiso en el repositorio**, clónalo y crea una rama:

  ```bash
  git clone https://github.com/tsubasa431/ssa-games.git
  cd ssa-games
  git switch -c mi-juego
  ```

- **Si no lo tienes**, pulsa **Fork** en GitHub y haz lo mismo con tu copia.

### 2. Crea el juego

Haz una carpeta en `juegos/` con un nombre corto, en minúsculas, sin espacios ni acentos. Dentro va un `index.html` y todo lo que el juego necesite:

```text
juegos/mi-juego/index.html
portadas/mi-juego.jpg
```

Ten en cuenta:

- Usa rutas relativas, como `personajes.js`, y no `/personajes.js`.
- El juego se abre dentro de un marco de la página. Debe adaptarse al tamaño de la ventana y funcionar con teclado y con pantalla táctil.
- Si guarda el progreso en `localStorage`, usa una clave propia, como `mi-juego-v1`. Todos los juegos comparten el mismo almacén, y una clave repetida borraría los datos de otro.
- La portada mide 960 × 660 píxeles, como las demás.
- Usa solo imágenes, música y código que sean tuyos o que tengas permiso para usar.

### 3. Añádelo a la página

Copia este bloque al final de la lista de `juegos.js`, con una coma después del juego anterior:

```js
{
  "id": "mi-juego",
  "nombre": "Mi juego",
  "enlace": "https://ssagames.net/juegos/mi-juego/",
  "progreso": ["mi-juego-v1"],
  "texto": "De qué trata, en una frase.",
  "tipo": "aventura",
  "jugadores": "1 jugador",
  "portada": "portadas/mi-juego.jpg",
  "creado": 6,
  "nombres": { "es": "Mi juego", "en": "My Game" },
  "tr": {
    "en": ["What it is about, in one sentence.", "1 player"]
  }
}
```

- `id` es igual que el nombre de la carpeta y no se puede repetir.
- `progreso` son las claves que borra el botón «Empezar de nuevo». Si el juego no guarda nada, quita esa línea.
- `tipo` es uno de los que aparecen en `TIPOS`, dentro de `index.html`: por ejemplo `carreras`, `deportes`, `moda`, `fiesta` o `aventura`.
- `creado` es el número siguiente al del último juego.
- `nombres` y `tr` son las traducciones. Si falta un idioma, se muestra el texto en español.

### 4. Pruébalo

Ejecuta `python3 -m http.server` en la carpeta del proyecto y abre http://localhost:8000. Comprueba que la máquina aparece, que el juego se abre y que se ve bien también en un móvil.

### 5. Envíalo

```bash
git add juegos/mi-juego portadas/mi-juego.jpg juegos.js
git commit -m "Añade Mi juego"
git push -u origin mi-juego
```

Después abre un **pull request** en GitHub. Otra persona lo revisa y, al unirlo a `main`, el juego se publica solo.

## Cómo se publica la página

Cada cambio que llega a la rama `main` se publica solo. Nadie tiene que ejecutar nada en su ordenador.

```mermaid
flowchart TD
    A["👩‍💻 Cambiamos un juego o la página"] -->|"git push o edición en github.com"| GH

    subgraph GH["GitHub"]
        B["📦 Repositorio ssa-games<br/>rama main"] -->|"el cambio activa"| C["⚙️ GitHub Actions<br/>copia el código"]
    end

    subgraph GO["Google"]
        D["🔐 Google Cloud<br/>comprueba que es nuestro repositorio"]
        E["🔥 Firebase Hosting<br/>guarda y sirve la página"]
    end

    C -->|"1. pide permiso"| D
    D -->|"2. da un permiso temporal"| C
    C -->|"3. sube los archivos"| E
    E --> F["🌍 ssagames.net"]
    F --> G["🎮 Jugadores"]
```

1. **Guardamos el cambio en GitHub**, en la rama `main`.
2. **GitHub Actions se pone en marcha** y sigue los pasos de `.github/workflows/firebase-hosting-merge.yml`.
3. **Google comprueba quién es.** Solo acepta la rama `main` de este repositorio y da un permiso temporal, así que no hay ninguna clave guardada.
4. **Firebase Hosting recibe los archivos** y publica la nueva versión en https://ssagames.net. `firebase.json` indica qué archivos no se publican.

Suele tardar alrededor de un minuto. Después, basta con recargar la página para ver el cambio: `firebase.json` pide al navegador que compruebe siempre si hay una versión nueva.

Para ver si ha funcionado, abre la pestaña [**Actions**](https://github.com/tsubasa431/ssa-games/actions): verde es publicado y rojo es que algo falló. Si falla, la página sigue mostrando la última versión buena.

## Cómo funciona el dominio

Los ordenadores se encuentran por números, llamados direcciones IP. El **DNS** es como la agenda de contactos de internet: buscas un nombre, `ssagames.net`, y te da su número.

```mermaid
sequenceDiagram
    actor J as 🎮 Jugador
    participant D as 📒 Servidor DNS
    participant G as 🗂️ DNS de Google<br/>(guarda nuestros registros)
    participant F as 🔥 Firebase Hosting

    J->>D: ¿Dónde está ssagames.net?
    D->>G: ¿Qué dirección tiene?
    G-->>D: 199.36.158.100
    D-->>J: 199.36.158.100
    J->>F: Quiero ver ssagames.net
    F-->>J: La página, por conexión segura (https)
```

El servidor DNS recuerda la respuesta unos minutos, así que no tiene que preguntar cada vez.

### Cómo se conecta el dominio con Firebase

Hay tres piezas:

| Pieza | Qué hace |
| --- | --- |
| Registro del dominio | Reserva el nombre `ssagames.net`. Se renueva cada año. |
| DNS de Google | Guarda los registros que dicen adónde lleva el nombre. |
| Firebase Hosting | Guarda la página y se la envía a los jugadores. |

Estos son los registros que las unen:

| Tipo | Nombre | Valor | Para qué sirve |
| --- | --- | --- | --- |
| `A` | `ssagames.net` | `199.36.158.100` | Lleva a los visitantes a Firebase Hosting. |
| `TXT` | `ssagames.net` | `hosting-site=ssagames` | Demuestra a Firebase que el dominio es nuestro e indica qué sitio debe mostrar. |

Si hubiera que conectarlo de nuevo:

1. En la [consola de Firebase](https://console.firebase.google.com/project/ssagames/hosting), abre **Hosting** y elige **Agregar dominio personalizado**.
2. Escribe `ssagames.net`. Firebase muestra los registros que necesita.
3. Copia esos registros en el DNS del dominio.
4. Espera a que Firebase los compruebe. Puede tardar desde unos minutos hasta 24 horas. Después crea y renueva solo el certificado de seguridad del `https`.

**Importante:** publicar juegos no cambia el DNS. Si se borran estos registros o caduca el dominio, `ssagames.net` deja de funcionar, aunque la página sigue en https://ssagames.web.app.

La dirección `www.ssagames.net` no está configurada. Para usarla habría que añadirla en Firebase como otro dominio.

## Aprende cómo funciona todo

En https://ssagames.net/aprende/ hay lecciones animadas para aprender jugando y un reto con preguntas, puntos e insignias.

En [**APRENDE.md**](APRENDE.md) hay una guía con diagramas, para empezar desde cero: cómo funciona una página web, qué es programar, cómo están hechos nuestros juegos, y qué son la IA y los agentes.

## Para tener en cuenta

- El progreso de los juegos se guarda en el navegador de cada persona (localStorage) y no pasa de un aparato a otro. Los puntos de «Aprende» sí pueden pasar, con un perfil sin datos personales y su código secreto.
- GitHub Actions publica la página, pero no las reglas. Si cambias `firestore.rules`, pruébalas con `firebase emulators:exec --only firestore --project demo-ssagames "node pruebas/reglas.mjs"` (necesita Java 21) y publícalas con `firebase deploy --only firestore:rules --project ssagames`.
- Estrella de la moda se juega contra rivales automáticas. Para jugar en línea con otras personas haría falta un servidor de salas.
- En Cocina Estrella se puede jugar solo o por turnos en el mismo aparato. El modo en línea con código solo funciona en la versión de Claude, porque usa sus salas; aquí el juego lo avisa y ofrece jugar por turnos.
- Las letras Lilita One, Nunito y Baloo 2 vienen de Google Fonts. Sin internet se usa otra letra.
- `three.min.js` es la biblioteca three.js (licencia MIT, https://threejs.org).

## Derechos de autor

© 2026 Samuel Saavedra Amaya, Sarah Saavedra Amaya y Aurora Amaya Contreras. Todos los derechos reservados.

La biblioteca three.js y las letras de Google Fonts pertenecen a sus autores y conservan sus propias licencias.

## Cómo monetizar el contenido

[Ver la página web para adultos](https://ssagames.net/monetizacion/)

Estas son opciones para explorar; todavía no están implementadas. Elige una y pruébala con familias o centros antes de construir un sistema de pago.

### 1. Apoyo voluntario de adultos
Ofrece a madres, padres y otros adultos una forma de apoyar el proyecto. Explica para qué se usa el dinero y qué recibe la persona, si recibe algo. Elige un proveedor, compara sus comisiones y coloca el enlace en una zona dirigida a adultos, no dentro de los juegos.

### 2. Material para familias y docentes
Prepara guías, actividades imprimibles o recursos para acompañar los juegos. Mantén claro qué es gratuito y qué es de pago; muestra el precio total antes de comprar y dirige la compra a un adulto.

### 3. Licencias para centros
Propón a colegios o instituciones un paquete de recursos o una licencia de uso. Define alcance, duración, soporte y condiciones por escrito. Valida primero con unos pocos centros qué necesitan y cuánto valoran la propuesta.

### 4. Patrocinios
Busca organizaciones afines que financien el proyecto a cambio de un reconocimiento claramente identificado. Mantén el patrocinio separado del juego y evita publicidad personalizada o seguimiento dirigido a menores.

### Primer experimento
Calcula los gastos de alojamiento, desarrollo y soporte; elige una opción, describe la oferta en una página para adultos y consulta su interés. Mide visitas y solicitudes con el mínimo de datos necesario. Revisa privacidad, condiciones y obligaciones aplicables antes de aceptar pagos o publicar anuncios.
