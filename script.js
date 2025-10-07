function mostrarSenha() {
  const senhaInput = document.getElementById("senhaInput");
  const toggleBtn = document.getElementById("toggleSenha");

  if (senhaInput.type === "password") {
    senhaInput.type = "text";
    toggleBtn.textContent = "🙈"; // mostra o ícone "ocultar"
  } else {
    senhaInput.type = "password";
    toggleBtn.textContent = "👁️"; // volta para "mostrar"
  }
}

function fazerLogin() {
  const nome = document.getElementById("nomeInput").value.trim();
  const senha = document.getElementById("senhaInput").value.trim();
  const msgDiv = document.getElementById("mensagem");

  if (nome === "" || senha === "") {
    msgDiv.innerHTML = "Por favor, preencha todos os campos!";
    msgDiv.style.color = "red";
  } else {
    msgDiv.style.color = "#333";
    msgDiv.innerHTML = `Olá, <span style="color:#4CAF50">${nome}</span>! Você entrou com sucesso `;
  }
}
