// Importaciones de http(modulo nativo de Node) 
//import http from 'http';
/*
const http = require('http');
const PORT = 3000;
// crear el servidor 
// req -> peticion 
// res -> respuesta
// listen -> levantar el servidor (escuchado)

const server = http.createServer((req, res) => {
    // respuesta al cliente
    res.end('Hola desde Node.js');
}) 

// escuchar el puerto
server.listen(PORT, () => {
    console.log("Servidor corriendo en http://localhost",PORT);
});

*/


//import express from 'express';
const express = require('express');
const app = express();

// permite recibir data en json
app.use(express.json());
// puerto
const PORT = 3000;


// puerto 

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

// DATA 
let products = [
  { id: 1, name: "Pc", price: 2000 },
  { id: 2, name: "Teclado", price: 200 },
  { id: 3, name: "Laptop", price: 2000 }
];
// OBTENER PRODUCTOS
app.get("/products", (req, res) => {
    res.json(products);
})


// obtener un solo producto -> 1 id
app.get("/products/:id", (req, res) => {
    //  buscar el id 
    const id = Number(req.params.id);
    // validar que sea el correcto
    const product = products.find(p => p.id === id);     
    
    if (!product) {
        return res.status(404).json({ message: "Producto no encontrado" });
    }

    res.json(product);
});





app.post("/products", (req, res) => {
  const newProduct = {
    id: products.length + 1,      
    name: req.body.name,          
    price: req.body.price         
  };

  products.push(newProduct);      

  res.status(201).json(newProduct); 
});

// Actualizar un producto
app.put("/products/:id", (req, res) => {
  // buscar el ID
  const id = Number(req.params.id);

  // validar que sea el correcto
  const index = products.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Producto no encontrado" });
  }

  // actualizar el producto


products[index] = {
    ...products[index],
    name: req.body.name,
    price: req.body.price
};

res.json(products[index]);
});

// Eliminar un producto

app.delete("/products/:id", (req, res) => {
  // buscar el ID
  const id = Number(req.params.id); 

  products = products.filter(p => p.id !== id);

  res.json({ message: "Producto eliminado" });
});




// DATA USUARIOS
let usuarios = [
  { id: 1, name: "Pepe",  telefono: 1424141, email: "fafafaf@gmail.com" },
  { id: 2, name: "Maria", telefono: 3101234, email: "maria@gmail.com"   },
  { id: 3, name: "Juan",  telefono: 3209876, email: "juan@gmail.com"    }
];

let orders = [];

// Ver todos los usuarios
app.get("/usuarios", (req, res) => {
  res.json(usuarios);
});

// Crear orden de compra
app.post("/orders", (req, res) => {
  const { usuarioId, productId } = req.body;

  const usuario = usuarios.find(u => u.id === usuarioId);
  const product = products.find(p => p.id === productId);

  if (!usuario || !product) {
    return res.status(404).json({ message: "Usuario o producto no encontrado" });
  }

  const newOrder = {
    id: orders.length + 1,
    usuario,
    product,
    total: product.price,
    fecha: new Date()
  };

  orders.push(newOrder);
  res.status(201).json(newOrder);
});

// Ver todas las órdenes
app.get("/orders", (req, res) => {
  res.json(orders);
});