function draw() {
  // 1. Primer dibujo: Cuadrado sólido verde
  const canvas1 = document.getElementById("canvas1");
  if (canvas1.getContext) {
    const ctx1 = canvas1.getContext("2d");

    ctx1.fillStyle = "green";
    ctx1.fillRect(25, 25, 100, 100);
  }

  // 2. Segundo dibujo: Rectángulo (la figura hueca)
  const canvas2 = document.getElementById("canvas2");
  if (canvas2.getContext) {
    const ctx2 = canvas2.getContext("2d");

    ctx2.fillStyle = "red";
    
    // Figuras originales
    ctx2.fillRect(25, 25, 100, 100);
    ctx2.clearRect(45, 45, 60, 60);
    ctx2.strokeRect(50, 50, 50, 50);
  }

  // 3. Tercer dibujo: Triángulo (más GRANDE y centrado)
  const canvas3 = document.getElementById("canvas3");
  if (canvas3.getContext) {
    const ctx3 = canvas3.getContext("2d");

    ctx3.fillStyle = "blue";
    ctx3.beginPath();

    ctx3.moveTo(35, 75); // Punta a la izquierda
    ctx3.lineTo(115, 135); // Base inferior derecha
    ctx3.lineTo(115, 15); // Base superior derecha
    
    ctx3.fill();
  }

  // 4. Cuarto dibujo: Happy Face
  const canvas4 = document.getElementById("canvas4");
  if (canvas4.getContext) {
    const ctx4 = canvas4.getContext("2d");

    ctx4.beginPath();
    
    ctx4.lineWidth = 3; 
    ctx4.strokeStyle = "orange"; 

    ctx4.arc(75, 75, 50, 0, Math.PI * 2, true); // Círculo externo
    ctx4.moveTo(110, 75);
    ctx4.arc(75, 75, 35, 0, Math.PI, false); // Boca
    ctx4.moveTo(65, 65);
    ctx4.arc(60, 65, 5, 0, Math.PI * 2, true); // Ojo izquierdo
    ctx4.moveTo(95, 65);
    ctx4.arc(90, 65, 5, 0, Math.PI * 2, true); // Ojo derecho
    
    ctx4.stroke();
  }

  // 5. Quinto dibujo: Líneas (Triángulos opuestos)
  const canvas5 = document.getElementById("canvas5");
  if (canvas5.getContext) {
    const ctx5 = canvas5.getContext("2d");

    ctx5.fillStyle = "#000000";   // Naranja vibrante para el triángulo relleno
    ctx5.strokeStyle = "#000000"; // Cyan para el triángulo contorneado
    ctx5.lineWidth = 2;           

    // Triángulo relleno
    ctx5.beginPath();
    ctx5.moveTo(25, 25);
    ctx5.lineTo(105, 25);
    ctx5.lineTo(25, 105);
    ctx5.fill();

    // Triángulo contorneado
    ctx5.beginPath();
    ctx5.moveTo(125, 125);
    ctx5.lineTo(125, 45);
    ctx5.lineTo(45, 125);
    ctx5.closePath();
    ctx5.stroke();
  }

  // 6. Sexto dibujo: Arcos (En formato rectangular)
  const canvas6 = document.getElementById("canvas6");
  if (canvas6.getContext) {
    const ctx6 = canvas6.getContext("2d");

    ctx6.fillStyle = "#276880";   // Morado para los arcos rellenos
    ctx6.strokeStyle = "#e9731e"; // Rosa brillante para los arcos vacíos
    ctx6.lineWidth = 2;           

    for (let i = 0; i < 2; i++) {
      for (let j = 0; j < 6; j++) {
        ctx6.beginPath();
        const x = 30 + j * 50; 
        const y = 50 + i * 50; 
        const radius = 18;     
        const startAngle = 0; 
        
        const shapeIndex = j % 3;
        const endAngle = Math.PI + (Math.PI * shapeIndex) / 2; 
        const counterclockwise = i % 2 !== 0; 

        ctx6.arc(x, y, radius, startAngle, endAngle, counterclockwise);

        if (j > 2) {
          ctx6.fill();   
        } else {
          ctx6.stroke(); 
        }
      }
    }
  }

  // 7. Séptimo dibujo: Curvas cuadráticas de Bézier (Bocadillo de diálogo)
  const canvas7 = document.getElementById("canvas7");
  if (canvas7.getContext) {
    const ctx7 = canvas7.getContext("2d");

    // --- AQUÍ PUEDES CAMBIAR EL COLOR ---
    ctx7.strokeStyle = "purple"; // Cambia "black" por cualquier color ("red", "blue", "#22c4ff")
    ctx7.lineWidth = 3;         // Grosor de la línea

    ctx7.beginPath();
    ctx7.moveTo(75, 25);
    ctx7.quadraticCurveTo(25, 25, 25, 62.5);
    ctx7.quadraticCurveTo(25, 100, 50, 100);
    ctx7.quadraticCurveTo(50, 120, 30, 125);
    ctx7.quadraticCurveTo(60, 120, 65, 100);
    ctx7.quadraticCurveTo(125, 100, 125, 62.5);
    ctx7.quadraticCurveTo(125, 25, 75, 25);
    ctx7.stroke();
  }

  // 8. Octavo dibujo: Curvas cúbicas de Bézier (Corazón)
  const canvas8 = document.getElementById("canvas8");
  if (canvas8.getContext) {
    const ctx8 = canvas8.getContext("2d");

    // --- AQUÍ PUEDES CAMBIAR EL COLOR ---
    ctx8.fillStyle = "#22c4ff"; // Cámbialo por "red", "pink", etc., cuando quieras

    // Ejemplo de curvas cúbicas
    ctx8.beginPath();
    ctx8.moveTo(75, 40);
    ctx8.bezierCurveTo(75, 37, 70, 25, 50, 25);
    ctx8.bezierCurveTo(20, 25, 20, 62.5, 20, 62.5);
    ctx8.bezierCurveTo(20, 80, 40, 102, 75, 120);
    ctx8.bezierCurveTo(110, 102, 130, 80, 130, 62.5);
    ctx8.bezierCurveTo(130, 62.5, 130, 25, 100, 25);
    ctx8.bezierCurveTo(85, 25, 75, 37, 75, 40);
    ctx8.fill();
  }

  // 9. Noveno dibujo: Combinaciones de líneas y figuras (Pac-Man)
  const canvas9 = document.getElementById("canvas9");
  if (canvas9.getContext) {
    const ctx9 = canvas9.getContext("2d");

    // PAREDES DEL LABERINTO (Azul clásico)
    ctx9.strokeStyle = "blue";
    ctx9.lineWidth = 2;
    roundedRect(ctx9, 12, 12, 150, 150, 15);
    roundedRect(ctx9, 19, 19, 150, 150, 9);
    roundedRect(ctx9, 53, 53, 49, 33, 10);
    roundedRect(ctx9, 53, 119, 49, 16, 6);
    roundedRect(ctx9, 135, 53, 49, 33, 10);
    roundedRect(ctx9, 135, 119, 25, 49, 10);

    // PAC-MAN (Amarillo)
    ctx9.fillStyle = "yellow";
    ctx9.beginPath();
    ctx9.arc(37, 37, 13, Math.PI / 7, -Math.PI / 7, false);
    ctx9.lineTo(31, 37);
    ctx9.fill();

    // PUNTITOS DE COMIDA (Blancos para que resalten)
    ctx9.fillStyle = "orange";
    for (let i = 0; i < 8; i++) {
      ctx9.fillRect(51 + i * 16, 35, 4, 4);
    }
    for (let i = 0; i < 6; i++) {
      ctx9.fillRect(115, 51 + i * 16, 4, 4);
    }
    for (let i = 0; i < 8; i++) {
      ctx9.fillRect(51 + i * 16, 99, 4, 4);
    }

    // FANTASMA (Rosa)
    ctx9.fillStyle = "pink";
    ctx9.beginPath();
    ctx9.moveTo(83, 116);
    ctx9.lineTo(83, 102);
    ctx9.bezierCurveTo(83, 94, 89, 88, 97, 88);
    ctx9.bezierCurveTo(105, 88, 111, 94, 111, 102);
    ctx9.lineTo(111, 116);
    ctx9.lineTo(106.333, 111.333);
    ctx9.lineTo(101.666, 116);
    ctx9.lineTo(97, 111.333);
    ctx9.lineTo(92.333, 116);
    ctx9.lineTo(87.666, 111.333);
    ctx9.lineTo(83, 116);
    ctx9.fill();

    // OJOS DEL FANTASMA (Fondo blanco)
    ctx9.fillStyle = "white";
    ctx9.beginPath();
    ctx9.moveTo(91, 96);
    ctx9.bezierCurveTo(88, 96, 87, 99, 87, 101);
    ctx9.bezierCurveTo(87, 103, 88, 106, 91, 106);
    ctx9.bezierCurveTo(94, 106, 95, 103, 95, 101);
    ctx9.bezierCurveTo(95, 99, 94, 96, 91, 96);
    ctx9.moveTo(103, 96);
    ctx9.bezierCurveTo(100, 96, 99, 99, 99, 101);
    ctx9.bezierCurveTo(99, 103, 100, 106, 103, 106);
    ctx9.bezierCurveTo(106, 106, 107, 103, 107, 101);
    ctx9.bezierCurveTo(107, 99, 106, 96, 103, 96);
    ctx9.fill();

    // PUPILAS DEL FANTASMA (Negro)
    ctx9.fillStyle = "black";
    ctx9.beginPath();
    ctx9.arc(101, 102, 2, 0, Math.PI * 2, true);
    ctx9.fill();

    ctx9.beginPath();
    ctx9.arc(89, 102, 2, 0, Math.PI * 2, true);
    ctx9.fill();
  }
} // <--- AQUÍ TERMINA TU FUNCIÓN draw() PRINCIPAL

// --- FUNCIÓN AUXILIAR (Debe ir afuera de draw) ---
// Una función auxiliar para dibujar un rectángulo con esquinas redondeadas.
function roundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x, y + radius);
  ctx.arcTo(x, y + height, x + radius, y + height, radius);
  ctx.arcTo(x + width, y + height, x + width, y + height - radius, radius);
  ctx.arcTo(x + width, y, x + width - radius, y, radius);
  ctx.arcTo(x, y, x, y + radius, radius);
  ctx.stroke();
}