let salarioMensal = parseFloat(prompt("Digite seu salario mensal atualmente"))
let porcentagemReajuste = parseFloat(prompt('qual a porcentagem do reajuste do salario'))

let aumento = (salarioMensal * porcentagemReajuste) /100
let novsalario = salarioMensal + aumento

alert("seu novo salario é de r$" + novosalario)
alert(" o seu aumento é de " + aumento)