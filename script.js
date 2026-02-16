document.addEventListener("DOMContentLoaded", function () {

  let pontos = parseInt(localStorage.getItem("pontos")) || 0;
  let carreiras = parseInt(localStorage.getItem("carreiras")) || 0;

  const pontosElemento = document.getElementById("pontos");
  const carreirasElemento = document.getElementById("carreiras");

  function salvar() {
    localStorage.setItem("pontos", pontos);
    localStorage.setItem("carreiras", carreiras);
  }

  function atualizarTela() {
    pontosElemento.textContent = pontos;
    carreirasElemento.textContent = carreiras;
    salvar();
  }

  function aumentarPonto() {
    pontos++;
    atualizarTela();
  }

  function diminuirPonto() {
    if (pontos > 0) {
      pontos--;
      atualizarTela();
    }
  }

  function aumentarCarreira() {
    carreiras++;
    pontos = 0; // zera pontos automaticamente
    atualizarTela();
  }

  function diminuirCarreira() {
    if (carreiras > 0) {
      carreiras--;
      pontos = 0; // também zera pontos
      atualizarTela();
    }
  }

  function resetarPontos() {
    pontos = 0;
    atualizarTela();
  }

  function resetarTudo() {
    pontos = 0;
    carreiras = 0;
    localStorage.clear(); // limpa armazenamento
    atualizarTela();
  }

  // Eventos
  document.getElementById("maisPonto").addEventListener("click", aumentarPonto);
  document.getElementById("menosPonto").addEventListener("click", diminuirPonto);
  document.getElementById("maisCarreira").addEventListener("click", aumentarCarreira);
  document.getElementById("menosCarreira").addEventListener("click", diminuirCarreira);

  document.getElementById("resetPontos").addEventListener("click", resetarPontos);
  document.getElementById("resetTudo").addEventListener("click", resetarTudo);

  // 🎹 Atalhos de teclado
  document.addEventListener("keydown", function (event) {

    if (event.target.tagName === "INPUT") return;

    if (event.key === " ") {
      event.preventDefault();
      aumentarPonto();
    }

    if (event.key === "Enter") {
      event.preventDefault();
      aumentarCarreira();
    }
  });

  atualizarTela();

});