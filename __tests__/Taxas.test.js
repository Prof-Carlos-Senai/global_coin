const Taxas = require('../models/Taxas')

describe('Teste unitário da Classe Taxas', () => {
    const taxas = new Taxas()

    test('Deve calcular o IOF com precisao de 4 casas decimais', () => {
        const valor = 100.00
        const resultadoEsperado = 6.38 // 100 * 0.0638
        
        // Requisito: Utilizar toBeCloseTo(resultado, 4) para o IOF 
        expect(taxas.calcularIOF(valor)).toBeCloseTo(resultadoEsperado, 4)
    })

    test('Deve adicionar a taxa operacional fixa de R$ 15,00', () => {
        const valorOriginal = 100.00
        const resultadoEsperado = 115.00 // 100 + 15
        
        expect(taxas.adicionarTaxaOperacional(valorOriginal)).toBe(resultadoEsperado)
    })
})