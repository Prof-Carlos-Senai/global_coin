class Taxas {
    // Retorna o imposto de valor x 0.0638
    calcularIOF(valor) {
        return valor * 0.0638
    }

    // Retorna valor + 15.00 (taxa fixa)
    adicionarTaxaOperacional(valor) {
        return valor + 15.00
    }
}

module.exports = Taxas