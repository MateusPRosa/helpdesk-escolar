CASOS DE USO - HelpDesk Escolar

Ator principal: Usuário (professor ou direção da escola)

---

Caso de uso 1 – Cadastrar chamado
-Objetivo: registrar um problema encontrado na escola.
-Pré-condição: o usuário está na página "Abrir Chamado" (index.html).

-Fluxo principal:
  1. O usuário informa o setor ou local do problema.
  2. O usuário seleciona a prioridade (Baixa, Média ou Alta).
  3. O usuário escreve a descrição do problema.
  4. O usuário clica em "Registrar chamado".
  5. O sistema valida os campos, gera um número único e salva o chamado com status "Aberto".
  6. O sistema exibe a mensagem "Chamado #N registrado com sucesso!" e limpa o formulário.
- Fluxo alternativo: se algum campo estiver vazio ou só com espaços, o sistema mostra "Preencha todos os campos." e não salva.
- Pós-condição: o chamado fica salvo no LocalStorage.

Caso de uso 2 – Listar e filtrar chamados por status
- Objetivo: consultar os chamados registrados.
- Pré-condição: o usuário está na página "Ver Chamados" (chamados.html).
- Fluxo principal:
  1. O sistema lista todos os chamados, do mais recente para o mais antigo.
  2. O usuário escolhe um status no filtro (Todos, Aberto, Em andamento ou Resolvido).
  3. O sistema mostra apenas os chamados daquele status.
- Fluxo alternativo: se não houver chamados para o filtro, o sistema mostra "Nenhum chamado encontrado para esse filtro."
- Pós-condição: a lista exibida corresponde ao filtro escolhido.

Caso de uso 3 – Alterar status do chamado
- Objetivo: atualizar o andamento de um chamado.
- Pré-condição: existe pelo menos um chamado cadastrado.
- Fluxo principal:
  1. O usuário localiza o chamado na lista.
  2. O usuário escolhe um novo status no seletor do cartão.
  3. O sistema salva o novo status e atualiza a lista.
- Fluxo alternativo: se o chamado não for encontrado, o sistema mostra um alerta de erro.
- Pós-condição: o novo status continua após recarregar a página.


---

MELHORIAS ESCOLHIDAS:
Excluir Chamado
Editar Chamado


CASOS DE USO DE CADA MELHORIA:
Excluir chamado (melhoria 1)
- Objetivo: remover um chamado que não é mais necessário.
- Pré-condição: existe pelo menos um chamado cadastrado e o usuário está em "Ver Chamados".
- Fluxo principal:
  1. O usuário clica no botão "Excluir" do cartão do chamado.
  2. O sistema pede confirmação ("Deseja realmente excluir o chamado #N?").
  3. O usuário confirma.
  4. O sistema remove o chamado do LocalStorage e atualiza a lista.
- Fluxo alternativo: se o usuário cancelar a confirmação, nada é apagado e a lista continua igual.
- Fluxo de exceção: se o chamado não for encontrado, o sistema mostra um alerta de erro.
- Pós-condição: o chamado não aparece mais na lista, nem após recarregar a página.


Editar chamado (melhoria 2)
- Objetivo: corrigir a descrição e a prioridade de um chamado já criado.
- Pré-condição: existe pelo menos um chamado cadastrado e o usuário está em "Ver Chamados".
- Fluxo principal:
  1. O usuário clica no botão "Editar" do cartão do chamado.
  2. O sistema mostra o formulário preenchido com a descrição e a prioridade atuais.
  3. O usuário altera os campos desejados e clica em "Salvar alterações".
  4. O sistema valida os campos, salva as mudanças e atualiza a lista.
- Fluxo alternativo: se a descrição ficar vazia ou só com espaços, o sistema mostra "Preencha todos os campos." e não salva. Se o usuário clicar em "Cancelar", nada muda.
- Pós-condição: o chamado mostra os novos dados e continua com o mesmo número, status e data de criação.

