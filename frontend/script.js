
const form = document.getElementById("formAnimal");
const lista = document.getElementById("listaAnimais");
const mensagem = document.getElementById("mensagem");

const formAtendimento = document.getElementById("formAtendimento");
const animalAtendimento = document.getElementById("animalAtendimento");
const animalHistorico = document.getElementById("animalHistorico");
const listaHistorico = document.getElementById("listaHistorico");
const mensagemAtendimento = document.getElementById("mensagemAtendimento");

// Carregar animais cadastrados
async function carregarAnimais() {
  try {
    const resposta = await fetch("/animais");

    if (!resposta.ok) {
      throw new Error("Erro ao consultar animais.");
    }

    const animais = await resposta.json();
    lista.replaceChildren();

    for (const animal of animais) {
      const linha = document.createElement("tr");

      const valores = [
        animal.nome,
        animal.especie,
        animal.raca ?? "",
        animal.idade ?? "",
        animal.tutor
      ];

      for (const valor of valores) {
        const celula = document.createElement("td");
        celula.textContent = String(valor);
        linha.appendChild(celula);
      }

      lista.appendChild(linha);
    }

    // Atualizar os seletores de animais
    preencherSeletores(animais);

  } catch (erro) {
    mensagem.textContent = erro.message;
  }
}

// Preencher os campos de seleção
function preencherSeletores(animais) {
  const selecionadoAtendimento = animalAtendimento.value;
  const selecionadoHistorico = animalHistorico.value;

  for (const seletor of [animalAtendimento, animalHistorico]) {
    seletor.replaceChildren();

    const inicial = document.createElement("option");
    inicial.value = "";
    inicial.textContent = "Selecione um animal";
    seletor.appendChild(inicial);

    for (const animal of animais) {
      const opcao = document.createElement("option");
      opcao.value = String(animal.id);
      opcao.textContent = `${animal.nome} - ${animal.tutor}`;
      seletor.appendChild(opcao);
    }
  }

  animalAtendimento.value = selecionadoAtendimento;
  animalHistorico.value = selecionadoHistorico;
}

// Cadastrar animal
form.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const idadeTexto = document.getElementById("idade").value;

  const animal = {
    nome: document.getElementById("nome").value,
    especie: document.getElementById("especie").value,
    raca: document.getElementById("raca").value,
    idade: idadeTexto === "" ? null : Number(idadeTexto),
    tutor: document.getElementById("tutor").value
  };

  try {
    const resposta = await fetch("/animais", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(animal)
    });

    const resultado = await resposta.json();

    if (!resposta.ok) {
      throw new Error(resultado.erro || "Erro no cadastro.");
    }

    mensagem.textContent = resultado.mensagem;
    form.reset();

    await carregarAnimais();

  } catch (erro) {
    mensagem.textContent = erro.message;
  }
});

// Registrar atendimento veterinário
formAtendimento.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const atendimento = {
    animal_id: Number(animalAtendimento.value),
    tipo: document.getElementById("tipoAtendimento").value,
    data_atendimento: document.getElementById("dataAtendimento").value,
    descricao: document.getElementById("descricaoAtendimento").value
  };

  try {
    const resposta = await fetch("/servicos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(atendimento)
    });

    const resultado = await resposta.json();

    if (!resposta.ok) {
      throw new Error(resultado.erro || "Erro ao registrar atendimento.");
    }

    mensagemAtendimento.textContent = resultado.mensagem;

    const animalId = String(atendimento.animal_id);

    formAtendimento.reset();

    // Atualizar o histórico do animal atendido
    animalHistorico.value = animalId;
    await carregarHistorico(animalId);

  } catch (erro) {
    mensagemAtendimento.textContent = erro.message;
  }
});

// Consultar histórico veterinário
async function carregarHistorico(animalId) {
  listaHistorico.replaceChildren();

  if (!animalId) {
    return;
  }

  try {
    const resposta = await fetch(
      `/animais/${encodeURIComponent(animalId)}/servicos`
    );

    const historico = await resposta.json();

    if (!resposta.ok) {
      throw new Error(historico.erro || "Erro ao consultar histórico.");
    }

    if (historico.length === 0) {
      listaHistorico.textContent = "Nenhum atendimento registrado.";
      return;
    }

    for (const atendimento of historico) {
      const item = document.createElement("div");
      item.className = "item-historico";

      const titulo = document.createElement("h3");
      titulo.textContent = atendimento.tipo;

      const data = document.createElement("p");
      const partes = atendimento.data_atendimento.split("-");
      data.textContent = `Data: ${partes.reverse().join("/")}`;

      const descricao = document.createElement("p");
      descricao.textContent = atendimento.descricao || "Sem descrição.";

      item.append(titulo, data, descricao);
      listaHistorico.appendChild(item);
    }

  } catch (erro) {
    listaHistorico.textContent = erro.message;
  }
}

// Atualizar histórico ao selecionar animal
animalHistorico.addEventListener("change", () => {
  carregarHistorico(animalHistorico.value);
});

// Inicializar sistema
carregarAnimais();
