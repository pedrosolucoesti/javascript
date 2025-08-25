function verificar_idade() {
    var idade = Number(document.getElementById('input-idade').value)
    var res = document.getElementById('res')

    if (idade < 18) {
        res.innerHTML = `Sua idade é de ${idade} anos, você ainda não é de maior!`
    } else if (idade < 50) {
        res.innerHTML = `Sua idade é de ${idade} anos, você já é de maior!`
    } else {
        res.innerHTML = `Sua idade é de ${idade} anos, você tá ficando novo novo kkkk`
    }
}