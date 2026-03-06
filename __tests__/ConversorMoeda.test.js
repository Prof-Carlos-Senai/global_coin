const ConversorMoeda = require('../models/ConversorMoeda')

describe('Teste unitário da Classe ConversorMoeda', () => {
    const conversor = new ConversorMoeda()

    test('Deve converter Reais para Dolar com 2 casas decimais', () => {
        // Exemplo: R$ 50,00 com cotação de 5.00 = 10.00 Dólares
        const resultado = conversor.converterParaDolar(50, 5.00)
        // Requisito: Utilizar toBeCloseTo para as divisões 
        expect(resultado).toBeCloseTo(10.00, 2)
    });

    test('Deve converter Reais para Euro com 2 casas decimais', () => {
        // Exemplo: R$ 60,00 com cotação de 6.00 = 10.00 Euros
        const resultado = conversor.converterParaEuro(60, 6.00)
        expect(resultado).toBeCloseTo(10.00, 2)
    })
})