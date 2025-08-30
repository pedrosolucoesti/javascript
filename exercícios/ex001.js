/*

let pedro = 17

pedro++ // Adiciona 1 á variável pedro, pedro passa a valer 18

pedro-- // Subtrai 1 à variável pedro, pedro passa a valer 17 novamente

pedro*=2 // Múltiplica o valor de pedro ( 17 ) por 2, pedro passa a valer 34

pedro/=2 // Divide o valor de pedro ( 34 ) por 2, pedro passa a valer 17 novamente

pedro+= 13 // Adiciona 13 ao valor de pedro, pedro passa a valer 30

pedro-= 13 // Subtrai 13 ao valor de pedro, pedro passa a valer 17

let nome = "Pedro Lael da Hora Lima"



console.log(nome.length) // Length significa comprimento
console.log(nome.toUpperCase()) // Transforma todas as letras em maiúsculas
console.log(nome.toLowerCase()) // Transforma todas as letras em minúsculas

console.log(nome.substring(0,5)); // Seleciona um pedaço da string através da posição

let pedaço = nome.split(" ") // Divide a string em pedaços apartir do caracter especificado no parêntese (" ")

console.log(pedaço[0]) // No caso eu selecionei o caracter que também conta em uma string, o (" ") espaço, então onde estiver espaço ele vai separar em pedaços - E para selecionar um pedaço dessa string, basta informar a posição, no caso com os colchetes[]

*/


const pessoa = {
    nome: "Marcio",
    sobrenome: "Lima",
    idade: "51",
    pesdefrutas: ["Jambo", "Coco", "Cajá"],
    endereco:    {

        rua: "Rua Castelo Branco",
        estado: "BA",
        cidade: "Governador Mangabeira",
        complemento: "Sítio"

    }
}

// Acessar uma propriedade de um objeto
console.log(pessoa.nome)

// Acessar uma propriedade de uma propriedade
console.log(pessoa.endereco.cidade)

// Acessar um elemento de uma propriedade
console.log(pessoa.pesdefrutas[0])


// Criar um vetor de objetos

const tarefa = [
    {
        id: 1,
        texto: "Tirar o lixo",
        completo: false
    },
    {
        id: 2,
        texto: "Varrer o chão",
        completo: true
    },
    {
        id: 3,
        texto: "Lavar o carro",
        completo: false
    }
]

console.log(tarefa[1].texto)

console.log(JSON.stringify(tarefa))