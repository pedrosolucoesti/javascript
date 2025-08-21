var agora = new Date()
var hora = agora.getHours()
var minutos = agora.getMinutes()


var dia = 'bom dia!!'
var tarde = 'boa tarde!!'
var noite = 'boa noite!!'
var madrugada = 'boa madrugada!!'

console.log(`Agora são exatamente ${hora} horas.`)

if (hora >=0 && hora < 5) {
    console.log(`Agora ${hora}:${minutos}, ${madrugada}`)
} else if (hora >= 5 && hora <= 12) {
    console.log(`Agora são ${hora}:${minutos}, ${dia}`)
} else if (hora < 18 && hora > 12) {
    console.log(`Agora são ${hora}:${minutos}, ${tarde}`)
} else if (hora >= 18 && hora <= 24) {
    console.log(`Agora são ${hora}:${minutos}, ${noite}`)
}