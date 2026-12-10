
const dadosMedicamentos = {
    opicao2: "C1",
    opicao3: "C1",
    opicao4: "C1",
    opicao5: "C1",
    opicao6: "C1",
    opicao7: "C1",
    opicao8: "B1",
    opicao9: "C1",
    opicao10: "C1",
    opicao11: "C1",
    opicao12: "B1",
    opicao13: "B1",
    opicao14: "C1",
    opicao15: "C1",
    opicao16: "C1",
    opicao17: "A2",
    opicao18: "B1",
    opicao19: "B1",
    opicao20: "C1",
    opicao21: "C1",
    opicao22: "C1",
    opicao23: "B1",
    opicao24: "B1",
    opicao25: "C1",
    opicao26: "C1",
    opicao27: "C1",
    opicao28: "C1",
    opicao29: "C1",
    opicao30: "C1",
    opicao31: "C1",
    opicao32: "C1",
    opicao33: "C1",
    opicao34: "B1",
    opicao35: "C1",
    opicao36: "C1",
    opicao37: "A2"
};

function atualizarDadosMedicamento() {

    const menu = document.getElementById("menu");
    const campoPortaria = document.getElementById("campoPortaria");
    const campoClasse = document.getElementById("campoClasse");
    const imagem = document.getElementById("imagemMedicamento");

    const classe = dadosMedicamentos[menu.value];

    if (classe) {

        campoPortaria.value = "PORT. 344/98";
        campoClasse.value = classe;

        const imagens = {
            A2: "./_img/Notificacao_Rec_A_Amarela.png",
            B1: "./_img/Notificacao_Rec_B_Azul.png",
            C1: "./_img/Receita_Contr_Espl.png"
        };

        imagem.onerror = function() {
            console.error("Erro ao carregar imagem:", imagem.src);
            imagem.style.display = "none";
        };

        imagem.onload = function() {
            imagem.style.display = "block";
        };

        imagem.src = imagens[classe];

    } else {

        campoPortaria.value = "";
        campoClasse.value = "";

        imagem.style.display = "none";
        imagem.removeAttribute("src");
        imagem.onerror = null;
        imagem.onload = null;
    }
}


document.addEventListener("DOMContentLoaded", function () {

    const hoje = new Date();

    const dia = String(hoje.getDate()).padStart(2, "0");

    const meses = [
        "Janeiro",
        "Fevereiro",
        "Março",
        "Abril",
        "Maio",
        "Junho",
        "Julho",
        "Agosto",
        "Setembro",
        "Outubro",
        "Novembro",
        "Dezembro"
    ];

    const mes = meses[hoje.getMonth()];

    const ano = hoje.getFullYear();

    document.getElementById("dia-atual").textContent = dia;
    document.getElementById("mes-atual").textContent = mes;
    document.getElementById("ano-atual").textContent = ano;

});
