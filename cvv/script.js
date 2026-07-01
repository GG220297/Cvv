

const texto =
"Desarrolladora Web • Android • Redes • Bases de Datos";

let indice = 0;

function escribirTexto() {

    if (indice < texto.length) {

        document.getElementById("typing").innerHTML +=
            texto.charAt(indice);

        indice++;

        setTimeout(escribirTexto, 80);
    }
}

escribirTexto();


const elementosOcultos =
    document.querySelectorAll(".oculto");

function mostrarElementos() {

    elementosOcultos.forEach(elemento => {

        const posicion =
            elemento.getBoundingClientRect().top;

        const pantalla =
            window.innerHeight;

        if (posicion < pantalla - 100) {

            elemento.classList.add("mostrar");
        }

    });

}

window.addEventListener(
    "scroll",
    mostrarElementos
);

mostrarElementos();


const barras =
    document.querySelectorAll(".progreso");

function animarBarras() {

    barras.forEach(barra => {

        const posicion =
            barra.getBoundingClientRect().top;

        if (posicion < window.innerHeight) {

            barra.style.width =
                barra.dataset.width;
        }

    });

}

window.addEventListener(
    "scroll",
    animarBarras
);

animarBarras();


window.addEventListener("scroll", () => {

    const scroll =
        window.pageYOffset;

    document.querySelector("header").style.backgroundPositionY =
        scroll * 0.5 + "px";

});



const titulos = [
    "Portafolio Profesional",
    "Desarrolladora Web",
    "Android Developer",
    "Ingeniería TI"
];

let contador = 0;

setInterval(() => {

    document.title =
        titulos[contador];

    contador++;

    if (contador >= titulos.length) {

        contador = 0;
    }

}, 2500);


const botonArriba =
    document.createElement("button");

botonArriba.innerHTML = "↑";

document.body.appendChild(botonArriba);

botonArriba.style.position = "fixed";
botonArriba.style.bottom = "20px";
botonArriba.style.right = "20px";
botonArriba.style.padding = "12px 16px";
botonArriba.style.border = "none";
botonArriba.style.borderRadius = "50%";
botonArriba.style.cursor = "pointer";
botonArriba.style.fontSize = "20px";
botonArriba.style.display = "none";
botonArriba.style.zIndex = "999";

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        botonArriba.style.display = "block";

    } else {

        botonArriba.style.display = "none";
    }

});

botonArriba.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});