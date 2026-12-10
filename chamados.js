const containerLista = document.getElementById("lista-chamados");
const mensagemVazia = document.getElementById("mensagem-vazia");
const filtroStatus = document.getElementById("filtro-status");
const areaEdicao = document.getElementById("area-edicao");
const formEdicao = document.getElementById("form-edicao");
const campoEdicaoId = document.getElementById("edicao-id");
const campoEdicaoDescricao = document.getElementById("edicao-descricao");
const campoEdicaoPrioridade = document.getElementById("edicao-prioridade");
const mensagemEdicao = document.getElementById("mensagem-edicao");
const botaoCancelarEdicao = document.getElementById("cancelar-edicao");

formEdicao.addEventListener("submit", salvarEdicao);
botaoCancelarEdicao.addEventListener("click", cancelarEdicao);

// Renderiza os chamados ao abrir a página.
renderizarLista();

// Atualiza a lista quando o filtro muda.
filtroStatus.addEventListener("change", renderizarLista);

function renderizarLista() {
    const statusSelecionado = filtroStatus.value;

    const chamados = filtrarPorStatus(statusSelecionado);

    containerLista.textContent = "";

    if (chamados.length === 0) {
        mensagemVazia.hidden = false;
        return;
    }

    mensagemVazia.hidden = true;

    // Mostra os chamados mais recentes primeiro.
    const chamadosOrdenados = [...chamados].reverse();

    chamadosOrdenados.forEach(chamado => {
        containerLista.appendChild(
            criarCartaoChamado(chamado)
        );
    });
}

// Cria um elemento HTML com texto seguro.
function criarElemento(tag, classe, texto) {
    const elemento = document.createElement(tag);

    if (classe) {
        elemento.className = classe;
    }

    if (texto !== undefined) {
        elemento.textContent = texto;
    }

    return elemento;
}

// Cria o cartão de um chamado.
function criarCartaoChamado(chamado) {
    const cartao = criarElemento("article", "cartao-chamado");

    // Cabeçalho.
    const topo = criarElemento("div", "cartao-chamado-topo");

    const numero = criarElemento(
        "span",
        "numero-chamado",
        `#${chamado.id}`
    );

    const prioridade = criarElemento(
        "span",
        `badge-prioridade prioridade-${chamado.prioridade.toLowerCase()}`,
        chamado.prioridade
    );

    topo.append(numero, prioridade);

    // Informações.
    const titulo = criarElemento(
        "h2",
        "titulo-chamado",
        `Local: ${chamado.setor}`
    );

    const descricao = criarElemento(
        "p",
        "descricao-chamado",
        chamado.descricao
    );

    const data = criarElemento(
        "span",
        "data-chamado",
        `Criado em: ${formatarData(chamado.dataCriacao)}`
    );

    // Rodapé e alteração de status.
    const rodape = criarElemento("div", "rodape-chamado");

    const label = criarElemento(
        "label",
        "rotulo-status",
        "Status:"
    );

    const seletorStatus = document.createElement("select");
    seletorStatus.className = "select-status";
    seletorStatus.dataset.id = chamado.id;

    seletorStatus.setAttribute(
        "aria-label",
        `Status do chamado ${chamado.id}`
    );

    STATUS_DISPONIVEIS.forEach(status => {
        const opcao = document.createElement("option");

        opcao.value = status;
        opcao.textContent = status;

        if (status === chamado.status) {
            opcao.selected = true;
        }

        seletorStatus.appendChild(opcao);
    });

    seletorStatus.addEventListener("change", aoMudarStatus);

    label.htmlFor = `status-${chamado.id}`;
    seletorStatus.id = `status-${chamado.id}`;

    // Botão para editar a descrição e a prioridade.
    const botaoEditar = criarElemento(
        "button",
        "botao-editar",
        "Editar"
    );

    botaoEditar.type = "button";
    botaoEditar.setAttribute(
        "aria-label",
        `Editar chamado ${chamado.id}`
    );
    botaoEditar.addEventListener("click", () => aoEditarChamado(chamado));

    // Botão para excluir este chamado.
    const botaoExcluir = criarElemento(
        "button",
        "botao-excluir",
        "Excluir"
    );

    botaoExcluir.type = "button";
    botaoExcluir.setAttribute(
        "aria-label",
        `Excluir chamado ${chamado.id}`
    );
    botaoExcluir.addEventListener("click", () => aoExcluirChamado(chamado.id));

    rodape.append(label, seletorStatus, botaoEditar, botaoExcluir);

    cartao.append(
        topo,
        titulo,
        descricao,
        data,
        rodape
    );

    return cartao;
}

// Executada quando o usuário altera o status.
function aoMudarStatus(evento) {
    const id = Number(evento.target.dataset.id);
    const novoStatus = evento.target.value;

    const sucesso = atualizarStatus(id, novoStatus);

    if (!sucesso) {
        alert("Não foi possível atualizar o status desse chamado.");
        return;
    }

    renderizarLista();
}


// Abre o formulário preenchido com os dados do chamado escolhido.
function aoEditarChamado(chamado) {
    campoEdicaoId.value = chamado.id;
    campoEdicaoDescricao.value = chamado.descricao;
    campoEdicaoPrioridade.value = chamado.prioridade;

    mensagemEdicao.textContent = "";
    mensagemEdicao.className = "mensagem-status";
    areaEdicao.hidden = false;
    areaEdicao.scrollIntoView({ behavior: "smooth", block: "start" });
    campoEdicaoDescricao.focus();
}

// Salva as alterações feitas no formulário.
function salvarEdicao(evento) {
    evento.preventDefault();

    const id = Number(campoEdicaoId.value);
    const descricao = campoEdicaoDescricao.value.trim();
    const prioridade = campoEdicaoPrioridade.value;

    if (!descricao) {
        mensagemEdicao.textContent = "A descrição não pode ficar vazia.";
        mensagemEdicao.className = "mensagem-status erro";
        return;
    }

    const sucesso = atualizarChamado(id, {
        descricao: descricao,
        prioridade: prioridade
    });

    if (!sucesso) {
        mensagemEdicao.textContent = "Não foi possível atualizar o chamado.";
        mensagemEdicao.className = "mensagem-status erro";
        return;
    }

    cancelarEdicao();
    renderizarLista();
}

// Fecha o formulário sem salvar.
function cancelarEdicao() {
    formEdicao.reset();
    campoEdicaoId.value = "";
    areaEdicao.hidden = true;
    mensagemEdicao.textContent = "";
}

// Executada quando o usuário clica no botão Excluir.
function aoExcluirChamado(id) {
    const confirmou = confirm(`Deseja realmente excluir o chamado #${id}?`);

    if (!confirmou) {
        return;
    }

    const sucesso = removerChamado(id);

    if (!sucesso) {
        alert("Não foi possível excluir esse chamado.");
        return;
    }

    renderizarLista();
}

// Formata a data para DD/MM/AAAA HH:MM.
function formatarData(dataISO) {
    const data = new Date(dataISO);

    if (Number.isNaN(data.getTime())) {
        return "Data indisponível";
    }

    return data.toLocaleString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
}