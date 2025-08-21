var idade = 67
var op = 'Voto opcional!'
var ob = 'Voto obrigatório!'
var nv = 'Não vota!'


console.log(`Você tem ${idade} anos.`)
if (idade < 16) {
    console.log(nv)
} else if (idade < 18 || idade > 65) {
    console.log(op)
} else { (idade >= 18) 
    console.log(ob)
}