function verificar() {

    var mescola = Number(document.getElementById('media-escola').value) / 3
    var res = document.getElementById('res')

    nota1 = Number(document.getElementById('nota1').value)
    nota2 = Number(document.getElementById('nota2').value)
    nota3 = Number(document.getElementById('nota3').value)

    var total = Number(nota1 + nota2 + nota3) / 3
    
    if (total < mescola) {
        res.innerHTML = `Sua média foi de ${total} pontos, infelizmente você não passou, boa sorte!`
    } else if (total >= mescola)
        res.innerHTML = `Sua média foi de ${total} pontos, parabéns!!`
}   