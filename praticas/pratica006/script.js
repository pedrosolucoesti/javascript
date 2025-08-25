function frutas() {
    let fruta = [(document.getElementById('input-1').value), (document.getElementById('input-2').value), (document.getElementById('input-3').value), (document.getElementById('input-4').value), (document.getElementById('input-5').value)]

    console.log(fruta[0], fruta[4])
}

// Percorrendo - Crie um array de 10 números e mostre todos no console usando um for.


let numeros = [17, 4, 2008, 1973, 1980, 2005, 5, 3, 7, 21]

let pos = 0

for (; pos < numeros.length || numeros[pos] % 2 === 0; pos++) {
    console.log(`A posição ${pos} recebe o valor de ${numeros[pos]}`)
}


