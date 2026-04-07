// =======================
// NODE.JS - ASÍNCRONO
// =======================

// Node no se queda esperando respuestas, sigue ejecutando

console.log("Inicio");

setTimeout(() => {
    console.log("Respuesta del servidor");
}, 2000);

console.log("Fin");


// =======================
// OUTPUT ESPERADO
// =======================
// Inicio
// Fin
// Respuesta del servidor


// =======================
// NO BLOQUEANTE
// =======================
// Puede atender muchas peticiones al mismo tiempo
// Ideal para APIs


// =======================
// NPM
// =======================
// npm -> es como una tienda de librerías


// =======================
// PACKAGE.JSON
// =======================
// Cerebro del proyecto


