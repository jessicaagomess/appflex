/**
 * APP FLEX
 * @author Jéssica 
 */

function calcular() {
    // variavel etanol recebe o conteúdo da caixa input
    let etanol = frmflex.inputetanol.value
    console.log(etanol) // teste e apoio a lógica 
    let gasolina = frmflex.inputgasolina.value
    console.log(gasolina)

    //Processamento 
    //Se o valor do litro do entanol custar até 70% do valor da gasolina, abastecer com etanol
    if (etanol < 0.7 * gasolina) {
        console.log("abasteça com etanol")

        // a linha abaixo troca a imagem do html 
    document.getElementById("status").src="./img/etanol.png"

    } else {
        console.log("abasteça com gasolina")
        
         // a linha abaixo troca a imagem do html 
    document.getElementById("status").src="./img/gasolina.png"
    }
}

function limpar () {
      document.getElementById("status").src="./img/neutro.png"
}