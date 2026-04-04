function adicionarTarefa() {
  let input = document.getElementById("inputTarefa");
  let texto = input.value;

  if (texto === "") return;

  let lista = document.getElementById("lista");

  let li = document.createElement("li");
  li.textContent = texto;

  // marcar como concluída
  li.onclick = function () {
    li.classList.toggle("concluida");
  };

  // botão de excluir
  let botao = document.createElement("button");
  botao.textContent = "X";
  botao.onclick = function () {
    li.remove();
  };

  li.appendChild(botao);
  lista.appendChild(li);

  input.value = "";
}

function salvarTarefas() {
  let lista = document.getElementById("lista");
  let tarefas = [];

  lista.querySelectorAll("li").forEach(li => {
    tarefas.push({
      texto: li.firstChild.textContent,
      concluida: li.classList.contains("concluida")
    });
  });

  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}
