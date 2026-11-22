/* =========================================================
   Pixel Arcade — Snake
   Conceptos: arrays, objetos, bucle de juego, colisiones,
   eventos de teclado y localStorage.
   ========================================================= */

const canvas = document.getElementById("juego");
const ctx = canvas.getContext("2d");
const CELDA = 20;                         // tamaño de cada casillero en píxeles
const CASILLEROS = canvas.width / CELDA;  // 20 x 20

const DIRECCIONES = {
  arriba: { x: 0, y: -1 }, abajo: { x: 0, y: 1 },
  izquierda: { x: -1, y: 0 }, derecha: { x: 1, y: 0 }
};
const TECLAS = {
  ArrowUp: "arriba", w: "arriba", ArrowDown: "abajo", s: "abajo",
  ArrowLeft: "izquierda", a: "izquierda", ArrowRight: "derecha", d: "derecha"
};

let vibora, direccion, proximaDireccion, comida, puntos, nivel, intervalo, pausado, enJuego = false;

function leerRecord() {
  try { return Number(localStorage.getItem("pixel-arcade-record")) || 0; } catch { return 0; }
}
let record = leerRecord();
document.getElementById("record").textContent = record;

function iniciar() {
  // La víbora es un array de posiciones; la posición 0 es la cabeza
  vibora = [{ x: 8, y: 10 }, { x: 7, y: 10 }, { x: 6, y: 10 }];
  direccion = proximaDireccion = DIRECCIONES.derecha;
  puntos = 0;
  nivel = 1;
  pausado = false;
  enJuego = true;
  comida = nuevaComida();
  actualizarMarcador();
  document.getElementById("capa").hidden = true;
  reiniciarIntervalo();
}

function reiniciarIntervalo() {
  clearInterval(intervalo);
  const velocidad = Math.max(55, 150 - (nivel - 1) * 15); // cada nivel es más rápido
  intervalo = setInterval(paso, velocidad);
}

function nuevaComida() {
  let pos;
  do {
    pos = { x: Math.floor(Math.random() * CASILLEROS), y: Math.floor(Math.random() * CASILLEROS) };
  } while (vibora.some(p => p.x === pos.x && p.y === pos.y)); // que no aparezca sobre la víbora
  return pos;
}

function paso() {
  if (pausado) return;
  direccion = proximaDireccion;
  const cabeza = { x: vibora[0].x + direccion.x, y: vibora[0].y + direccion.y };

  const chocaPared = cabeza.x < 0 || cabeza.y < 0 || cabeza.x >= CASILLEROS || cabeza.y >= CASILLEROS;
  const chocaCuerpo = vibora.some(p => p.x === cabeza.x && p.y === cabeza.y);
  if (chocaPared || chocaCuerpo) return finDelJuego();

  vibora.unshift(cabeza); // agregamos la nueva cabeza adelante
  if (cabeza.x === comida.x && cabeza.y === comida.y) {
    puntos += 10;
    if (puntos % 50 === 0) { nivel++; reiniciarIntervalo(); }
    comida = nuevaComida();
    actualizarMarcador();
  } else {
    vibora.pop(); // si no comió, sacamos la cola para que avance sin crecer
  }
  dibujar();
}

function dibujar() {
  ctx.fillStyle = "#12062A";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Comida: un cuadrado amarillo con brillo
  ctx.fillStyle = "#FFE66D";
  ctx.shadowColor = "#FFE66D";
  ctx.shadowBlur = 12;
  ctx.fillRect(comida.x * CELDA + 3, comida.y * CELDA + 3, CELDA - 6, CELDA - 6);
  ctx.shadowBlur = 0;

  vibora.forEach((p, i) => {
    ctx.fillStyle = i === 0 ? "#FF4FD8" : i % 2 ? "#3DFFB5" : "#2BE09B";
    ctx.fillRect(p.x * CELDA + 1, p.y * CELDA + 1, CELDA - 2, CELDA - 2);
  });
}

function actualizarMarcador() {
  document.getElementById("puntos").textContent = puntos;
  document.getElementById("nivel").textContent = nivel;
}

function finDelJuego() {
  clearInterval(intervalo);
  enJuego = false;
  let texto = `GAME OVER<br>${puntos} PUNTOS`;
  if (puntos > record) {
    record = puntos;
    try { localStorage.setItem("pixel-arcade-record", record); } catch { /* sin almacenamiento */ }
    document.getElementById("record").textContent = record;
    texto = `¡NUEVO RÉCORD!<br>${puntos} PUNTOS`;
  }
  document.getElementById("mensaje").innerHTML = texto;
  document.getElementById("jugar").textContent = "Jugar de nuevo";
  document.getElementById("capa").hidden = false;
  document.getElementById("jugar").focus();
}

function cambiarDireccion(nombre) {
  const nueva = DIRECCIONES[nombre];
  // No se puede dar media vuelta sobre sí misma
  if (nueva && nueva.x !== -direccion.x && nueva.y !== -direccion.y) proximaDireccion = nueva;
}

document.addEventListener("keydown", e => {
  if (!enJuego) return;
  if (e.key === " ") { pausado = !pausado; e.preventDefault(); return; }
  const nombre = TECLAS[e.key] || TECLAS[e.key.toLowerCase()];
  if (nombre) { cambiarDireccion(nombre); e.preventDefault(); }
});
document.querySelector(".pad").addEventListener("click", e => {
  if (e.target.dataset.dir) cambiarDireccion(e.target.dataset.dir);
});
document.getElementById("jugar").addEventListener("click", iniciar);

// Dibujo inicial de fondo
vibora = [{ x: 8, y: 10 }, { x: 7, y: 10 }, { x: 6, y: 10 }];
comida = { x: 14, y: 10 };
dibujar();
