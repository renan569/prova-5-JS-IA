// Lista de tarefas
let tarefas = [];

// Função para listar tarefas
function listarTarefas() {
  console.log("📋 Lista de Tarefas:");
  if (tarefas.length === 0) {
    console.log("Nenhuma tarefa cadastrada.");
  } else {
    for (let i = 0; i < tarefas.length; i++) {
      console.log(`${i}: ${tarefas[i]}`);
    }
  }
  console.log("--------------------------");
}

// Loop principal
while (true) {
  let opcao = prompt(
    "Escolha uma opção:\n1 - Adicionar tarefa\n2 - Listar tarefas\n3 - Remover tarefa\n4 - Concluir tarefa\n5 - Sair"
  );

  if (opcao === null || opcao === "5") {
    console.log("✅ Programa encerrado!");
    break;
  }

  switch (opcao) {
    case "1": // Adicionar tarefa
      let novaTarefa = prompt("Digite o nome da tarefa:");
      if (novaTarefa) {
        tarefas.push(novaTarefa);
        console.log(`➕ Tarefa "${novaTarefa}" adicionada!`);
      }
      break;

    case "2": // Listar tarefas
      listarTarefas();
      break;

    case "3": // Remover tarefa
      listarTarefas();
      let indiceRemover = parseInt(prompt("Digite o índice da tarefa que deseja remover:"));
      if (!isNaN(indiceRemover) && indiceRemover >= 0 && indiceRemover < tarefas.length) {
        let removida = tarefas.splice(indiceRemover, 1);
        console.log(`🗑️ Tarefa "${removida}" removida!`);
      } else {
        console.log("⚠️ Índice inválido!");
      }
      break;

    case "4": // Concluir tarefa
      listarTarefas();
      let indiceConcluir = parseInt(prompt("Digite o índice da tarefa que deseja concluir:"));
      if (!isNaN(indiceConcluir) && indiceConcluir >= 0 && indiceConcluir < tarefas.length) {
        tarefas[indiceConcluir] = "✅ " + tarefas[indiceConcluir];
        console.log(`✔️ Tarefa concluída: ${tarefas[indiceConcluir]}`);
      } else {
        console.log("⚠️ Índice inválido!");
      }
      break;

    default:
      console.log("⚠️ Opção inválida, tente novamente!");
  }
}
