console.log("Demonios gump eres realmente un genio");

// Variables de JS (Var, Let, Const)
var nombre = "Carlos"; // var: se usa de forma global y puede reasignarse
let edad = 25; // let: se puede reasignar y tiene alcance de bloque
const PI = 3.1416; // const: no cambia su valor

console.log("Nombre:", nombre);
console.log("Edad:", edad);
console.log("PI:", PI);


// Variables primitivas
let texto = "Hola mundo";
let numero = 42;
let decimal = 3.14;
let booleano = true;
let vacio = null;
let sinValor = undefined;
let grande = 12345678901234567890n;
let simbolo = Symbol("id");

console.log("Texto:", texto);
console.log("Número:", numero);
console.log("Decimal:", decimal);
console.log("Booleano:", booleano);
console.log("Null:", vacio);
console.log("Undefined:", sinValor);
console.log("BigInt:", grande);
console.log("Symbol:", simbolo);


// Operaciones básicas
let suma = 10 + 5;
let resta = 20 - 8;
let multiplicacion = 6 * 4;
let division = 30 / 5;

let modulo = 15 % 4;
let incremento = 5;
incremento++;
let decremento = 10;
decremento--;


console.log("Suma:", suma);
console.log("Resta:", resta);
console.log("Multiplicación:", multiplicacion);
console.log("División:", division);
console.log("Módulo:", modulo);
console.log("Incremento:", incremento);
console.log("Decremento:", decremento);


//Operaciones con variables
let numero1= 5;
let numero2= 8;

let restar= numero2-numero1;
let restar2= numero1+5;

console.log("Primera resta:", restar);
console.log("ten:", restar2)


//Condicionales
let a = 5;
let b = 10;

if (a < b) {
  console.log("a es menor que b");
} else {
  console.log("a no es menor que b");
}


//Bucles
for (let i = 0; i < 3; i++) {
  console.log(i);
}




//Funciones
function saludar(nombre) {
  return "Hola " + nombre;
}

console.log(saludar("Carlos"));



// 6. Arreglos
let frutas = ["Manzana", "Banana", "Uva"];
console.log("Arreglo:", frutas);
console.log("Primera fruta:", frutas[0]);
console.log("Cantidad de frutas:", frutas.length);

frutas.push("Naranja");
console.log("Después de push:", frutas);



// 7. Objetos
let persona = {
  nombre: "María",
  edad: 30,
  ciudad: "Bogotá"
};

console.log("Objeto persona:", persona);
console.log("Nombre de persona:", persona.nombre);
console.log("Edad de persona:", persona.edad);













// El DOM permite acceder y modificar los elementos HTML de la página.

//1. Seleccionar elementos y guardarlos en una variable
  let titulo = document.getElementById("titulo");
  let parrafo = document.querySelector(".descripcion");
  let todosLosBotones = document.querySelectorAll("button");

  console.log("Elemento con id titulo:", titulo);
  console.log("Primer elemento con clase descripcion:", parrafo);
  console.log("Todos los botones:", todosLosBotones);


//2. MANIPULAR ELEMENTOS
  // Modificar contenido
  if (titulo) {
    titulo.textContent = "Bienvenido a mi página";
    titulo.innerHTML = "<strong>Bienvenido a mi página</strong>";
  }

  if (parrafo) {
    parrafo.textContent = "Este texto fue modificado desde JavaScript.";
  }


  // Modificar estilos
  if (titulo) {
    titulo.style.color = "blue";
    titulo.style.fontSize = "30px";
    titulo.style.backgroundColor = "lightgray";
    titulo.style.padding = "10px";
  }


  //Crear elementos nuevos
  let caja = document.createElement("div");
  caja.textContent = "Nuevo elemento creado con JavaScript";
  caja.style.border = "1px solid black";
  caja.style.padding = "10px";
  caja.style.marginTop = "20px";

  document.body.appendChild(caja);


//3. Eventos
let boton = document.getElementById("boton");

if (boton) {
  boton.addEventListener("click", function () {
    alert("Botón presionado");
    titulo.textContent = "El botón fue pulsado";
    titulo.style.color = "green";
  });
}

boton.addEventListener("Click", function(){
  titulo.style.color = "blue";
  parrafo.textContent = "Rodidrog nos vamoooh"
})










//Ejemplo completo: cambiar contenido al hacer clic
if (boton) {
  boton.addEventListener("dblclick", function () {
    if (parrafo) {
      parrafo.textContent = "Se hizo doble clic en el botón";
    }
  });
}

console.log("DOM cargado correctamente");