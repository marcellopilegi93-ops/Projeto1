/* BUSCA POR DESTINO E FILTROS */
const campoBusca = document.querySelector("#busca-produtos"); // Seleciona o campo de busca do usuário
const botoesFiltro = document.querySelectorAll(".filtro-btn"); // Seleciona todos os botões de filtro por categoria
const produtos = document.querySelectorAll(".card-produto"); // Seleciona todos os cards de produtos exibidos na página

let categoriaAtiva = "todos"; // Guarda qual categoria ta ativa (começa com "todos")

function atualizarLista() {
    const termo = campoBusca.value.toLowerCase().trim(); // Pega o texto digitado, converte para minúsculas e remove espaços extras

    produtos.forEach(prod => { // Percorre todos os produtos
        const nome = prod.querySelector(".titulo-prod").textContent.toLowerCase(); // Pega o nome do produto em minúsculas
        const desc = prod.querySelector(".descricao-curta").textContent.toLowerCase(); // Pega a descrição curta do produto em minúsculas
        const cat = prod.dataset.cat.toLowerCase(); // Pega a categoria definida no atributo data-cat

        const passaCategoria = (categoriaAtiva === "todos" || cat === categoriaAtiva); // Verifica se passa no filtro de categoria
        const passaBusca = (nome.includes(termo) || desc.includes(termo)); // Verifica se o texto digitado aparece no nome ou descrição

        prod.style.display = (passaCategoria && passaBusca) ? "flex" : "none"; // Mostra ou esconde o produto dependendo dos filtros
    });
}


campoBusca.addEventListener("input", atualizarLista); // A cada tecla digitada, atualiza a lista de produtos


botoesFiltro.forEach(btn => {
    btn.addEventListener("click", () => {

        botoesFiltro.forEach(b => b.classList.remove("ativo")); // Remove o estilo ativo de todos

        btn.classList.add("ativo"); // Adiciona ao clicado

        categoriaAtiva = btn.dataset.cat.toLowerCase(); // Atualiza categoria ativa

        atualizarLista(); // Atualiza a lista com os novos filtros
    });
});

document.querySelector('[data-cat="todos"]').classList.add("ativo"); // Define "Todos" ativo no início





/* CARRINHO DE COMPRAS */
const btAbreCarrinho = document.getElementById('bt-abre-carrinho'); // botão do ícone do carrinho
const painelCarrinho = document.getElementById('painel-carrinho'); // painel do carrinho que abre
const btFechaCarrinho = document.getElementById('bt-fecha-carrinho'); // botão fechar painel
const contadorItens = document.getElementById('contador-itens'); // contador exibido no ícone
const listaItens = document.getElementById('lista-itens'); // container onde os itens aparecem
const valorTotalEl = document.getElementById('valor-total'); // elemento que mostra o total
const btEsvaziar = document.getElementById('bt-esvaziar'); // botão esvaziar carrinho
const btFinalizar = document.getElementById('bt-finalizar'); // botão finalizar compra
const gradeProdutos = document.getElementById('grade-produtos'); // grade onde estão os cards
let carrinho = []; // array com itens {id, nome, preco, qt, img}


loadCarrinho(); // carrega o carrinho armazenado (se houver)
updateCarrinhoUI(); // atualiza a interface do carrinho

/* Funções  */
function formatBRL(value){ /* formata número em real (R$ 0,00) */
  // Converte número para string em reais com 2 casas decimais
  return 'R$ ' + Number(value).toFixed(2).replace('.', ',');
}

/* salva carrinho no localStorage para persistência */
function saveCarrinho(){
  localStorage.setItem('carrinho', JSON.stringify(carrinho)); // grava string JSON
}

/* carrega carrinho do localStorage */
function loadCarrinho(){
  const raw = localStorage.getItem('carrinho'); // lê o valor
  if(raw){
    try{
      carrinho = JSON.parse(raw); // converte de volta para objeto/array
    }catch(e){
      carrinho = []; // se der erro, zera o carrinho
    }
  } else {
    carrinho = []; // inicia vazio se não houver nada salvo
  }
}

/* adiciona um item ao carrinho (ou incrementa quantidade se já existir) */
function addAoCarrinho(objProduto){
  // procura se já existe item com o mesmo id
  const idx = carrinho.findIndex(i => i.id === objProduto.id);
  if(idx > -1){
    carrinho[idx].qt += 1; // incrementa quantidade
  } else {
    carrinho.push({...objProduto, qt: 1}); // adiciona novo item com qt 1
  }
  saveCarrinho(); // salva no localStorage
  updateCarrinhoUI(); // atualiza a UI
  // animação visual rápida no ícone (classe temporária)
  flashCarrinho();
}

/* remove 1 unidade do item; se quantidade chegar a 0, remove o item */
function removerUm(id){
  const idx = carrinho.findIndex(i => i.id === id); // busca index
  if(idx > -1){
    carrinho[idx].qt -= 1; // decrementa
    if(carrinho[idx].qt <= 0){
      carrinho.splice(idx, 1); // remove do array
    }
    saveCarrinho(); // salva estado
    updateCarrinhoUI(); // atualiza UI
  }
}

/* remove item por completo */
function removerItemCompletamente(id){
  carrinho = carrinho.filter(i => i.id !== id); // filtra para fora o id
  saveCarrinho(); // salva novo estado
  updateCarrinhoUI(); // atualiza UI
}

/* calcula total */
function calculaTotal(){
  return carrinho.reduce((acc,i) => acc + Number(i.preco) * i.qt, 0); // soma preco * qt
}

