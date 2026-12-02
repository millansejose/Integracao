document.addEventListener("DOMContentLoaded", () => {
    const links = document.querySelectorAll("nav a");

    links.forEach(link => {
        link.addEventListener("click", (evento) => {
            const destino = link.getAttribute("href");

            // Aplica rolagem suave APENAS se for um link interno (começa com #)
            if (destino.startsWith("#")) {
                evento.preventDefault();
                
                links.forEach(item => item.classList.remove("ativo"));
                link.classList.add("ativo");

                const secaoDestino = document.querySelector(destino);
                if (secaoDestino) {
                    secaoDestino.scrollIntoView({ behavior: "smooth" });
                }
            }
            // Se for um link externo (http/https), o navegador abrirá normalmente!
        });
    });
});

