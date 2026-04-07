// MENU LATERAL COM CLIQUE
const btnExpandir = document.querySelector('.btn-expandir'); // botão que abre/fecha o menu lateral
const menuLateral = document.querySelector('.menu-lateral'); // nó do menu lateral

// Adiciona o evento de clique
btnExpandir.addEventListener('click', () => {
    menuLateral.classList.toggle('ativo'); // Alterna entre expandido e recolhido
});



// SLIDER AUTOMÁTICO
const sliderElement = document.querySelector('.slider'); // Seleciona o slider (verifica se existe)

/* Se existir, inicializamos o slider automático */
if (sliderElement) { // Se o elemento '.slider' existir na página (ou seja, estamos na home)
    let count = 1; // Contador de slides
    document.querySelector('#radio1').checked = true; // Marca o primeiro radio como ativo

    setInterval(function() {
        nextImage();
    }, 3000); // Demora 3 segundos para fazer a transição de imagem

    function nextImage() {
        count++; // Incrementa o contador
        if (count > 4) { // Quando o contador passar de 4, volta para 1
            count = 1;
        }
        document.querySelector('#radio' + count).checked = true; // Marca o radio correspondente
    }
}





// BOTÃO DE CATEGORIAS
const items = document.querySelectorAll('.categorias .botao-categorias .item'); // Lista de itens do carrossel de categorias
const nextButton = document.querySelector('#nextButton'); // Botão próximo
const prevButton = document.querySelector('#prevButton'); // Botão anterior

/* Verifica se os elementos existem antes de usar */
if (items.length && nextButton && prevButton && document.querySelector('.categorias')) { // Verifica se os elementos existem e se ta na seção categorias
    let currentIndex = 0; // Índice do item ativo (0 é o primeiro)

    function showNextItem() {
        items[currentIndex].classList.remove('active'); // Remove a classe active do atual
        currentIndex = (currentIndex + 1) % items.length; // Incrementa com wrap-around
        items[currentIndex].classList.add('active'); // Adiciona active ao próximo
    }

    function showPrevItem() {
        items[currentIndex].classList.remove('active'); // Remove a classe active do atual
        currentIndex = (currentIndex === 0) ? items.length - 1 : currentIndex - 1; // Decrementa com wrap-around
        items[currentIndex].classList.add('active'); // Adiciona active ao anterior
    }

    nextButton.addEventListener('click', showNextItem); // Evento click próximo
    prevButton.addEventListener('click', showPrevItem); // Evento click anterior
}





// MODAIS (clicar para aparecer mais info do produto)
const array_btn_ver_produto = document.querySelectorAll('.btn-comprar'); // todos os botões "Ver mais" da página
const obj_div_modal_produto = document.querySelector('#div-modal-produto'); // nó do modal principal
const obj_img_modal_produto = document.querySelector('#img-modal-produto'); // img do modal
const obj_titulo_modal_produto = document.querySelector('#titulo-modal-produto'); // título do modal
const obj_preco_modal_produto = document.querySelector('#preco-modal-produto'); // preço exibido no modal
const obj_desc_modal_produto = document.querySelector('#descricao-modal-produto'); // descrição no modal
const obj_bt_fechar_produto = document.querySelector('#p-fechar-produto span'); // botão fechar do modal
const obj_video_modal_produto = document.querySelector('#video-modal-produto'); // vídeo do modal

/* Eventos */
for(const obj_botao of array_btn_ver_produto){ /* Para cada botão "Ver mais", adiciona um listener para abrir o modal com os dados do produto */
    obj_botao.addEventListener('click', function(e){
        e.preventDefault(); // evita comportamento padrão do link/botão
        const obj_produto = this.parentElement; // elemento pai (card do produto)

        const img = obj_produto.querySelector('.main-img').src; // pega a src da imagem principal
        const nome = obj_produto.querySelector('h4').textContent; // pega o nome do produto
        const preco = obj_produto.querySelector('.preco').textContent; // pega o preço do produto

        const videoSrc = this.getAttribute('data-video-src'); // Pega o url do vídeo

        const desc = obj_produto.querySelector('.descricao-produto')?.textContent || "Sem descrição disponível."; // pega descrição ou mensagem padrão
        funExibeModalProduto(img, nome, preco, desc, videoSrc); /* Puxa a descrição do html */

    })
}

/* Fecha modal ao clicar no X */
obj_bt_fechar_produto.addEventListener('click', funFechaModalProduto);

/* Funções */
function funExibeModalProduto(par_img, par_nome, par_preco, par_desc, par_videoSrc){
    obj_img_modal_produto.setAttribute('src', par_img); // imagem do modal
    obj_titulo_modal_produto.textContent = par_nome; // titulo do modal
    obj_preco_modal_produto.textContent = par_preco; // preco do modal
    obj_desc_modal_produto.textContent = par_desc; // descrição do modal

    // Define o src do vídeo e o torna visível
    if (par_videoSrc) {
        obj_video_modal_produto.setAttribute('src', par_videoSrc); // src do vídeo
        obj_video_modal_produto.style.display = 'block'; // Mostra que está visível
    } else {
        obj_video_modal_produto.removeAttribute('src'); // Limpa o src se não tiver vídeo
        obj_video_modal_produto.style.display = 'none'; // Esconde se não tiver vídeo
    }

    obj_div_modal_produto.style.display = 'block'; // exibe o modal
}

function funFechaModalProduto(){
    obj_div_modal_produto.style.display = 'none'; // esconde o modal
}
