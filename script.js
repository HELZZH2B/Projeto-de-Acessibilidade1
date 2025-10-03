document.addEventListener("DOMContentLoaded", () => {
    const btnAcess = document.querySelector("#btn-acess");
    const boxAcess = document.querySelector("#box-acess");

    // Toggle menu acessibilidade
    btnAcess.addEventListener("click", () => {
        btnAcess.classList.toggle("rotacao-botao");
        boxAcess.classList.toggle("apresenta-lista");
    });

    const btnMais = document.querySelector("#font-plus");
    const btnMenos = document.querySelector("#font-minus");

    let fonteBase = 1; // tamanho inicial em rem

    btnMais.addEventListener("click", () => {
        fonteBase += 0.1;
        document.body.style.fontSize = fonteBase + "rem";
    });

    btnMenos.addEventListener("click", () => {
        fonteBase -= 0.1;
        document.body.style.fontSize = fonteBase + "rem";
    });
});