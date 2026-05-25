// ===========================
// FORMULÁRIO DE CONTATO
// ===========================

const btnEnviar = document.getElementById("btnEnviar");

btnEnviar.addEventListener("click", function() {
  const nome     = document.getElementById("nome").value;
  const email    = document.getElementById("email").value;
  const mensagem = document.getElementById("mensagem").value;

  //verificação dos campo nome, email e msg
  if (nome === "" || email === "" || mensagem === "") {
    alert("Por favor, preencha todos os campos!");
    return;
  }

  // verificação do email se nao falta o "@"
  if (email.includes("@") === false) {
    alert("Digite um e-mail válido!");
    return;
  }

  // Esconde o form e mostra mensagem de sucesso
  document.getElementById("formContato").style.display = "none";
  document.getElementById("sucesso").style.display     = "block";
});