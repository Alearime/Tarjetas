const botones = document.querySelectorAll(".btn-contacto");

botones.forEach(function(boton){

boton.addEventListener("click", function(){

const nombre = boton.parentElement.querySelector("h2").textContent;

alert("Contacto de: " + nombre);

});


boton.addEventListener("mouseover", function(){

boton.textContent = "Enviar mensaje";

});

boton.addEventListener("mouseout", function(){

boton.textContent = "Contacto";

});

});