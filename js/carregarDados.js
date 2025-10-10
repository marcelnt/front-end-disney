/***********************************************************************
 * Objetivo: Realizar a integração com uma API de livros 
 * para carregar os dados na tela
 * Data: 09/04/2025
 * Autor: Marcel
 * Versão: 1.0
***********************************************************************/

//Modal para criar o aguarde
const modal = document.getElementById('modal')

const setCarregarDados = function(livros){
    //Recebendo a div principal para criar os CARDS
    let div_cardProdutos = document.getElementById('cardProdutos')

    livros.data.forEach(function(item){
      
        //Criar uma div (elemento novo) no projeto HTML
        let div_caixa_produto   = document.createElement('div')
        let h2_caixa_titulo     = document.createElement('h2')
        let figure_caixa_imagem = document.createElement('figure')
        let img                 = document.createElement('img')
        let div_caixa_texto     = document.createElement('div')

    //**** Cria atributos na tag no HTML
        div_caixa_produto.setAttribute('class', 'caixa_produto')
        h2_caixa_titulo.setAttribute('class', 'caixa_titulo')
        figure_caixa_imagem.setAttribute('class', 'caixa_imagem')
        img.setAttribute('src', item.imageUrl)
        img.setAttribute('alt', item.name)
        img.setAttribute('title', item.name)
        div_caixa_texto.setAttribute('class', 'caixa_texto')


    /**** Adiciona um elemento HTML dentro de outros elementos */
        div_cardProdutos.appendChild(div_caixa_produto)
        div_caixa_produto.appendChild(h2_caixa_titulo)
        div_caixa_produto.appendChild(figure_caixa_imagem)
        figure_caixa_imagem.appendChild(img)
        div_caixa_produto.appendChild(div_caixa_texto)

    /**** Adicionando texto aos elementos */
        h2_caixa_titulo.innerText = item.name
        div_caixa_texto.innerText = item.name
    })
}

const getDadosAPI = async function(){

 

    //URL da API de livros
    let url = 'https://back-end-disney-api.onrender.com/v1/disney'


    modal.style.display = "block"
    //Executa o fetch na URL
    let response = await fetch(url)
    
    

    //Recebe somente os dados do corpo da resposta em formato JSON
    let dados = await response.json()

    return dados
}


window.addEventListener('load', async function(){
   //Chama a função para realizar o fetch na API
   let dados = await getDadosAPI()

   //Encaminha os dados da API para a função carregar no HTML
    setCarregarDados(dados)

    modal.style.display = "none"
    // cotacao()
   //Chama a função para carregar os livros com o array local
   //getCarregarLivros(livros[0])
})