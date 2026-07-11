// Animación al hacer scroll
const elementos = document.querySelectorAll(".tarjeta, .evento");

const mostrarElemento = () => {
  elementos.forEach((elemento) => {
    const posicion = elemento.getBoundingClientRect().top;
    const alturaPantalla = window.innerHeight;

    if (posicion < alturaPantalla - 100) {
      elemento.style.opacity = "1";
      elemento.style.transform = "translateY(0)";
    }
  });
};

elementos.forEach((elemento) => {
  elemento.style.opacity = "0";
  elemento.style.transform = "translateY(40px)";
  elemento.style.transition = "all 0.8s ease";
});

window.addEventListener("scroll", mostrarElemento);
window.addEventListener("load", mostrarElemento);

// Botón para volver arriba
const boton = document.createElement("button");
boton.innerHTML = "⬆";
boton.id = "subir";
document.body.appendChild(boton);

boton.style.position = "fixed";
boton.style.bottom = "20px";
boton.style.right = "20px";
boton.style.padding = "12px 16px";
boton.style.border = "none";
boton.style.borderRadius = "50%";
boton.style.background = "#0d6efd";
boton.style.color = "white";
boton.style.fontSize = "20px";
boton.style.cursor = "pointer";
boton.style.display = "none";
boton.style.boxShadow = "0 5px 10px rgba(0,0,0,.3)";

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    boton.style.display = "block";
  } else {
    boton.style.display = "none";
  }
});

boton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});