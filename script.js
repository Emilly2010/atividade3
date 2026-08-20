const button = document.querySelector("button")
const inputPreco = document.getElementById("preco")
const inputQuantidade = document.getElementById("quantidade")
const inputDinheiro = document.getElementById("dinheiro")
const ParagrafoResultado = document.getElementById("resultado")

const preco = Number(inputPreco)
const quantidade = Number(inputQuantidade)
const dinheiro = Number(inputDinheiro)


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

    const totalCompra = preco * quantidade

    if (dinheiro >= totalCompra) {
        const troco = dinheiro - totalCompra
        ParagrafoResultado.textContent = `TROCO = ${troco.toFixed(2)}`
    } else {
        const faltam = totalCompra - dinheiro
        ParagrafoResultado.textContent = `DINHEIRO INSUFICIENTE. FALTAM ${faltam.toFixed(2)} REAIS`
    }
}

