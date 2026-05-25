// ===========================
// FORMULÁRIO DE CONTATO
// ===========================

const btnEnviar = document.getElementById("btnEnviar");

btnEnviar.addEventListener("click", function() {
  const nome     = document.getElementById("nome").value;
  const email    = document.getElementById("email").value;
  const mensagem = document.getElementById("mensagem").value;

  // Verificação dos campos vazios
  if (nome === "" || email === "" || mensagem === "") {
    alert("Por favor, preencha todos os campos!");
    return;
  }

  // Verificação básica de e-mail
  if (email.includes("@") === false) {
    alert("Digite um e-mail válido!");
    return;
  }

  // Esconde o formulário e mostra mensagem de sucesso
  document.getElementById("formContato").style.display = "none";
  document.getElementById("sucesso").style.display     = "block";
});

// ===========================
// CONTADOR GLOBAL DO CABEÇALHO
// ===========================
function atualizarContadorContato() {
  const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
  const contador = document.getElementById("contadorCarrinho");
  if (contador) {
    contador.textContent = carrinho.length;
    if (carrinho.length > 0) {
      contador.style.display = "inline-block";
    } else {
      contador.style.display = "none";
    }
  }
}

// Inicializa o contador ao carregar a página
atualizarContadorContato();