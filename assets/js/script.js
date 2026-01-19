function pintar(elemento, color = "green") {
  elemento.style.backgroundColor = color;
}

const ele = document.getElementById("ele1");

// Al hacer clic, pasa amarillo como color
ele.addEventListener("click", function() {
  pintar(ele, "yellow");
});