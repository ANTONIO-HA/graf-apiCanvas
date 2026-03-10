const canvas = document.getElementById("canvas");



if (canvas.getContext) {

  const ctx = canvas.getContext("2d");



  // 1. Primer dibujo: Cuadrado con hueco (color negro por defecto)

  ctx.fillStyle = "black"; // Aseguramos que el relleno sea negro

  ctx.fillRect(25, 25, 100, 100);

  ctx.clearRect(45, 45, 60, 60);

  ctx.strokeRect(50, 50, 50, 50);



  // 2. Segundo dibujo: Cuadrado sólido verde

  ctx.fillStyle = "green"; // Cambiamos el color solo para la siguiente figura

  // Lo dibujamos más a la derecha (en la posición X: 150) para que estén lado a lado

  ctx.fillRect(150, 25, 100, 100);

}