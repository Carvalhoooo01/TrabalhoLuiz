// ===========================
// LISTA DE JOGOS
// ===========================
const jogos = [
  { nome: "COUNTER STRIKE 2",      categoria: "acao",     imagem: "../assets/cs.png",        preco: 89.90  },
  { nome: "GTA VI",                categoria: "acao",     imagem: "../assets/gta.png",        preco: 59.90  },
  { nome: "RED DEAD REDEMPTION II",categoria: "aventura", imagem: "../assets/red.png",        preco: 0      },
  { nome: "THE LAST OF US 1",      categoria: "aventura", imagem: "../assets/the last 1.png", preco: 79.90  },
  { nome: "THE LAST OF US 2",      categoria: "aventura", imagem: "../assets/the last 2.png", preco: 129.90 },
  { nome: "RESIDENT EVIL 4",       categoria: "acao",     imagem: "../assets/resident.png",   preco: 99.90  },
  { nome: "FORZA HORIZON 6",       categoria: "corrida",  imagem: "../assets/forza.png",      preco: 49.90  },
  { nome: "GOD OF WAR RAGNAROK",   categoria: "aventura", imagem: "../assets/god.png",        preco: 69.90  },
];

// ===========================
// CARRINHO (Recupera o salvo ou começa vazio)
// ===========================
let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

// ===========================
// VARIÁVEIS DE CONTROLE
// ===========================
let categoriaSelecionada = "todos";
let textoBusca = "";
let ordenacao  = "padrao";

// ===========================
// FUNÇÃO QUE MOSTRA OS CARDS
// ===========================
function mostrarJogos() {
  const lista    = document.getElementById("listaJogos");
  const mensagem = document.getElementById("mensagemVazia");

  // 1. Filtra
  let filtrados = jogos.filter(function(jogo) {
    if (categoriaSelecionada !== "todos" && jogo.categoria !== categoriaSelecionada) {
      return false;
    }
    if (textoBusca !== "" && !jogo.nome.toLowerCase().includes(textoBusca.toLowerCase())) {
      return false;
    }
    return true;
  });

  // 2. Ordena
  if (ordenacao === "az") {
    filtrados.sort(function(a, b) {
      return a.nome.localeCompare(b.nome);
    });
  }

  if (ordenacao === "menor") {
    filtrados.sort(function(a, b) {
      return a.preco - b.preco;
    });
  }

  if (ordenacao === "maior") {
    filtrados.sort(function(a, b) {
      return b.preco - a.preco;
    });
  }

  // 3. Mostra resultado
  if (filtrados.length === 0) {
    lista.innerHTML = "";
    mensagem.style.display = "block";
    return;
  }

  mensagem.style.display = "none";

  // 4. Cria os cards
  lista.innerHTML = filtrados.map(function(jogo) {

    // Formata o preço
    let precoTexto = "";
    if (jogo.preco === 0) {
      precoTexto = "Grátis";
    } else {
      precoTexto = "R$ " + jogo.preco.toFixed(2);
    }

    return `
      <div class="card">
        <div class="card-capa">
          <img src="${jogo.imagem}" alt="${jogo.nome}" />
        </div>
        <div class="card-info">
          <h3>${jogo.nome}</h3>
          <span>${jogo.categoria}</span>
          <p>${precoTexto}</p>
          <button class="btn-adicionar" data-nome="${jogo.nome}">+ Carrinho</button>
        </div>
      </div>
    `;
  }).join("");

  // 5. Adiciona o evento nos botões de carrinho
  const botoesAdicionar = document.querySelectorAll(".btn-adicionar");

  botoesAdicionar.forEach(function(botao) {
    botao.addEventListener("click", function() {
      const nomeJogo = botao.dataset.nome;
      adicionarAoCarrinho(nomeJogo);
    });
  });
}

// ===========================
// FUNÇÃO ADICIONAR AO CARRINHO
// ===========================
function adicionarAoCarrinho(nomeJogo) {

  // Busca o jogo no array
  const jogo = jogos.find(function(j) {
    return j.nome === nomeJogo;
  });

  // Verifica se o jogo já está no carrinho
  const jaExiste = carrinho.find(function(j) {
    return j.nome === nomeJogo;
  });

  if (jaExiste) {
    alert(nomeJogo + " já está no carrinho!");
    return;
  }

  // Adiciona ao array do carrinho
  carrinho.push(jogo);

  // Salva no localStorage para a página do carrinho acessar
  localStorage.setItem("carrinho", JSON.stringify(carrinho));

  // Atualiza o contador no header
  atualizarContador();

  alert(nomeJogo + " adicionado ao carrinho!");
}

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
// BOTÕES DE CATEGORIA
// ===========================
const botoes = document.querySelectorAll(".btn-categoria");

botoes.forEach(function(botao) {
  botao.addEventListener("click", function() {
    botoes.forEach(function(b) {
      b.classList.remove("ativo");
    });
    botao.classList.add("ativo");
    categoriaSelecionada = botao.dataset.categoria;
    mostrarJogos();
  });
});

// ===========================
// CAMPO DE BUSCA
// ===========================
const campoBusca = document.getElementById("campoBusca");

campoBusca.addEventListener("input", function() {
  textoBusca = campoBusca.value;
  mostrarJogos();
});

// ===========================
// SELECT DE ORDENAÇÃO
// ===========================
const selectOrdem = document.getElementById("selectOrdem");

selectOrdem.addEventListener("change", function() {
  ordenacao = selectOrdem.value;
  mostrarJogos();
});

// ===========================
// INICIA
// ===========================
atualizarContador();
mostrarJogos();