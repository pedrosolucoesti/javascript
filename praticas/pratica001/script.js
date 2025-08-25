function verificar() {
    var numero = Number(document.getElementById('input-number').value);
    var res = document.getElementById('res')
    
    if (numero % 2 === 0) {
        res.innerHTML = `Seu número ( ${numero} ) é par`
    } else {
        res.innerHTML = `Seu número ( ${numero} ) é ímpar`
    }
}