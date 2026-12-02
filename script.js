document.addEventListener("DOMContentLoaded", () => {
    const linkProgramacao = document.getElementById("link-programacao");
    const linkFisica = document.getElementById("link-fisica");

    if (linkProgramacao) {
        linkProgramacao.addEventListener("click", (e) => {
            e.preventDefault();
            window.open("https://lovable.app", "_blank");
        });
    }

    if (linkFisica) {
        linkFisica.addEventListener("click", (e) => {
            e.preventDefault();
            window.open("https://lovable.app", "_blank");
        });
    }
});



