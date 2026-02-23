// 1- Verifique se um número é positivo ou negativo
let numero = -41
if(numero>=0){
    console.log("Este número é positivo")
} else {
    console.log("Este número é negativo")
}

// 2- Maior de idade
let idade = 13
if(idade>=18){
    console.log("Você é maior de idade")
} else {
    console.log("Você é menor de idade")
}

// 3- Número par ou ímpar
let numero_2 = 7
if(numero_2%2 == 0){
    console.log("Número par")
} else {
    console.log("Número ímpar")
}

// 4 - Situação do aluno
let nota = 8
if(nota>6){
    console.log("Você foi aprovado 👌")
} else {
    console.log("Você foi reprovado")
}

// 5-Pode votar?
let idade_2 = 15
if(idade_2>=16){
    console.log("Você pode votar")
} else {
    console.log("Você ainda não pode votar")
}

// 6 - Senha correta
let senha = 1235
if(senha == 1234){
    console.log("Aceso permitido")
} else {
    console.log("Acesso negado")
}

// 7- Temperatura do dia
let temperatura = 32
if(temperatura>25){
    console.log("Está quente")
} else {
    console.log("Está frio")
}

// 8- Altura para brinquedo
let altura = 1.12
if(altura>1.40){
    console.log("Você pode brincar!")
} else {
    console.log("Você não pode brincar")
}

// 9- Número positivo, negativo ou zero
let numero_3 = -7
if(numero_3 == 0){
    console.log("É um zero")
} else if(numero_3>0) {
    console.log("é um número positivo")
} else {
    console.log("É um número negativo")
}

// 10 - Classificação de nota
let nota_2 = 2
if(nota_2>=9){
    console.log("Excelente")
} else if(nota_2 == 7 || nota_2 == 8){
    console.log("Bom")
} else if(nota_2 == 6){
    console.log("Regular")
} else {
    console.log("Reprovado")
}

// 11- Pode dirigir?
let idade_3 = 17
let temCNH = true;
if(idade_3 == 18 && temCNH==true){
    console.log("Pode dirigir")
} else {
    console.log("Não pode dirigir ainda :)")
}

// 12- Desconto na compra
let compra = 1180 
if(compra>100){
    console.log("Ganhou desconto!")
} else {
    console.log("Não ganhou desconto")
}

// 13- Login do sistema
let user = "admin"
let senha_2 = 122
if(user=="admin" && senha_2==123){
    console.log("Login realizado")
} else {
    console.log("Erro de login")
}

// 14- Classificação de filme
let idade_4 = 13
if(idade_4>=16){
    console.log("Você pode assistir a esse filme")
} else {
    console.log("Você ainda não pode assistir a esse filme")
}

// 15 - Semáforo
let cor = "amarelo"
if(cor=="verde"){
    console.log("Pode passar")
} else if (cor == "amarelo"){
    console.log("Atenção!")
} else if (cor == "vermelho"){
    console.log("Pare!")
} else {
    console.log("Erro! Escolha verde, amarelo ou vermelho")
}


// EXTRA
let media = 5.4
let faltas = 21
if(media<5 && faltas>20){
    console.log("Reprovado")
} else if (media>=5 && faltas > 20 || media<=6.9 && faltas > 20){
    console.log("Reprovado!")
} else if(media>7 && faltas>20){
    console.log("Reprovado")
} else if(media>9 && faltas<5){
    console.log("Aprovado com excelência!!")
}


