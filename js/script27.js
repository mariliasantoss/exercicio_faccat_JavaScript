let nota1 = parseFloat(prompt("Digite a primeira nota do aluno:"))
let nota2 = parseFloat(prompt("Digite a segunda nota do aluno:"))

let media = (nota1 + nota2) / 2

if (media >= 6) {
  alert("Aluno APROVADO! Média: " + media)
} else {
  alert("Aluno REPROVADO! Média: " + media)
}