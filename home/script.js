// home/script.js
console.log("G.G.H.L carregado!");

function atualizarContadorHome() {
  const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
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

// Inicializa o contador na Home
atualizarContadorHome();