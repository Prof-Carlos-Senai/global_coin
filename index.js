const rl = require('readline-sync')
const ConversorMoeda = require('./models/ConversorMoeda')
const Taxas = require('./models/Taxas')

console.log("=== GlobalCoin: Corretora de Cambio ===")

// Instanciação das classes
const conversor = new ConversorMoeda()
const taxaManager = new Taxas()

// Entrada de dados
const valorReais = Number(rl.question("Informe o valor em Reais (R$): "))
const opcao = rl.keyInSelect(['Dolar', 'Euro'], 'Para qual moeda deseja converter?')

if (opcao === -1) {
    console.log("Operacao cancelada.")
    process.exit()
}

const cotacao = Number(rl.question(`Informe a cotacao atual da moeda escolhida: `))

let valorConvertido = 0
let moedaNome = ""

// Lógica de conversão baseada na escolha
if (opcao === 0) {
    valorConvertido = conversor.converterParaDolar(valorReais, cotacao)
    moedaNome = "Dolares"
} else {
    valorConvertido = conversor.converterParaEuro(valorReais, cotacao)
    moedaNome = "Euros"
}

// Aplicação de encargos
const iof = taxaManager.calcularIOF(valorReais)
const valorComTaxaOperacional = taxaManager.adicionarTaxaOperacional(valorReais)

console.log("\n--- Resumo da Operacao ---")
console.log(`Valor original: R$ ${valorReais.toFixed(2)}`)
console.log(`IOF (6,38%): R$ ${iof.toFixed(2)}`)
console.log(`Taxa Operacional Fixa: R$ 15,00`)
console.log(`Custo total em Reais: R$ ${(valorComTaxaOperacional + iof).toFixed(2)}`)
console.log(`--------------------------`)
console.log(`VALOR FINAL CONVERTIDO: ${valorConvertido.toFixed(2)} ${moedaNome}`)
console.log("==========================")