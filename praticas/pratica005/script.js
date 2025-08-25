function calcular() {
    var salario = Number(document.getElementById('input-salario').value)
    var horas = Number(document.getElementById('input-horas').value)

    var res = document.getElementById('res')

    if (salario == '' || horas == '') {
        alert('Preencha todos os campos e tente novamente.')
    } else {
        var resul = salario / horas
        res.innerHTML = `Você ganhou R$${resul} por hora.`
    }
}