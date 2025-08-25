function verificar() {
    var data = new Date()
    var ano = data.getFullYear()
    var fano = document.getElementById('txtano')
    var res = document.getElementById('res')
    if (fano.value.length == 0 || Number(fano.value) > ano) {
        window.alert('[ERRO] Verifique os dados e tente novamente.')
    } else {
        window.alert('Tudo ok!')
    }

    var fsex = document.getElementsByName('radsex')
    var idade = ano - Number(fano.value)
    var genero = ''
    var img = document.createElement('img')
    img.setAttribute('id', 'foto')

    if (fsex[0].checked) {
        genero = 'Homem'
        
        if (idade >= 0 && idade < 10) {
            // Criança
            genero = 'um menino'
            img.setAttribute('src', 'imagens/crianca-homem-foto.png')
        } else if (idade < 21) {
            // Jovem
            genero = 'um jovem'
            img.setAttribute('src', 'imagens/jovem-foto.png')
        } else if (idade < 50) {
            //Adulto
            genero = 'um adulto'
            img.setAttribute('src', 'imagens/homem-foto.png')
        } else {
            // Idoso
            genero = 'um idoso'
            img.setAttribute('src', 'imagens/idoso-foto.png')
        }

    } else if (fsex[1].checked) {
        genero = 'Mulher'
        if (idade >= 0 && idade <10) {
            // Criança
            genero = 'uma menina'
            img.setAttribute('src', 'imagens/crianca-mulher-foto.png')
        } else if (idade < 21) {
            // Jovem
            genero = 'um jovem'
            img.setAttribute('src', 'imagens/jovem-mulher-foto.png')
        } else if (idade < 50) {
            //Adulto
            genero = 'um adulto'
            img.setAttribute('src', 'imagens/mulher-foto.png')
        } else {
            // Idoso
            genero = 'um idoso'
            img.setAttribute('src', 'imagens/idosa-foto.png')
        }
    } 
    res.style.textAlign = 'center'
    res.innerHTML = `Detectamos ${genero} com ${idade} anos.`
    res.appendChild(img)
}