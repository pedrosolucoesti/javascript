let num = [5, 8, 2, 9, 3]

// Adicionar elemento à uma posição específica no array

num[5] = 6

// Ou adicionar um elemento ao último índice

num.push(1)

// Organizar os elementos em ordem crescente

num.sort()


for (let pos = 0; pos < num.length;pos++) {
    console.log(`A posição ${pos} tem o valor de ${num[pos]}`)
}

let pos = num.indexOf(8)
console.log(`O valor 8 está na posição ${pos}`)



