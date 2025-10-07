let anoAtual = parseInt(prompt("Digite o ano atual:"))
let anoNascimento = parseInt(prompt("Digite o ano de nascimento:"))

let idade = anoAtual - anoNascimento

if (idade >= 16) {
  alert("Você poderá votar este ano! Idade: " + idade)
} else {
  alert("Você NÃO poderá votar este ano. Idade: " + idade)
}