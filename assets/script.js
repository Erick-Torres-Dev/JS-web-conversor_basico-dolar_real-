let dolar = 5.1 

let usdInput = document.querySelector("#usd")
let brlInput = document.querySelector("#brl")

usdInput.addEventListener("keyup", () => {
    convert("usd-to-brl")
})

brlInput.addEventListener("keyup", () => {
    convert("brl-to-usd")
})

usdInput.addEventListener("blur",() => {
    usdInput.value = formatCurrency(usdInput.value)
})

brlInput.addEventListener("blur",() => {
    brlInput.value = formatCurrency(brlInput.value)
})


usdInput.value = "1000,00"
convert("usd-to-brl")


//funções
function formatCurrency(value){
    //ajustar o valor
    let fixedValue = fixValue(value)
    //utilizar funcao de formatar
    let options = {
        useGrouping: false,
        minimumFractionDigits: 2
    }
    let formatter = new Intl.NumberFormat("pt-BR",options)
    //retornar valor formatadao
    return formatter.format(fixedValue)
}

//trocar virgula por ponto
function fixValue(value){
    let fixedValue = value.replace(",",".")
    //Transformar string em numero
    let floatValue = parseFloat(fixedValue)
    if(isNaN (floatValue)){
        floatValue = 0
    }
    return floatValue
}



function convert (type){
    if(type == "usd-to-brl"){
    //ajustar o valor
    let fixedValue = fixValue(usdInput.value)

    //converter o valor
    let result = fixedValue * dolar
    result = result.toFixed(2)

    //mostra no campo de real
    brlInput.value = formatCurrency(result)
    
    
    }


    if(type == "brl-to-usd"){
    //ajustar o valor
    let fixedValue = fixValue(brlInput.value)
    //converter o valor
    let result = fixedValue / dolar
    result = result.toFixed(2)
    //mostra no campo de dolar
    usdInput.value = formatCurrency(result)

    } 
    
}



//#################################### Nada abaixo precisa ser descomentado, sao apenas codigos basicos ####################

// let usdInput = document.querySelector("#usd")
// let brlInput = document.querySelector("#brl")



// // saber que uma tecla esta sendo apertada
// usdInput.addEventListener("keyup",() =>{
//     console.log("apertou no campo usd")
// })
// brlInput.addEventListener("keyup",() =>{
//     console.log("apertou no campo brl")
// })



// function avisar()
// {
// alert("Bem vindo ao conversor")
// }

// let botao = document.querySelector("#botao")

// // Document é a pagina, - adicionando evento - (qual evento é esse? quando eu clico o que faz?)
// // document.addEventListener("click", avisar)
// //usando arrowfunction
// //evento click (clicar)  - evento mouseover (passar o mouse)
// botao.addEventListener("mouseover",() => 
//     {
//         avisar()
//     })


// tipos de variaveis
// let idade = 13 // Variavel tipo number
// let nome = "Erick" //  Variavel tipo string
// let logado = true // Variavel tipo Boolean



// // treinando loop rodando uma lista
// let lista = ["farinha","agua","sal","corante"]
// for (let item of lista)
// {
// console.log(" Ingrediente: " + item)
// }



// // descrevendo funcoes if
//  if (idade > 65)
// {
//     console.log("idoso")
// }
// else if (idade >= 18) {
//     console.log("maior de idade") 
// }

// else if (idade > 12) 
// {
//     console.log("jovem")
// }

// else if (idade <= 12) 
// {
//     console.log("crianca")
// }




// // Array de obbjetos 
// let ingredientes = ["farinha", "agua","sal","corante"]

// let personagem =
// {
//         nome: "fulano",
//         nivel: 10,
//         forca:800,
//         magia: 200,
//         vida:100,
//         mana:200
// }

// //criando uma funçao normal
// function sum (a,b)
// {
// let resultado = a + b;
// return resultado;
// }

// // criando uma funçao seta (arrowfuncion)
// let sum2 = (a,b) => {
//     let resultado = a + b;
//     return resultado
// }


// let x = sum (15,5)
// let y = sum2 (2,8)


// console.log(x)
// console.log(y)