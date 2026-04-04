function adicionarTarefa() {
  let input = document.getElementById("inputTarefa");
  let texto = input.value.trim();

if (texto === "") return;

  let lista = document.getElementById("lista");

  let li = document.createElement("li");
  li.textContent = texto;

  // marcar como concluída
  li.onclick = function () {
    li.classList.toggle("concluida");
    salvarTarefas();
  };

  // botão de excluir
  let botao = document.createElement("button");
  botao.textContent = "X";
  botao.onclick = function (e) {
  e.stopPropagation();
  li.remove();
  salvarTarefas();
};

  li.appendChild(botao);
  lista.appendChild(li);

  input.value = "";
  salvarTarefas();
}

function salvarTarefas() {
  let lista = document.getElementById("lista");
  let tarefas = [];

  lista.querySelectorAll("li").forEach(li => {
    tarefas.push({
      texto: li.childNodes[0].textContent,
      concluida: li.classList.contains("concluida")
    });
  });

  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}
function carregarTarefas() {
  let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
  let lista = document.getElementById("lista");

  tarefas.forEach(tarefa => {
    let li = document.createElement("li");
    li.textContent = tarefa.texto;

    if (tarefa.concluida) {
      li.classList.add("concluida");
    }

    li.onclick = function () {
      li.classList.toggle("concluida");
      salvarTarefas();
    };

    let botao = document.createElement("button");
    botao.textContent = "X";
    botao.onclick = function (e) {
  e.stopPropagation();
  li.remove();
  salvarTarefas();
};
    li.appendChild(botao);
    lista.appendChild(li);
  });
}

carregarTarefas();

function limparTudo() {
  let lista = document.getElementById("lista");
  lista.innerHTML = "";
  localStorage.removeItem("tarefas");
}

document.getElementById("inputTarefa")
  .addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
      adicionarTarefa();
    }
  });
