function mostrarMensaje() {
    const popup = document.createElement("div");
    popup.textContent = "¡Bienvenido al mundo de la música!";
    popup.style.position = "fixed";
    popup.style.top = "20px";
    popup.style.right = "20px";
    popup.style.padding = "15px 20px";
    popup.style.background = "#4CAF50";
    popup.style.color = "#fff";
    popup.style.borderRadius = "10px";
    popup.style.opacity = "0";
    popup.style.transition = "opacity .5s, transform .5s";
    popup.style.transform = "translateY(-20px)";
    document.body.appendChild(popup);

    setTimeout(() => {
        popup.style.opacity = "1";
        popup.style.transform = "translateY(0)";
    }, 50);

    setTimeout(() => {
        popup.style.opacity = "0";
        popup.style.transform = "translateY(-20px)";
        setTimeout(() => popup.remove(), 500);
    }, 2500);
}

let canciones = JSON.parse(localStorage.getItem("canciones")) || [];

const form = document.getElementById("formCancion");
const tabla = document.querySelector("#tablaCanciones tbody");

if (form) {
    form.addEventListener("submit", e => {
        e.preventDefault();

        let titulo = document.getElementById("titulo").value;
        let artista = document.getElementById("artista").value;

        canciones.push({ titulo, artista });
        localStorage.setItem("canciones", JSON.stringify(canciones));

        form.reset();
        mostrarCanciones();
        animacionGuardado();
    });
}
function animacionGuardado() {
    const msg = document.createElement("div");
    msg.textContent = "Canción agregada";
    msg.style.position = "fixed";
    msg.style.bottom = "20px";
    msg.style.left = "50%";
    msg.style.transform = "translateX(-50%)";
    msg.style.background = "#2196F3";
    msg.style.color = "#fff";
    msg.style.padding = "10px 20px";
    msg.style.borderRadius = "10px";
    msg.style.opacity = "0";
    msg.style.transition = "opacity .5s";
    document.body.appendChild(msg);

    setTimeout(() => msg.style.opacity = "1", 50);
    setTimeout(() => {
        msg.style.opacity = "0";
        setTimeout(() => msg.remove(), 500);
    }, 1500);
}

function mostrarCanciones() {
    if (!tabla) return;

    tabla.innerHTML = "";
    canciones.forEach((c, index) => {
        const fila = document.createElement("tr");
        fila.innerHTML = `
            <td>${c.titulo}</td>
            <td>${c.artista}</td>
            <td><button class="btnEliminar">Eliminar</button></td>
        `;
        fila.style.opacity = "0";
        fila.style.transform = "translateX(-20px)";
        fila.style.transition = "opacity .4s, transform .4s";

        setTimeout(() => {
            fila.style.opacity = "1";
            fila.style.transform = "translateX(0)";
        }, 50);

        fila.querySelector(".btnEliminar").addEventListener("click", () => eliminarCancion(index));

        tabla.appendChild(fila);
    });
}

function eliminarCancion(i) {
    canciones.splice(i, 1);
    localStorage.setItem("canciones", JSON.stringify(canciones));
    mostrarCanciones();
}

mostrarCanciones();
document.querySelectorAll("a").forEach(enlace => {
    enlace.addEventListener("click", () => {
        document.body.style.transition = "opacity .3s";
        document.body.style.opacity = 0;
    });
});
