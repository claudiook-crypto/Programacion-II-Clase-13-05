alert("Bienvenidos");
console.log("Hola")
document.querySelector('h1').innerHTML = 'Nuevo titulo'
document.querySelector('#boton').oneclick=function(){
    document.body.style.backgroundColor = 'lightblue';
}

let nombre ="Curso de Programacion Web";
let descripcion="Aprendemos HTML, CSS y JavaScript.";
let precio = 8900;

document.getElementById("nombreProducto").innerHTML=nombre;
document.getElementById("descripcionProducto").innerHTML=descripcion;
document.getElementById("precioProducto").innerHTML="Precio: $" + precio;

let tituloCurso = "Curso Java JavaScript";
let descripcionCurso = "Aprende JavaScript";
let precioCurso = 89976;
let estadoCurso = "Disponible";

document.getElementById("tituloCurso").innerHTML = tituloCurso;
document.getElementById("descripcionCurso").innerHTML = descripcionCurso;
document.getElementById("precioCurso").innerHTML = "Precio: $" + precio;
document.getElementById("estadoCurso").innerHTML = estadoCurso;


