let number = Number(document.getElementById('input-number').value)

let lista = document.getElementById('campo-numbers')

let res = document.getElementById('res')

let valores = []

function isNumero(n) {
    if ( Number(n) >= 1 && Number(n) <=100) {
        return true
    } else {
        return false
    }
}

function inLista(n) {
    if (lista.indexOf(Number(n) != -1 )) {
        return true
    } else {
        return false
    }
}

function adicionar() {
   if (isNumero(number.value) && !inLista(number.value, valores)) {
        window.alert('Tudo ok!')
   } else {
        window.alert('Valor inválido ou já encontrada na lista.')
   }
}   