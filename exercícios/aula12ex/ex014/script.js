function carregar(){
    var msg = document.getElementById('msg')
    var img = document.getElementById('imagem')
    var data = new Date()
    // var hora = data.getHours()
    var hora = 9
    msg.innerHTML = `Agora são ${hora} horas.`
    if (hora >= 0 && hora < 12) {
        // Bom dia!
        img.src = 'imagens/foto-manha.png'
        document.body.style.background = '#7F6C20'

    } else if (hora >= 12 && hora < 18) {
        // Boa tarde!
        img.src = 'imagens/foto-tarde.png'
        document.body.style.background = '#D15A07'
    } else {
        // Boa noite!
        img.src = 'imagens/foto-noite.png'
        document.body.style.background = '#1A3257'
    }
}
