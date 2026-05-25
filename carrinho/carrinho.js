// ===========================
// CARRINHO DE COMPRAS
// ===========================

// Recupera o carrinho salvo na página de jogos
let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

// ===========================
// FUNÇÃO QUE MOSTRA O CARRINHO
// ===========================
function mostrarCarrinho() {
  const lista          = document.getElementById("listaCarrinho");
  const carrinhoVazio  = document.getElementById("carrinhoVazio");
  const rodapeCarrinho = document.getElementById("rodapeCarrinho");

  // Carrinho vazio
  if (carrinho.length === 0) {
    lista.innerHTML = "";
    carrinhoVazio.style.display  = "block";
    rodapeCarrinho.style.display = "none";
    return;
  }

  carrinhoVazio.style.display  = "none";
  rodapeCarrinho.style.display = "block";

  // Cria os itens do carrinho
  lista.innerHTML = carrinho.map(function(jogo) {

    let precoTexto = "";
    if (jogo.preco === 0) {
      precoTexto = "Grátis";
    } else {
      precoTexto = "R$ " + jogo.preco.toFixed(2);
    }

    return `
      <div class="item-carrinho">
        <div class="item-capa">
          <img src="${jogo.imagem}" alt="${jogo.nome}" />
        </div>
        <div class="item-info">
          <h3>${jogo.nome}</h3>
          <span>${jogo.categoria}</span>
        </div>
        <div class="item-preco">
          <p>${precoTexto}</p>
          <button class="btn-remover" data-nome="${jogo.nome}">Remover</button>
        </div>
      </div>
    `;
  }).join("");

  // Calcula o total
  let total = 0;
  carrinho.forEach(function(jogo) {
    total = total + jogo.preco;
  });

  document.getElementById("totalPreco").textContent = "R$ " + total.toFixed(2);

  // Evento dos botões de remover
  const botoesRemover = document.querySelectorAll(".btn-remover");

  botoesRemover.forEach(function(botao) {
    botao.addEventListener("click", function() {
      const nomeJogo = botao.dataset.nome;
      removerDoCarrinho(nomeJogo);
    });
  });
}

// ===========================
// FUNÇÃO REMOVER ITEM
// ===========================
function removerDoCarrinho(nomeJogo) {
  carrinho = carrinho.filter(function(jogo) {
    return jogo.nome !== nomeJogo;
  });

  // Salva o carrinho atualizado
  localStorage.setItem("carrinho", JSON.stringify(carrinho));

  // Atualiza o contador e a tela
  atualizarContador();
  mostrarCarrinho();
}

// ===========================
// BOTÃO LIMPAR TUDO
// ===========================
const btnLimpar = document.getElementById("btnLimpar");

btnLimpar.addEventListener("click", function() {
  carrinho = [];
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  atualizarContador();
  mostrarCarrinho();
});

// ===========================
// BOTÃO FINALIZAR COMPRA
// ===========================
const btnFinalizar = document.getElementById("btnFinalizar");

btnFinalizar.addEventListener("click", function() {
  carrinho = [];
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  atualizarContador();

  document.getElementById("listaCarrinho").style.display  = "none";
  document.getElementById("rodapeCarrinho").style.display = "none";
  document.getElementById("compraFinalizada").style.display = "block";
});

// ===========================
// ATUALIZA O CONTADOR DO HEADER
// ===========================
function atualizarContador() {
  const contador = document.getElementById("contadorCarrinho");
  if (contador) {
    contador.textContent = carrinho.length;

    if (carrinho.length > 0) {
      contador.style.display = "inline";
    } else {
      contador.style.display = "none";
    }
  }
}

// ===========================
// INICIA
// ===========================
atualizarContador();
mostrarCarrinho();