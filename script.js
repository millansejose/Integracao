document.addEventListener("DOMContentLoaded", () => {
    // 1. Controle de tamanho da fonte (Acessibilidade)
    const html = document.documentElement;
    let tamanhoFonte = 16;

    const btnAumentar = document.getElementById("btn-aumentar-fonte");
    const btnDiminuir = document.getElementById("btn-diminuir-fonte");
    const btnResetar = document.getElementById("btn-resetar-fonte");
    const btnContraste = document.getElementById("btn-contraste");

    btnAumentar.addEventListener("click", () => {
        if (tamanhoFonte < 24) {
            tamanhoFonte += 2;
            html.style.fontSize = tamanhoFonte + "px";
        }
    });

    btnDiminuir.addEventListener("click", () => {
        if (tamanhoFonte > 12) {
            tamanhoFonte -= 2;
            html.style.fontSize = tamanhoFonte + "px";
        }
    });

    btnResetar.addEventListener("click", () => {
        tamanhoFonte = 16;
        html.style.fontSize = tamanhoFonte + "px";
    });

    // 2. Controle de Alto Contraste
    btnContraste.addEventListener("click", () => {
        document.body.classList.toggle("alto-contraste");
    });

    // 3. Garante abertura dos links em nova aba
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




