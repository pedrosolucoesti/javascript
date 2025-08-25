var temaescuroativo = true;

function trocartema() {
    var escuro = document.getElementById('darkbutton');
    var body = document.body;

    if (temaescuroativo) {
        escuro.style.background = 'black'
        escuro.style.color = 'white'
        escuro.innerHTML = 'Tema Escuro'
        body.classList.remove('tema-escuro');
        body.classList.add('tema-claro');
    } else {
        escuro.style.background = 'white';
        escuro.style.color = 'black';
        escuro.innerHTML = 'Tema Claro';
        body.classList.remove('tema-claro');
        body.classList.add('tema-claro');
    }

    temaescuroativo = !temaescuroativo;
}

function transition() {
    var header = document.header;
    header.classList.add('transition-load');
}