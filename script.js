const button = document.querySelector("button")
const inputPreco = document.getElementById("preco")
const inputQuantidade = document.getElementById("quantidade")
const inputDinheiro = document.getElementById("dinheiro")
const ParagrafoResultado = document.getElementById("resultado")


button.addEventListener("click", calcularTroco)

function calcularTroco() {

    if (inputPreco.value === "") {
        alert("Digite um valor válido.")
        return
    }

    if (inputQuantidade.value === "") {
        alert("Digite um valor válido.")
        return
    }

    if (inputDinheiro.value === "") {
        alert("Digite um valor válido.")
        return
    }

    const preco = Number(inputPreco.value)
    const quantidade = Number(inputQuantidade.value)
    const dinheiro = Number(inputDinheiro.value)

    const totalCompra = preco * quantidade

    if (dinheiro >= totalCompra) {
        const troco = dinheiro - totalCompra
        ParagrafoResultado.textContent = `TROCO = ${troco.toFixed(2)}`
    } else {
        const faltam = totalCompra - dinheiro
        ParagrafoResultado.textContent = `DINHEIRO INSUFICIENTE. FALTAM ${faltam.toFixed(2)} REAIS`
    }
}

