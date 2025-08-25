function tabuada() {
    let number = Number(document.getElementById('number').value)

    let tab = document.getElementById('select-tabuada')

    if (number.length == 0 ) {
        window.alert('Por favor, digite um número: ')
    } else {
        let c = 1

        tab.innerHTML = ''

        while (c <= 10) {
            let item = document.createElement('option')
            item.text = `${number} x ${c} = ${number*c}`
            item.value = `tab${c}`
            tab.appendChild(item)
            c++
        }
    }
}