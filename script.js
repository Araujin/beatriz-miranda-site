document.getElementById("formContato").addEventListener("submit", function (e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensagem = document.getElementById("mensagem").value.trim();
  const msgSucesso = document.getElementById("msg-sucesso");

  if (nome && email && mensagem) {
    msgSucesso.textContent = "Mensagem enviada com sucesso!";
    this.reset();
  } else {
    msgSucesso.textContent = "Por favor, preencha todos os campos.";
    msgSucesso.style.color = "red";
  }
});
