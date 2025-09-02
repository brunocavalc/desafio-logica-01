function calcularDesconto(valorDaCompra, valorDoDesconto){
    const precoFinalDoProduto = valorDaCompra - valorDoDesconto

    return precoFinalDoProduto
}

module.exports = {
    calcularDesconto
}