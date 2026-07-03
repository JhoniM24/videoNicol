document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("balloon-container");
    const btnVideo = document.getElementById("btn-ver-video");
    const videoContainer = document.getElementById("video-container");
    const videoPrincipal = document.getElementById("video-principal");

    // 1. Mostrar video principal con scroll automático suave hacia abajo
    btnVideo.addEventListener("click", () => {
    videoContainer.classList.remove("hidden");
    btnVideo.style.display = "none";

    videoPrincipal.load();

    videoPrincipal.play().catch(error => {
        console.log(error);
    });

    setTimeout(() => {
        videoPrincipal.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }, 120);
});

    // Bancos de imágenes para los globos flotantes
    const fotosPareja = ["pareja1.jpg", "pareja2.jpg", "pareja3.jpg", "pareja4.jpg", "pareja5.jpg", "pareja6.jpg"];
    const fotosAtardecer = ["atardecer1.jpg", "atardecer2.jpg", "atardecer3.jpg", "atardecer4.jpg"];
    const frasesAtardecer = [
        "Para mi niña favorita 🤍",
        "Aunque no nos veamos siempre pienso en usted 🍏",
        "Mi mas bonita coincidencia siempre seras tu ✨",
        "Mi debilidad siempre serás tú 🥰"
    ];

    const colores = ["#ff5c8a", "#ff8fab", "#ffb3c1", "#fbc4ab", "#ffcad4"];

    // 2. Lógica de los Globos de Fondo
    function createBalloon() {
        const balloon = document.createElement("div");
        balloon.classList.add("balloon");

        const randomX = Math.random() * 85; 
        const randomDelay = Math.random() * 2;
        const randomColor = colores[Math.floor(Math.random() * colores.length)];

        balloon.style.left = `${randomX}%`;
        balloon.style.backgroundColor = randomColor;
        balloon.style.color = randomColor;
        balloon.style.animationDelay = `${randomDelay}s`;

        balloon.addEventListener("click", (e) => {
            const clickX = e.clientX;
            const clickY = e.clientY;

            const wrapper = document.createElement("div");
            wrapper.classList.add("popup-wrapper");
            wrapper.style.left = `${clickX - 70}px`;
            wrapper.style.top = `${clickY - 70}px`;

            const img = document.createElement("img");
            img.classList.add("popup-photo");

            const esAtardecer = Math.random() < 0.5;
            let tiempoVisible = 2500; 

            if (esAtardecer) {
                img.src = fotosAtardecer[Math.floor(Math.random() * fotosAtardecer.length)];
                tiempoVisible = 8000; 

                const txt = document.createElement("div");
                txt.classList.add("popup-text");
                txt.innerText = frasesAtardecer[Math.floor(Math.random() * frasesAtardecer.length)];
                wrapper.appendChild(img);
                wrapper.appendChild(txt);
            } else {
                img.src = fotosPareja[Math.floor(Math.random() * fotosPareja.length)];
                wrapper.appendChild(img);
            }

            document.body.appendChild(wrapper);
            balloon.remove();

            setTimeout(() => {
                wrapper.style.transition = "opacity 0.5s ease";
                wrapper.style.opacity = "0";
                setTimeout(() => wrapper.remove(), 500);
            }, tiempoVisible);
        });

        container.appendChild(balloon);
        setTimeout(() => balloon.remove(), 10000);
    }
    setInterval(createBalloon, 1400);

    // 3. Ventanas de Videos de Besos (Bucle de 6 segundos)
    const wordLinks = document.querySelectorAll(".word-link");
    
    wordLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            const clickX = e.clientX;
            const clickY = e.clientY;
            
            const archivoVideo = link.getAttribute("data-video");
            const frasePersonalizada = link.getAttribute("data-phrase");

            const wrapper = document.createElement("div");
            wrapper.classList.add("popup-wrapper");
            wrapper.style.left = `${clickX - 70}px`;
            wrapper.style.top = `${clickY - 70}px`;

            const videoBeso = document.createElement("video");
            videoBeso.src = archivoVideo; 
            videoBeso.classList.add("popup-video");
            videoBeso.autoplay = true;
            videoBeso.loop = true; 
            videoBeso.muted = true; 
            videoBeso.playsInline = true; 

            const txt = document.createElement("div");
            txt.classList.add("popup-text");
            txt.innerText = frasePersonalizada;

            wrapper.appendChild(videoBeso);
            wrapper.appendChild(txt);
            document.body.appendChild(wrapper);

            setTimeout(() => {
                wrapper.style.transition = "opacity 0.5s ease";
                wrapper.style.opacity = "0";
                setTimeout(() => wrapper.remove(), 500);
            }, 6000);
        });
    });
});