// ===========================
// LISTA DE JOGOS
// ===========================
const jogos = [
  { nome: "COUNTER STRIKE 2",      categoria: "acao",     imagem: "../assets/cs.png",          preco: "R$ 89,90"  },
  { nome: "GTA VI",                categoria: "acao",     imagem: "../assets/gta.png",          preco: "R$ 59,90"  },
  { nome: "RED DEAD REDEMPTION II",categoria: "aventura", imagem: "../assets/red.png",          preco: "Grátis"    },
  { nome: "THE LAST OF US 1",      categoria: "aventura", imagem: "../assets/the last 1.png",   preco: "R$ 79,90"  },
  { nome: "THE LAST OF US 2",      categoria: "aventura", imagem: "../assets/the last 2.png",   preco: "R$ 129,90" },
  { nome: "RESIDENT EVIL 4",       categoria: "acao",     imagem: "../assets/resident.png",     preco: "R$ 99,90"  },
  { nome: "FORZA HORIZON 6",       categoria: "corrida",  imagem: "../assets/forza.png",        preco: "R$ 49,90"  },
  { nome: "GOD OF WAR RAGNAROK",   categoria: "aventura", imagem: "../assets/god.png",          preco: "R$ 69,90"  },
];

// ===========================
// VARIÁVEIS DE CONTROLE
// ===========================
let categoriaSelecionada = "todos";
let textoBusca = "";

// ===========================
// FUNÇÃO QUE MOSTRA OS CARDS
// ===========================
function mostrarJogos() {
  const lista    = document.getElementById("listaJogos");
  const mensagem = document.getElementById("mensagemVazia");

  // Filtra os jogos
  const filtrados = jogos.filter(function(jogo) {
    if (categoriaSelecionada !== "todos" && jogo.categoria !== categoriaSelecionada) {
      return false;
    }
    if (textoBusca !== "" && !jogo.nome.toLowerCase().includes(textoBusca.toLowerCase())) {
      return false;
    }
    return true;
  });

  // Nenhum resultado
  if (filtrados.length === 0) {
    lista.innerHTML = "";
    mensagem.style.display = "block";
    return;
  }

  mensagem.style.display = "none";

  // Cria os cards
  lista.innerHTML = filtrados.map(function(jogo) {
    return `
      <div class="card">
        <div class="card-capa">
          <img src="${jogo.imagem}" alt="${jogo.nome}" />
        </div>
        <div class="card-info">
          <h3>${jogo.nome}</h3>
          <span>${jogo.categoria}</span>
          <p>${jogo.preco}</p>
        </div>
      </div>
    `;
  }).join("");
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
// INICIA
// ===========================
mostrarJogos();