/* atualiza o DOM do carrinho (lista, contador, total) */
function updateCarrinhoUI(){
  // atualiza contador de itens (soma das quantidades)
  const totalQt = carrinho.reduce((acc,i) => acc + i.qt, 0);
  contadorItens.textContent = totalQt; // insere o valor no contador

  // limpa a lista atual
  listaItens.innerHTML = '';

  // se vazio, mostra mensagem
  if(carrinho.length === 0){
    const vazio = document.createElement('div');
    vazio.className = 'carrinho-vazio';
    vazio.textContent = 'Seu carrinho está vazio.';
    listaItens.appendChild(vazio);
  } else {
    // cria elementos para cada item
    for(const item of carrinho){
      const linha = document.createElement('div'); // container do item
      linha.className = 'item-carrinho';

      // mini imagem
      const img = document.createElement('img');
      img.src = item.img || '../imagens/Placeholder.png'; // usa placeholder se não tiver
      img.alt = item.nome;

      // info
      const info = document.createElement('div');
      info.className = 'item-info';
      const nome = document.createElement('div');
      nome.className = 'nome';
      nome.textContent = item.nome;
      const qt = document.createElement('div');
      qt.className = 'qt';
      qt.textContent = 'Qtd: ' + item.qt + ' × ' + formatBRL(item.preco);

      info.appendChild(nome);
      info.appendChild(qt);

      // ações (remover, +, -)
      const acoes = document.createElement('div');
      acoes.className = 'item-actions';

      const btnMais = document.createElement('button');
      btnMais.textContent = '+';
      btnMais.title = 'Adicionar uma unidade';
      btnMais.addEventListener('click', () => {
        addAoCarrinho({ id: item.id, nome: item.nome, preco: item.preco, img: item.img });
      });

      const btnMenos = document.createElement('button');
      btnMenos.textContent = '-';
      btnMenos.title = 'Remover uma unidade';
      btnMenos.addEventListener('click', () => {
        removerUm(item.id);
      });

      const btnRemove = document.createElement('button');
      btnRemove.textContent = 'Remover';
      btnRemove.title = 'Remover item';
      btnRemove.addEventListener('click', () => {
        removerItemCompletamente(item.id);
      });

      acoes.appendChild(btnMais);
      acoes.appendChild(btnMenos);
      acoes.appendChild(btnRemove);

      linha.appendChild(img);
      linha.appendChild(info);
      linha.appendChild(acoes);

      listaItens.appendChild(linha);
    }
  }

  // atualiza total
  const total = calculaTotal();
  valorTotalEl.textContent = formatBRL(total); // exibe total formatado
}

/* esvazia o carrinho por completo */
function esvaziarCarrinho(){
  carrinho = []; // zera o array
  saveCarrinho(); // salva estado
  updateCarrinhoUI(); // atualiza UI
}

/* flash visual no ícone do carrinho para sinalizar adição */
function flashCarrinho(){
  const container = document.getElementById('carrinho-flutuante'); // container do carrinho
  container.classList.add('anim-flash'); // adiciona classe animadora
  setTimeout(()=> container.classList.remove('anim-flash'), 350); // remove após 350ms
}

/* abre/fecha painel do carrinho */
function togglePainelCarrinho(open){
  const container = document.getElementById('carrinho-flutuante'); // container externo
  if(open === undefined) open = !container.classList.contains('aberto'); // se não informou, faz toggle
  if(open){
    container.classList.add('aberto'); // marca como aberto
    painelCarrinho.classList.add('aberto'); // mostra o painel
    container.setAttribute('aria-hidden', 'false'); // acessibilidade
  } else {
    container.classList.remove('aberto'); // fecha painel
    painelCarrinho.classList.remove('aberto'); // esconde painel
    container.setAttribute('aria-hidden', 'true'); // acessibilidade
  }
}

/* trata clique no botão de adicionar ao carrinho usando delegação no container de produtos */
gradeProdutos.addEventListener('click', function(e){
  // se o alvo é um botão com classe 'btn-add-carrinho'
  const btn = e.target.closest('.btn-add-carrinho'); // busca botão mais próximo
  if(!btn) return; // se não encontrou, ignora

  // pega dados do botão (data-*)
  const id = btn.getAttribute('data-id');
  const nome = btn.getAttribute('data-nome');
  const preco = btn.getAttribute('data-preco');

  // tenta pegar imagem do card
  const card = btn.closest('.card-produto'); // card pai
  const imgEl = card ? card.querySelector('img') : null; // busca img no card
  const img = imgEl ? imgEl.getAttribute('src') : '../imagens/Placeholder.png'; // usa placeholder se não existir

  // adiciona ao carrinho usando objeto padrão
  addAoCarrinho({ id, nome, preco, img });
});

/* listeners de abertura/fechamento do carrinho */
btAbreCarrinho.addEventListener('click', () => { togglePainelCarrinho(true); }); // abre painel
btFechaCarrinho.addEventListener('click', () => { togglePainelCarrinho(false); }); // fecha painel

/* esvaziar e finalizar */
btEsvaziar.addEventListener('click', () => { esvaziarCarrinho(); }); // esvazia carrinho
btFinalizar.addEventListener('click', () => {
  // ação simplificada de finalizar: esvaziar e mostrar confirmação
  const total = calculaTotal(); // calcula total
  if(total === 0){
    alert('Seu carrinho está vazio.'); // alerta se estiver vazio
    return;
  }
  // neste exemplo apenas confirma e limpa
  alert('Compra finalizada! Total: ' + formatBRL(total)); // confirma compra
  esvaziarCarrinho(); // limpa carrinho
});