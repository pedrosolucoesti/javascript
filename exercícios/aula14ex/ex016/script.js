function contar() {

    let inicio = Number(document.getElementById('txti').value)

    let fim = Number(document.getElementById('txtf').value)

    let passos = Number(document.getElementById('txtp').value)

    let res = document.getElementById('res')

    if (inicio.length == 0 || fim.length == 0 || passos.length == 0 ) {
        res.innerHTML = 'Confira todos os campos antes da contagem.'
    } else {

        res.innerHTML = 'Contando: '

        if (passos <= 0 ) {
            window.alert('Passo inválido! Considerando passo 1')
            passos = 1
        }
    
        if (inicio < fim) {

            for (let c = inicio ; c < fim; c += passos) {
            res.innerHTML += ` ${c} >`
            }
            res.innerHTML += ` ${fim}`

        } else {

            for (let c = inicio ; c > fim; c -= passos) {
            res.innerHTML += ` ${c} >`
            }
            res.innerHTML += ` ${fim}`

        }

    }

}