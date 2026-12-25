# Aprende cómo funciona todo

¿Prefieres aprender jugando? Hay lecciones animadas y un reto con insignias en https://ssagames.net/aprende/.

Esta guía explica, paso a paso, qué hay detrás de https://ssagames.net y de nuestros juegos. No hace falta saber nada antes de empezar.

1. [¿Cómo funciona una página web?](#1-cómo-funciona-una-página-web)
2. [¿Cómo llega mi código de GitHub a mi página?](#2-cómo-llega-mi-código-de-github-a-mi-página)
3. [¿Cómo funciona un dominio?](#3-cómo-funciona-un-dominio)
4. [¿Qué es programar?](#4-qué-es-programar)
5. [¿Qué son HTML, CSS y JavaScript?](#5-qué-son-html-css-y-javascript)
6. [¿Cómo funcionan nuestros juegos?](#6-cómo-funcionan-nuestros-juegos)
7. [¿Cómo funciona la IA y qué es un agente?](#7-cómo-funciona-la-ia-y-qué-es-un-agente)
8. [Todo junto: de una idea a un juego publicado](#8-todo-junto-de-una-idea-a-un-juego-publicado)
9. [Palabras nuevas](#9-palabras-nuevas)

## 1. ¿Cómo funciona una página web?

Internet es una red enorme de ordenadores conectados. Algunos, llamados **servidores**, están siempre encendidos y guardan páginas web. Tu **navegador** (Chrome, Safari…) les pide esas páginas y las dibuja en tu pantalla.

Es como un restaurante: tú pides un plato, la cocina lo prepara y te lo traen a la mesa.

```mermaid
sequenceDiagram
    actor T as 🧒 Tú
    participant N as 🌐 Navegador
    participant S as 🖥️ Servidor

    T->>N: Escribo ssagames.net
    N->>S: ¿Me das la página?
    S-->>N: Aquí tienes index.html
    N->>S: También necesito imágenes y programas
    S-->>N: Aquí tienes
    N-->>T: Dibuja la página en la pantalla
```

Cuando abres un juego nuestro, sus archivos viajan hasta tu aparato y el juego **funciona ahí**, en tu ordenador, tableta o móvil. El servidor solo entrega los archivos.

> **Pruébalo:** en un ordenador, abre https://ssagames.net, haz clic derecho y elige «Ver código fuente». Eso es lo que recibió tu navegador.

## 2. ¿Cómo llega mi código de GitHub a mi página?

- **Git** guarda la historia de un proyecto, como los puntos de guardado de un videojuego. Cada punto se llama **commit**.
- **GitHub** es el sitio de internet donde está guardado nuestro proyecto.
- **Firebase Hosting** es el servicio de Google que entrega la página a los visitantes.

```mermaid
flowchart TD
    A["✏️ Cambio el código"] --> B["💾 Commit<br/>guardo un punto en la historia"]
    B --> C["⬆️ Push<br/>lo envío a GitHub"]
    C --> D["🤖 GitHub Actions<br/>un robot copia los archivos"]
    D --> E["🔥 Firebase Hosting<br/>los pone en internet"]
    E --> F["🎮 Todos ven el cambio"]
```

El robot trabaja solo cada vez que cambia la rama `main`, que es la versión oficial del proyecto. Sus pasos forman un **pipeline**: como en la cinta de una fábrica, van siempre en el mismo orden y, si uno falla, la cinta se para y la página se queda con la versión anterior. Los detalles están en [Cómo se publica la página](README.md#cómo-se-publica-la-página).

## 3. ¿Cómo funciona un dominio?

Cada servidor tiene un número, llamado **dirección IP**. El nuestro es `199.36.158.100`. Como los números son difíciles de recordar, usamos nombres: `ssagames.net` es un **dominio**.

El **DNS** es la agenda de contactos de internet: le das un nombre y te dice el número.

```mermaid
flowchart LR
    A["🧒 ssagames.net"] --> B["📒 DNS<br/>busca el nombre"]
    B --> C["🔢 199.36.158.100"]
    C --> D["🔥 Firebase Hosting<br/>entrega la página"]
```

Un dominio tiene partes:

| Parte | Qué es |
| --- | --- |
| `https://` | La forma segura de hablar con el servidor |
| `ssagames` | El nombre que elegimos |
| `.net` | La terminación. Otras son `.com` y `.org` |
| `/juegos/party/` | La carpeta que queremos abrir |

Un dominio no se compra para siempre: se reserva por años y hay que renovarlo. Los detalles del nuestro están en [Cómo funciona el dominio](README.md#cómo-funciona-el-dominio).

## 4. ¿Qué es programar?

Programar es **dar instrucciones a un ordenador**. El ordenador es muy rápido, pero hace exactamente lo que dice el programa, aunque esté mal. Por eso hay que explicarle cada paso.

Casi todos los programas se construyen con estas cuatro ideas:

| Idea | Qué hace | Ejemplo en un juego |
| --- | --- | --- |
| **Variable** | Recuerda un dato | Los puntos que llevas |
| **Condición** | Elige según lo que pasa | Si chocas, pierdes una vida |
| **Bucle** | Repite algo | Dibujar todos los bloques |
| **Función** | Guarda pasos con un nombre | `saltar()` |

Así se ven juntas en JavaScript:

```js
let puntos = 0;                  // variable

function atraparEstrella() {     // función
  puntos = puntos + 10;
  if (puntos >= 100) {           // condición
    console.log("¡Has ganado!");
  }
}

for (let i = 0; i < 10; i++) {   // bucle: repite 10 veces
  atraparEstrella();
}
```

Y así «piensa» la condición:

```mermaid
flowchart TD
    A["⭐ Atrapo una estrella"] --> B["Sumo 10 puntos"]
    B --> C{"¿Tengo 100 o más?"}
    C -->|"Sí"| D["🏆 ¡Has ganado!"]
    C -->|"No"| E["Sigo jugando"]
    E --> A
```

Un error en un programa se llama **bug**. Todos los programadores los tienen; buscarlos y arreglarlos es parte del trabajo.

> **Pruébalo:** en un ordenador, abre una pestaña nueva en Chrome, pulsa F12 (en Mac, Cmd+Opción+J) y elige **Console**. Escribe `2 + 3` y pulsa Intro. ¡Acabas de dar una orden en JavaScript!

## 5. ¿Qué son HTML, CSS y JavaScript?

Son los tres lenguajes que entiende el navegador. Si una página fuera una persona:

```mermaid
flowchart TD
    H["🦴 HTML<br/>el esqueleto: qué hay"] --> P["🌐 Página web"]
    C["👗 CSS<br/>la ropa: cómo se ve"] --> P
    J["🧠 JavaScript<br/>el cerebro: qué hace"] --> P
```

Este ejemplo usa los tres:

```html
<!DOCTYPE html>
<html lang="es">
<meta charset="utf-8">

<!-- CSS: cómo se ve -->
<style>
  button { background: gold; font-size: 30px; border-radius: 20px; }
</style>

<!-- HTML: qué hay -->
<button id="boton">Púlsame</button>

<!-- JavaScript: qué hace -->
<script>
  let veces = 0;
  const boton = document.getElementById("boton");
  boton.onclick = () => {
    veces = veces + 1;
    boton.textContent = "Me has pulsado " + veces + " veces";
  };
</script>
</html>
```

Las **hojas de estilo** (en inglés, *stylesheets*) son los archivos CSS. Monstris tiene los tres lenguajes en archivos separados, así que es el mejor para curiosear:

| Archivo | Lenguaje |
| --- | --- |
| [`juegos/monstris/index.html`](juegos/monstris/index.html) | HTML |
| [`juegos/monstris/css/style.css`](juegos/monstris/css/style.css) | CSS |
| [`juegos/monstris/js/`](juegos/monstris/js) | JavaScript |

> **Pruébalo:** guarda el ejemplo en un archivo llamado `prueba.html` y ábrelo con el navegador. Después cambia `gold` por `hotpink` y recarga.

## 6. ¿Cómo funcionan nuestros juegos?

### El bucle del juego

Un juego es como una película de dibujos: muestra muchas imágenes por segundo, muchas veces unas 60. Antes de cada una, repite los mismos pasos:

```mermaid
flowchart TD
    A["🎮 Leer<br/>¿qué tecla o botón pulsas?"] --> B["🧮 Calcular<br/>mover, chocar, sumar puntos"]
    B --> C["🎨 Dibujar<br/>pintar la nueva imagen"]
    C -->|"y otra vez"| A
```

Así es en Monstris, un poco resumido:

```js
function frame(now) {
  input.update(dt);              // leer los controles
  game.tick(dt);                 // calcular qué pasa
  drawBoard(now);                // dibujar
  requestAnimationFrame(frame);  // repetir
}
```

### Los choques

¿Cómo sabe Monstris que un monstruo no puede seguir bajando? El tablero es una cuadrícula de 10 columnas. Antes de mover la pieza, el juego comprueba si el sitio nuevo está libre:

```mermaid
flowchart TD
    A["👾 La pieza quiere bajar"] --> B{"¿Hay suelo o<br/>otro bloque?"}
    B -->|"No"| C["Baja una fila"]
    C --> A
    B -->|"Sí"| D["Se queda ahí"]
    D --> E{"¿Hay una fila<br/>completa?"}
    E -->|"Sí"| F["✨ Se borra y ganas puntos"]
    E -->|"No"| G["Sale otra pieza"]
    F --> G
    G --> A
```

### 2D y 3D

- **2D:** el juego pinta en una superficie plana llamada **canvas**, como un lienzo.
- **3D:** el juego crea un mundo con objetos, luces y una cámara, y calcula cómo se ve desde ella. Para eso usamos **three.js**, un programa que ya hizo otra gente y que cualquiera puede usar.

| Juego | Cómo se dibuja | De qué trata |
| --- | --- | --- |
| Bestikart: carrera | 2D | Carreras de karts con animales que se transforman en robot |
| Bestikart Fútbol | 2D | Partidos, Modo Historia y Mini Copa del Mundo |
| Monstris | 2D | Encajar monstruos y completar filas |
| Estrella de la moda | 2D y 3D | Elegir un look y desfilar |
| The Cool Party | 2D y 3D | Un tablero con minijuegos |
| Hide and Seek | 3D | Esconderse o buscar en cuatro mapas |
| Cocina Estrella | 2D y 3D | Cocinar platos y explorar mundos |

### Otros trucos

- **Azar:** `Math.random()` es como lanzar un dado. Monstris lo usa para decidir qué monstruo sale.
- **Memoria:** `localStorage` es un cajón de tu navegador donde el juego guarda tu progreso. Por eso no aparece en otro aparato.
- **Sonido:** muchos sonidos no son grabaciones; el juego los fabrica mientras juegas.

> **Pruébalo:** en tu copia del proyecto, abre [`juegos/monstris/js/engine.js`](juegos/monstris/js/engine.js) y busca `LINE_POINTS`. Son los puntos por borrar 0, 1, 2, 3 o 4 filas a la vez. Cambia el `100` por `1000` y juega. ([Cómo probarlo en tu ordenador](README.md#cómo-probarla-en-tu-ordenador))

## 7. ¿Cómo funciona la IA y qué es un agente?

### Aprender con ejemplos

En un programa normal, una persona escribe las reglas. Una **inteligencia artificial (IA)** como Claude aprende patrones a partir de muchísimos ejemplos. Con ellos aprendió cómo se suelen combinar las palabras y también el código.

```mermaid
flowchart LR
    A["📚 Muchísimos<br/>ejemplos"] --> B["🏋️ Entrenamiento<br/>busca patrones"]
    B --> C["🧠 Modelo de IA"]
    D["💬 Tu pregunta"] --> C
    C --> E["📝 Respuesta<br/>trocito a trocito"]
```

Cuando le preguntas algo, el modelo construye la respuesta poco a poco, eligiendo cada vez un trocito que encaje con lo anterior. No es una persona, y **puede equivocarse** aunque parezca muy seguro. Por eso siempre hay que comprobar lo que hace.

### ¿Qué es un agente?

Un chat responde con palabras. Un **agente** es una IA que además puede **usar herramientas**: leer archivos, escribir código o ejecutar programas. Trabaja dando vueltas hasta cumplir el objetivo:

```mermaid
flowchart TD
    O["🎯 Una persona da un objetivo"] --> A["🤔 Piensa el siguiente paso"]
    A --> B["🔧 Usa una herramienta"]
    B --> C["👀 Mira el resultado"]
    C --> D{"¿Está listo?"}
    D -->|"No"| A
    D -->|"Sí"| E["🙋 La persona lo revisa"]
```

**Claude Code** es un agente para programar. Le explicamos lo que queremos con nuestras palabras; lee el proyecto, escribe el código y lo prueba. Las ideas, las decisiones y la última palabra son nuestras.

### Claude, ChatGPT y Gemini

Son asistentes de IA de empresas distintas: **Claude** es de Anthropic, **ChatGPT** es de OpenAI y **Gemini** es de Google. Por dentro la idea se parece: un modelo aprende patrones con muchísimos textos, practica para dar respuestas útiles y después contesta trocito a trocito.

### ¿Cómo puede Claude enviar código a GitHub?

Un **IDE** es un programa para escribir código, como VS Code. Desde ahí, cualquier persona puede enviar sus cambios con estas órdenes:

```bash
git add .
git commit -m "Cambio el color del botón"
git push
```

Claude Code usa **las mismas órdenes**. GitHub solo las acepta si la cuenta tiene permiso, y ese permiso lo da una persona.

```mermaid
flowchart LR
    A["🧒 Tú, desde el IDE"] -->|"git push"| C{"🔑 GitHub<br/>¿tiene permiso?"}
    B["🧠 Claude Code,<br/>con tu permiso"] -->|"git push"| C
    C -->|"Sí"| D["📦 Código guardado"]
    C -->|"No"| E["✋ Rechazado"]
```

Para tener una cuenta de GitHub hay que tener al menos 13 años (en algunos países, más). Si tienes menos, hazlo con una persona adulta y su cuenta.

### Cómo pedir bien las cosas

| Poco claro | Mucho mejor |
| --- | --- |
| «Haz un juego» | «Haz un juego 2D de un gato que salta charcos. Se juega con la barra espaciadora o tocando la pantalla, y tiene 3 vidas» |
| «No funciona» | «Cuando salto dos veces seguidas, el gato desaparece» |

Consejos:

- Pide **un cambio cada vez** y pruébalo antes de seguir.
- Si no entiendes el código, pide que te lo explique.
- No escribas contraseñas, tu dirección, tu colegio ni otros datos personales.
- Usa la IA con una persona adulta.

## 8. Todo junto: de una idea a un juego publicado

```mermaid
flowchart TD
    A["💡 Tenemos una idea"] --> B["🤖 Claude Code<br/>nos ayuda a escribir el código"]
    B --> C["🕹️ Jugamos y probamos"]
    C -->|"hay algo que mejorar"| B
    C -->|"nos gusta"| D["📦 GitHub<br/>guarda el código"]
    D -->|"GitHub Actions lo envía"| E["🔥 Firebase Hosting<br/>lo pone en internet"]
    F["📒 Dominio y DNS<br/>ssagames.net"] -->|"llevan hasta"| E
    E --> G["🌍 Cualquiera puede jugar"]
```

| Pieza | Su trabajo | Si fuera una tienda de juguetes |
| --- | --- | --- |
| Nosotros | Inventar, decidir y probar | Los inventores |
| Claude Code | Ayudar a escribir el código | El ayudante del taller |
| GitHub | Guardar el código y su historia | El almacén |
| GitHub Actions | Llevar cada cambio a Firebase | El repartidor |
| Firebase Hosting | Entregar la página a los visitantes | La tienda |
| Dominio y DNS | Decir dónde está la página | El cartel y la dirección |

¿Quieres hacer uno? Sigue los pasos de [Cómo colaborar y crear juegos nuevos](README.md#cómo-colaborar-y-crear-juegos-nuevos).

## 9. Palabras nuevas

| Palabra | Significado |
| --- | --- |
| **Agente** | IA que usa herramientas para cumplir un objetivo |
| **Bug** | Error en un programa |
| **Código** | Las instrucciones escritas de un programa |
| **Commit** | Punto guardado en la historia del proyecto |
| **DNS** | La agenda que convierte nombres en números |
| **Dominio** | El nombre de una página, como `ssagames.net` |
| **IDE** | Programa para escribir código, como VS Code |
| **Navegador** | Programa para ver páginas web |
| **Pipeline** | Pasos automáticos que sigue el código hasta publicarse |
| **Publicar** (*deploy*) | Poner una versión nueva en internet |
| **Repositorio** | La carpeta del proyecto con toda su historia |
| **Servidor** | Ordenador que entrega páginas a quien las pide |
