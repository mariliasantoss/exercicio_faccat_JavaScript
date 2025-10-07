let carrosVendidos = parseInt(prompt("Digite o número de carros vendidos"))
let valorTotalVendas = parseFloat(prompt("Digite o valor total das vendas"))
let salarioFixo = parseFloat(prompt("Digite o salário fixo do vendedor"))
let valorPorCarro = parseFloat(prompt("Digite o valor que o vendedor recebe por carro vendido"))

let comissaoCarros = carrosVendidos * valorPorCarro;

let comissaoPercentual = valorTotalVendas * 0.05;

let salarioFinal = salarioFixo + comissaoCarros + comissaoPercentual;

alert("O salário final do vendedor é: R$ " + salarioFinal)