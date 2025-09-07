// base de productos

let productos = [
  { id: 1, nombre: "polera negra", precio: 5000, disponible: true },
  { id: 2, nombre: "polera blanca", precio: 2500, disponible: true },
  { id: 3, nombre: "polera roja", precio: 4000, disponible: false },
  { id: 4, nombre: "polera azul", precio: 1000, disponible: true },
  { id: 5, nombre: "polera verde", precio: 5000, disponible: true },
];

let carro = [];

class Ropa {
  constructor(id, nombre, precio, disponible) {
    this.id = id;
    this.nombre = nombre;
    this.precio = precio;
    this.disponible = disponible;
  }

  infoProducto() {
    return "#" + this.id + " - " + this.nombre + " $ " + this.precio;
  }
}

function menu() {
  let reply = prompt(
    "Qué te gustaría hacer? \n 1) Conocer el catálogo completo \n 2) Añadir productos a mi carro \n 3) Conocer el valor total de mi carro \n 4) Salir"
  );

  if (reply == "1") {
    alert("Nuestro catálogo: " + mostrarCatalogo());
  } else if (reply == "2") {
    agregarCarro();
  } else if (reply == "3") {
    verTotal();
  }

  return reply;
}

function mostrarCatalogo() {
  let catalogo = " ";
  for (let i = 0; i < productos.length; i++) {
    let disponibilidad = productos[i].disponible
      ? "disponible"
      : "no disponible";
    catalogo +=
      "\n" +
      productos[i].id +
      ": " +
      productos[i].nombre +
      " $" +
      productos[i].precio +
      " " +
      disponibilidad;
  }

  return catalogo;
}

function agregarCarro() {
  let id = prompt("Ingresa el id del producto que quieres agregar");
  id = parseInt(id);

  let producto = null;
  let encontrado = false;

  for (let i = 0; i < productos.length; i++) {
    if (productos[i].id === id) {
      producto = productos[i];
      encontrado = true;
    }
  }

  if (!encontrado) {
    alert("Producto no encontrado.");
  } else if (!producto.disponible) {
    alert("Producto no disponible.");
  } else {
    let confirmar = confirm(
      'El producto "' +
        producto.nombre +
        '" está disponible por $' +
        producto.precio +
        ". ¿Deseas agregarlo al carro?"
    );

    if (confirmar) {
      carro.push(producto);
      alert("Producto agregado: " + producto.nombre);
    } else {
      alert("No se agregó el producto.");
    }
  }
}

function verTotal() {
  if (carro.length === 0) {
    alert("Tu carro está vacío.");
    return;
  }

  let total = 0;
  let detalle = "";

  for (let i = 0; i < carro.length; i++) {
    total += carro[i].precio;
    detalle += "\n- " + carro[i].nombre + " $" + carro[i].precio;
  }

  alert("Tu carro contiene:\n" + detalle + "\n\nTotal: $" + total);
}

function campoCorreo() {
  let respuesta = prompt("Deje tu correo:");

  while (respuesta !== null && (!respuesta.includes("@") || respuesta === "")) {
    alert("Por favor, ingrese un correo válido \n Ejemplo: hola@hola.com");
    respuesta = prompt("Deje tu correo:");
  }

  if (respuesta !== null) {
    alert("¡Gracias por inscribirte!");
    console.log("Usuario inscrito");
    iniciarMenu();
  }
}
// respuesta !== null = no se hizo click en cancelar
function iniciarMenu() {
  let reply = "";
  while (reply !== "4" && reply !== "salir" && reply !== null) {
    reply = menu();
  }
}

campoCorreo();
