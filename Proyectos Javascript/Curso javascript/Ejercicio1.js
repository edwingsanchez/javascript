console.log("Demonos gump eres realmente un genio")

//Variables de JS
var nombre = "Carlos"; 
let edad = 15;
const PI = 3.1416;

console.log ("Mi nombre es", nombre, "y tengo", edad, "a;os", "algo que apendi recientemente es que PI vale", PI)


//Variables Primitvas
let texto = "me texto";
let numero = "8008135"

//Operaciones basicas
let Suma = 10-5;
let Resta = 10+5;

console.log("La resta es: ", Resta)
console.log("La suma es: ", Suma)


let numero1 = 10;
let numero2 = 5;

let RestaConVariables =  numero1 - numero2;
console.log(RestaConVariables)










//DOM
//Crear variables y seleccionar una etiqueta
let titulo = document.getElementById('Titulo')
let parrafo = document.querySelector('.Descripcion')
let boton = document.querySelectorAll('button')

console.log("El elemento con ID", titulo)
console.log("El elemento con querySelector:", parrafo)
console.log("El elemento con querySelectorAll es:", boton)


//Manipular la etiqueta
//Cambiar contenido
if (titulo){
    titulo.textContent = "Bienvenido a mi pagina";
}

//Cambiar Estilo
if (titulo){
    titulo.style.backgroundColor = "blue";
    titulo.style.fontStyle = "30px";   
}


//Crear nuevos elementos
let caja = document.createElement('div');

if (caja) {
    caja.textContent("Nuevo elemento creado con javascript")
    caja.style.border = "1px solid black";
    caja.style.padding = "10px";
    caja.style.margin = "5px";
}

document.body.appendChild(caja);



//3. Eventos
let boron = document.getElementById("button");

if (boron) {
    boton.addEventListener("click", function () {
        alert("Boton pulsado");
    })
}

if (boron) {
    boton.addEventListener("click", function () {
        alert("Boton presionado")
    })
}