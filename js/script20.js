let custoFabrica = parseFloat(prompt("Digite o custo de fábrica do carro:"))

let percentualDistribuidor = 28 / 100
let percentualImpostos = 45 / 100

let valorDistribuidor = custoFabrica * percentualDistribuidor
let valorImpostos = custoFabrica * percentualImpostos

let custoFinal = custoFabrica + valorDistribuidor + valorImpostos

alert("O custo final ao consumidor é: R$ " + custoFinal)