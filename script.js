document.addEventListener("DOMContentLoaded", () => {
    const links = document.querySelectorAll("nav a");

    links.forEach(link => {
        link.addEventListener("click", (evento) => {
            evento.preventDefault();

            // Remove o destaque roxo de todos os links
            links.forEach(item => item.classList.remove("ativo"));

            // Adiciona o destaque roxo no link clicado
            link.classList.add("ativo");

            // Faz a página rolar suavemente até a seção correspondente
            const idDestino = link.getAttribute("href");
            const secaoDestino = document.querySelector(idDestino);

            if (secaoDestino) {
                secaoDestino.scrollIntoView({ behavior: "smooth" });
            }
        });
    });
});
