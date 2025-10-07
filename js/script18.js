let totalEleitores = parseInt(prompt("Qual o numero total de eleitores"))
let votosBrancos = parseInt(prompt("Qual o numero total de votos brancos"))
let votosNulo = parseInt(prompt("Qual é o total de votos nulos"))
let votosValido = parseInt(prompt("qual o total de votos validos"))

let percentualBrancos = (votosBrancos/ totalEleitores) * 100;
let percentualNulo = (votosNulo / totalEleitores) * 100;
let percentualValido = (votosValido / totalEleitores) * 100;

alert("A porcentagem de votos brancos é de " + percentualBrancos );
alert("A porcentagem de votos nulos é de " + percentualNulo )
alert("A porcentagem de votos válidos é de " + percentualValido )