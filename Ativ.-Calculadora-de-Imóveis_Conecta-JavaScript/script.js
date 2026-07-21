const precoInicial = 3000;

function calcularImovel(metragem, quartos) {

    let preco;

    switch (quartos) {

        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
            preco = metragem * precoInicial;
            break;

        default:
            alert("Não permitido.");
            return null;
    }

    return preco;
}

function calcular() {

    let quartos = Number(document.getElementById("quartos").value);
    let metragem = Number(document.getElementById("metragem").value);

    let preco = calcularImovel(metragem, quartos);

    if (preco != null) {
        alert("Preço do imóvel: R$ " + preco.toLocaleString("pt-BR"));
    }

}