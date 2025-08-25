let valores = [8, 1, 7, 4, 2, 9]

let pos = 0

// Mostrar elementos de um array / vetor usando estrutura de repetição

for (; pos < valores.length; pos++) {
    console.log(`A posição ${pos} tem o valor ${valores[pos]}`)
}

// Simplificando

for (let pos in valores) {
    console.log(`A posição ${pos} tem o valor ${valores[pos]}`)
}

// Buscar valores dentro de uma array / vetor

num.indexOf(7)