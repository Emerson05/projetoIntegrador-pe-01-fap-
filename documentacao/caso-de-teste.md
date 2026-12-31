# **Casos de Teste \- Projeto Integrador VendeAí**

Especificação Técnica e Relatório de Execução de Testes de Software

Data da Entrega: 22 de dez. de 2026  
Responsável QA: Anna Carolina, Emmily Kathylen, ivis Alexandre, Marcelo Allan

# **1\. Visão Geral e Objetivos do Teste**

O presente documento estabelece a suíte de casos de teste para a plataforma VendeAí, desenvolvida no âmbito do Projeto Integrador. O objetivo principal desta bateria de testes é validar a qualidade funcional, a usabilidade, a integridade de dados no cadastro de produtos e o cumprimento das diretrizes de acessibilidade visual, cobrindo integralmente os testes exploratórios registrados (EXP-001 a EXP-016).

Os testes abrangem desde o preenchimento de formulários e tratamento de erros de entrada até a gestão do ciclo de vida dos anúncios e o suporte visual a usuários com necessidades de acessibilidade.

## **Resumo do Status da Bateria de Testes**

| ID do Caso | Módulo | Descrição Resumida | Resultado / Classificação |
| :---- | :---- | :---- | :---- |
| CT-VENDEAI-001 | Cadastro | Mensagens de erro e campos obrigatórios | Reprovado (Bug de Usabilidade) |
| CT-VENDEAI-002 | Cadastro | Limite de caracteres no título | Reprovado (Bug Visual) |
| CT-VENDEAI-003 | Cadastro | Preço com valor negativo | Aprovado |
| CT-VENDEAI-004 | Cadastro | Preço igual a zero | Reprovado (Bug Funcional) |
| CT-VENDEAI-005 | Cadastro | Caracteres alfabéticos no preço | Aprovado |
| CT-VENDEAI-006 | Cadastro | Preço numericamente excede limites | Reprovado (Bug Funcional) |
| CT-VENDEAI-007 | Cadastro | Limite de caracteres no campo descrição | Reprovado (Bug de Usabilidade) |
| CT-VENDEAI-008 | Cadastro | Título composto apenas por caracteres especiais | Reprovado (Bug Funcional) |
| CT-VENDEAI-009 | Gestão | Ausência da opção de exclusão de anúncios | Reprovado (Bug Funcional) |
| CT-VENDEAI-010 | Cadastro | Contraste de letras informativas nos campos de preenchimento | Reprovado (Bug Visual) |
| CT-VENDEAI-011 | Cadastro | Alteração de status do anúncio após a criação | Reprovado (Bug Funcional) |
| CT-VENDEAI-012 | Cadastro | Criação e persistência de anúncios com sucesso | Aprovado |
| CT-VENDEAI-013 | Usabilidade | Redirecionamento para o WhatsApp | Aprovado |
| CT-VENDEAI-014 | Cadastro | Validação de categoria inexistente | Reprovado (Bug Funcional) |
| CT-VENDEAI-015 | Gestão | Ausência da funcionalidade de edição de anúncios | Reprovado (Bug Funcional) |
| CT-VENDEAI-016 | Cadastro | Aceitação de números no campo ID do vendedor | Reprovado (Bug Funcional) |

# **2\. Módulo: Cadastro e Validação de Anúncios**

## **CT-VENDEAI-001 (EXP-001): Validação de Campos Obrigatórios e Mensagens de Erro**

**Objetivo:** Verificar se o sistema identifica visualmente os campos obrigatórios e exibe mensagens específicas ao tentar criar anúncio com campos vazios.  
**Pré-condições:** 

* Aplicação e contêineres em execução por meio do comando ***`docker compose up --build`***.   
* Acesso à aplicação pelo endereço [`http://localhost:3012`](http://localhost:3012).

**Dados de teste:** (campos vazios).   
**Passos de Execução:** 

* Acessar a tela de cadastro de anúncios.  
* Deixar os campos obrigatórios em branco.  
* Tentar publicar o anúncio.


**Resultado Esperado:** Bloqueio do cadastro com sinalização visual nos campos e mensagens de erro específicas para cada campo.  
**Resultado Obtido:**  O sistema sinaliza nenhum tipo de obrigatoriedade mesmo os campos estando vazio, além de depois de ser feita a requisição não existe nenhuma mensagem de erro específicas para cada campo apenas: “Erro ao criar o anúncio.  
![Evidência CT-VENDEAI-001][image1]  
**Status / Classificação:** Teste Falhou  
**Severidade:** Baixa.  
**Prioridade:** Alta.  
**Sugestão de Melhoria:** Implementar uma forma de indicar quais campos são obrigatórios aliada a uma mensagem de no campo específico que acontece o erro.  
**Revisado por Ana**

## **CT-VENDEAI-002 (EXP-002): Limite de Caracteres no Título do Anúncio**

**Objetivo:** Verificar se o formulário limita/organiza visualmente a entrada de títulos extensos.  
**Pré-condições:** 

* Aplicação e contêineres em execução por meio do comando ***`docker compose up --build`***.   
* Acesso à aplicação pelo endereço [`http://localhost:3012`](http://localhost:3012).

**Dados de teste:** 

* Título: Celuuuulaaaarrrrrrr 

**Passos de Execução:**

* Acessar o cadastro de anúncios.  
* Inserir um título extremamente longo no campo correspondente.  
* Observar o comportamento da interface gráfica.

**Resultado Esperado:** O campo deve manter o texto dentro de seus limites, sem comprometer o layout ou ultrapassar os elementos do formulário.  
**Resultado Obtido:** O sistema permite inserir títulos muito longos, fazendo com que o texto ultrapasse os limites do formulário e prejudique a organização visual da interface.  
**Status / Classificação:** Bug visual – falha na apresentação de textos extensos.  
**Severidade:** Baixa.  
**Prioridade:** Alta.  
**Sugestão de Melhoria:** Recomenda-se avaliar a implementação de um limite de caracteres para o título, além de ajustes na apresentação visual de textos extensos, evitando que ultrapasse os limites do formulário.  
**Revisado por Ana**

## **CT-VENDEAI-003 (EXP-003): Validação de Preço Negativo**

**Objetivo:** Verificar se o sistema impede o cadastro de anúncios com valores negativos.  
**Pré-condições:** 

* Aplicação e contêineres em execução por meio do comando ***`docker compose up --build`***.   
* Acesso à aplicação pelo endereço [`http://localhost:3012`](http://localhost:3012).

**Dados de teste:** 

* Preço: \-15

**Passos de Execução:**

* Acessar a aplicação pelo navegador.  
* Acessar o formulário de criação de anúncio  
* Inserir valor negativo (ex: \-15,00) no campo Preço.  
* Tentar cadastrar o anúncio.


**Resultado Esperado:** O sistema deve impedir a utilização de valores negativos.  
**Resultado Obtido:** (após os testes da outra equipe) O sistema não permite inserir valores negativos no campo de preço, sinalizando com um warning “Erro ao criar anúncio” ao clicar em Publicar anúncio.  
![Evidência CT-VENDEAI-003][image2]  
**Status / Classificação:** Teste aprovado.  
**Severidade:** Alta  
**Prioridade:** Alta  
**Sugestão de Melhoria:** Apresentar uma mensagem específica informando que o preço não pode ser negativo, facilitando a compreensão e a correção do valor informado.  
**Revisado por Ana**

## **CT-VENDEAI-004 (EXP-004): Validação de Preço Igual a Zero**

**Objetivo:** Verificar se o sistema impede a criação de anúncios com preço igual a zero.  
**Pré-condições:** 

* Aplicação e contêineres em execução por meio do comando ***`docker compose up --build`***.   
* Acesso à aplicação pelo endereço [`http://localhost:3012`](http://localhost:3012).

**Dados de teste:** 

* Título: Anúncio de teste.  
* Descrição: Produto em bom estado, disponível para venda.  
* Preço: R\$ 0,00.  
* Categoria: Uma categoria disponível no sistema.  
* Demais campos obrigatórios: Preenchidos com informações válidas.

**Passos de Execução:**

* Acessar a aplicação pelo navegador.  
* Acessar o formulário de criação de anúncio  
* Inserir R\$ 0,00 no campo de preço.  
* Tentar publicar o anúncio.

**Resultado Esperado:** O sistema deve impedir a criação de anúncios com valores iguais a zero.  
**Resultado Obtido:** O sistema permite a criação de anúncios com valores iguais a zero.  
**Status / Classificação:** Bug funcional \- falha na validação do campo preço.  
**Severidade:** Baixa.  
**Prioridade:** Média.  
**Sugestão de Melhoria:** Avaliar a inclusão de uma opção de “Preço a combinar”, permitindo que vendedores negociem diretamente o valor do produto ou serviço com os interessados.  
**Revisado por Emmily**

## **CT-VENDEAI-005 (EXP-005): Restrição de Caracteres Alfabéticos no Preço**

**Objetivo:** Verificar se o sistema impede a criação de anúncios com letras no campo de preço.  
**Pré-condições:** 

* Aplicação e contêineres em execução por meio do comando ***`docker compose up --build`***.   
* Acesso à aplicação pelo endereço [`http://localhost:3012`](http://localhost:3012).

**Dados de teste:**

* Título: Anúncio de teste.  
* Descrição: Produto em bom estado, disponível para venda.  
* Preço:abcd  
* Categoria: Uma categoria disponível no sistema.  
* Demais campos obrigatórios: Preenchidos com informações válidas.

**Passos de Execução:**

* Acessar o cadastro de anúncios.  
* Preencher os demais campos obrigatórios.  
* Tentar inserir letras no campo de preço.  
* Verificar se o sistema permite a inserção dos caracteres.

**Resultado Esperado:** O sistema deve impedir a criação de anúncios com letras no campo de preço.  
**Resultado Obtido:**   
O sistema não permite a inserção de letras no campo de preço, se mantendo em 0,00.  
![Evidência CT-VENDEAI-005][image3]  
**Status / Classificação:** Teste aprovado.  
**Severidade:** Não aplicável.   
**Prioridade:** Não aplicável.  
**Sugestão de Melhoria:** Não foram identificadas melhorias necessárias para o comportamento validado neste cenário.   
**Revisado por Emmily**

## **CT-VENDEAI-006 (EXP-006): Validação de Valores Numéricos Excessivamente Altos no Preço**

**Objetivo:** Verificar se o campo preço impede a publicação de valores excessivamente altos, exibindo mensagem de erro e sem alterar silenciosamente o valor informado.  
**Pré-condições:** 

* Aplicação e contêineres em execução por meio do comando ***`docker compose up --build`***.   
* Acesso à aplicação pelo endereço [`http://localhost:3012`](http://localhost:3012).

**Dados de teste:**

**Passos de Execução:**

1. Acessar o cadastro de anúncios.  
   2. Preencher os campos.  
   3. Informar um valor extremamente alto no campo preço.  
   4. Tentar publicar o anúncio.  
   5. Verificar se o anúncio foi publicado e conferir o valor apresentado.

**Resultado Esperado:** O sistema deve impedir a publicação de valores acima do limite permitido, apresentando uma mensagem de erro informando que o valor excede o limite permitido, sem publicar o anúncio.  
**Resultado Obtido:** (após os testes da outra equipe) Ao inserir o valor R\$ 22222222222222222222,00, na máquina 1 o sistema permitiu a publicação, mas alterou o valor para R\$ 0,02 sem exibir mensagem de erro. Na máquina 2, o mesmo valor foi bloqueado e o anúncio não foi publicado.  
**Status / Classificação:** Bug funcional  
**Severidade:** Alta.  
**Prioridade:** Alta.  
**Sugestão de Melhoria:** Implementar uma validação de valor máximo permitido, impedindo a publicação de preços acima do limite estabelecido, informando claramente o usuário sobre a restrição.  
**Revisado por Emmily**

## **CT-VENDEAI-007 (EXP-007): Limite de Caracteres no Campo Descrição**

**Objetivo:** Verificar se o sistema valida a descrição com 606 caracteres  
**Pré-condições:** 

* Aplicação e contêineres em execução por meio do comando ***`docker compose up --build`***.   
* Acesso à aplicação pelo endereço [`http://localhost:3012`](http://localhost:3012).

**Dados de teste:**

**Passos de execução:**

**Resultado Esperado:** O sistema deve impedir a publicação do anúncio, pois ultrapassa o limite de caracteres do campo descrito.  
**Resultado Obtido:** O campo aceitou os 606 caracteres. Ao tentar publicar, apareceu o alerta “Erro ao criar anúncio” e o anúncio não foi publicado.  
![Evidência CT-VENDEAI-007][image4]  
**Status / Classificação:** Aprovado com ressalvas.  
**Severidade:** Média.  
**Prioridade:** Alta.  
**Sugestão de Melhoria:** Limitar a entrada ao máximo de caracteres permitido e informar claramente ao usuário quando esse limite for atingido. Outra sugestão é exibir junto ao campo uma mensagem específica, como: “A descrição excede o limite de \[N\] caracteres.” Um contador de caracteres também ajudaria a pessoa usuária a acompanhar o limite.   
**Revisado por Marcelo**

## **CT-VENDEAI-008 (EXP-008): Aceitação de Título Composto Apenas por Caracteres Especiais**

**Objetivo:** Verificar se o sistema valida o título do anúncio composto apenas por caracteres especiais.  
**Pré-condições:** 

* Aplicação e contêineres em execução por meio do comando ***`docker compose up --build`***.   
* Acesso à aplicação pelo endereço [`http://localhost:3012`](http://localhost:3012).

**Dados de teste:**

* Título: @@@@\#\#\#\#  
* Preço: 5000  
* Vendedor: 124  
* Categoria: Eletrônicos  
* Descrição: Lorem ipsum dolor sit amet, consectetur Excepteur sint occaecat cupidatat non proident.

**Passos de Execução:** 

* Acessar o cadastro de anúncios.  
* Preencher os campos com os **Dados de Teste**.  
* Clicar em **publicar o anúncio**.


**Resultado Esperado:** O sistema deve verificar o campo título e impedir a publicação de anúncios cujo título seja composto apenas por caracteres especiais, exibindo mensagem de erro.

**Resultado Obtido:** O sistema exibiu “Anúncio criado com sucesso\!” e publicou o anúncio.

![Evidência CT-VENDEAI-008][image5]  
**Status / Classificação:** Reprovado.   
**Severidade:** Média.  
**Prioridade:** Alta.  
**Sugestão de Melhoria:** Validar que o título contenha ao menos uma letra e apresentar uma mensagem clara se não atender ao requisito.   
**Revisado por Marcelo**

## **CT-VENDEAI-011 (EXP-011): Alteração de Status do Anúncio**

**Objetivo:** Verificar se é possível alterar o status de um anúncio após sua criação.  
**Pré-condições:** 

* Aplicação e contêineres em execução por meio do comando ***`docker compose up --build`***.   
* Acesso à aplicação pelo endereço [`http://localhost:3012`](http://localhost:3012).

**Passos de Execução:**

* Acessar o cadastro de anúncios.Preencher os campos e criar o anúncio.  
* Acessar a listagem de anúncios.  
* Localizar o anúncio criado e verificar se existe a opção de alterar seu status.  
* Tentar realizar a alteração.


**Resultado Esperado:** O sistema deve disponibilizar uma opção para que o vendedor altere o status do anúncio, permitindo indicar quando o produto foi vendido ou quando o anúncio deve ficar inativo.  
**Resultado Obtido:** Não foi identificado nenhuma opção na interface para alterar o status do anúncio após sua criação.  
**Status / Classificação:** Bug funcional – ausência da funcionalidade de alteração de status do anúncio.  
**Severidade:** Alta.  
**Prioridade:** Alta.  
**Sugestão de Melhoria:** Recomenda-se implementar uma opção de gerenciamento de status nos anúncios publicados (como "Disponível", "Vendido" ou "Inativo"), permitindo que o vendedor atualize a disponibilidade do produto.  
**Revisado por Ana**

## **CT-VENDEAI-012 (EXP-012): Criação e Persistência de Anúncios com Sucesso**

**Objetivo:** Verificar se o sistema permite criar anúncios com sucesso, salvá-los na área de anúncios criados e mantê-los disponíveis após atualizar a página.  
**Pré-condições:** 

* Aplicação e contêineres em execução por meio do comando ***`docker compose up --build`***.   
* Acesso à aplicação pelo endereço [`http://localhost:3012`](http://localhost:3012).

**Passos de Execução:**

* Acessar o cadastro de anúncios.  
* Preencher corretamente todos os obrigatórios.  
* Realizar a publicação do anúncio.  
* Acessar a área de anúncios criados.  
* Verificar se o anúncio publicado aparece na listagem.  
* Atualizar a página.  
* Verificar se o anúncio continua salvo e disponível na área de anúncios criados.


**Resultado Esperado:** O sistema deve permitir a criação e publicação de anúncios, exibi-los na área de anúncios criados e manter as informações salvas mesmo após a atualização da página.  
**Resultado Obtido:** O anúncio foi criado e publicado com sucesso, apareceu na área de anúncios criados e permaneceu salvo após a atualização da página.  
**Status / Classificação:** Teste aprovado.  
**Severidade:** Não aplicável   
**Prioridade:** Não aplicável   
**Sugestão de Melhoria:** Recomenda-se implementar opções de edição e exclusão nos anúncios criados, permitindo que o usuário gerencie os próprios anúncios publicados.  
**Revisado por Emmily**

## **CT-VENDEAI-014 (EXP-014): Validação da Categoria na Criação de Anúncios**

**Objetivo:** Verificar se o sistema valida a existência da categoria informada durante a criação de um anúncio, impedindo o cadastro de categorias inexistentes.  
**Pré-condições:** 

* Aplicação e contêineres em execução por meio do comando ***`docker compose up --build`***.   
* Acesso à aplicação pelo endereço [`http://localhost:3012`](http://localhost:3012).

**Dados de teste:**

* **Título:** Iphone  
* **Preço:** 5000  
* **Vendedor:** fulano  
* **Categoria:** \$\$  
* **Descrição:** Lorem ipsum dolor sit amet, consectetur Excepteur sint occaecat cupidatat non proident.

**Passos de Execução:** 

* Acessar o cadastro de anúncios.  
* Preencher os campos com os **Dados de Teste**.  
* Clicar em **publicar o anúncio**.  
* Verificar se o sistema aceita a categoria informada.  
* Verificar se o anúncio é criado mesmo com uma categoria inexistente.


**Resultado Esperado:** O sistema deve validar a categoria informada, permitindo apenas categorias existentes e previamente cadastradas, impedindo a publicação de anúncios vinculados a categorias inexistentes.  
**Resultado Obtido:** O sistema não tem nenhum mecanismo de validação de categoria aceitando qualquer tipo até as existentes criando o anúncio.  
![Evidência CT-VENDEAI-014][image6]  
**Status / Classificação:** Teste Falhou  
**Severidade:** Baixa.  
**Prioridade:** Média.  
**Sugestão de Melhoria:** Implementar uma validação que permita selecionar somente categorias previamente cadastradas, preferencialmente por meio de uma lista de opções. Caso o valor informado não corresponda a uma categoria existente, o sistema deve impedir a publicação e apresentar uma mensagem específica.   
**Revisado por Marcelo**

**CT-VENDEAI-016 (EXP-016): Aceitação de Números no Campo ID do Vendedor (Nome do Vendedor)**

**Objetivo:** Verificar se o campo "ID do vendedor", que na prática recebe o nome do vendedor, aceita apenas letras, conforme a regra estabelecida. Verificar também se o rótulo do campo é claro para o usuário.

**Pré-condições:** 

* Aplicação e contêineres em execução por meio do comando ***`docker compose up --build`***.   
* Acesso à aplicação pelo endereço [`http://localhost:3012`](http://localhost:3012).

**Passos de Execução:**

* Acessar o cadastro de anúncios.  
* Localizar o campo "ID do vendedor" (destinado ao nome do vendedor).  
* Inserir números no campo (ex.: "23" ou "013").  
* Tentar prosseguir com o cadastro.  
* Observar se o sistema aceita os valores informados.  
* Observar se o rótulo "ID" deixa claro que o campo deve ser preenchido com o nome.

**Resultado Esperado:** O sistema deve impedir a inserção de números no campo, permitindo apenas letras. O rótulo do campo deve indicar claramente que se trata do nome do vendedor.

**Resultado Obtido:** O sistema permite a inserção de números no campo. O rótulo não especifica qual tipo de caracteres ele aceita.

**Status / Classificação**: Falhou.

**Severidade:** Baixa.

**Prioridade:** Média.

**Sugestão de Melhoria:**

**Revisado por Ivis**

# **3\. Módulo: Gestão e Manutenção de Anúncios**

**CT-VENDEAI-015 (EXP-015): Ausência da Funcionalidade de Edição de Anúncios**

**Objetivo:** Verificar se o sistema disponibiliza a opção de editar os dados de um anúncio já cadastrado e permite atualizar suas informações.

**Pré-condições:** 

* Aplicação e contêineres em execução por meio do comando ***`docker compose up --build`***.   
* Acesso à aplicação pelo endereço [`http://localhost:3012`](http://localhost:3012).

**Passos de Execução:**

* Acessar a listagem ou a página de detalhes dos anúncios cadastrados.  
* Verificar os botões, menus e ações disponíveis para um anúncio existente.  
* Procurar pela opção de edição (ex.: botão "Editar", ícone de lápis ou menu de ações).  
* Tentar acessar uma eventual rota direta de edição, caso aplicável.

**Resultado Esperado**: O sistema deve exibir de forma clara uma opção para editar o anúncio, permitindo alterar informações como título, descrição ou valor e salvar as atualizações.

**Resultado Obtido:** Nenhum tipo de botão “Editar” aparece na página de anúncios cadastrados, dessa forma, impossibilita a edição de qualquer anúncio cadastrado na plataforma atualmente.

**Status / Classificação:** Bug funcional – funcionalidade ausente (impossibilidade de editar anúncios cadastrados).

**Severidade:** *Alta*

**Prioridade:** *Alta*

**Sugestão de Melhoria:**Implementar uma funcionalidade de edição dos anúncios publicados, permitindo que o vendedor atualize informações como título, descrição, preço e categoria, com confirmação de salvamento das alterações. 

**Revisado por Ivis**

**CT-VENDEAI-009 (EXP-009): Ausência da Opção de Exclusão de Anúncios**

**Objetivo:** Verificar se o usuário consegue excluir anúncios criados.

**Pré-condições:** 

* Aplicação e contêineres em execução por meio do comando ***`docker compose up --build`***.   
* Acesso à aplicação pelo endereço [`http://localhost:3012`](http://localhost:3012).

**Passos de Execução:**

* Criar e publicar um anúncio de teste.  
* Acessar a aba de anúncios criados.  
* Procurar por botão ou opção de exclusão no anúncio criado.  
* Verificar se existe confirmação de exclusão.  
* Verificar se o anúncio é removido da lista.

**Resultado Esperado:** O sistema deve disponibilizar uma opção de exclusão do anúncio criado, permitindo que o usuário remova o anúncio e ele deixe de ser exibido na lista.

**Resultado Obtido:**  Nenhum botão de exclusão dos anúncios criados foram constatados na interface da página.

**Status / Classificação:** Bug funcional – funcionalidade ausente.

**Severidade:** *Alta*

**Prioridade**: *Alta*

**Sugestão de Melhoria:** Implementar a Funcionalidade de delete na api no back-end, além da criação de um botão para esta funcionalidade no front end.

**Revisado por Ivis**

# **4\. Módulo: Usabilidade e Acessibilidade**

**CT-VENDEAI-010 (EXP-010): Texto Informativo (Placeholder) em Tonalidade Clara**

**Objetivo**: Verificar se os textos informativos (placeholders) dos campos de preenchimento possuem contraste adequado e são legíveis para todos os usuários.

**Pré-condições:** 

* Aplicação e contêineres em execução por meio do comando ***`docker compose up --build`***.   
* Acesso à aplicação pelo endereço [`http://localhost:3012`](http://localhost:3012).

**Passos de Execução**:

* Acessar o cadastro de anúncios.  
* Observar os textos informativos exibidos nos campos de preenchimento.  
* Verificar o contraste entre o texto e o fundo do campo.

**Resultado Esperado**: As letras informativas devem ser exibidas com contraste adequado em relação ao fundo, permitindo uma leitura fácil das informações.

**Resultado Obtido**: As letras foram exibidas de maneira que impossibilita a leitura da mesma.

**Status / Classificação**: Bug visual.

**Severidade**: *Alta*

**Prioridade**: *Alta*

**Sugestão de Melhoria**: Mudar o contraste e cor para que seja possível enxergar as letras.

**Revisado por Ivis**

## **CT-VENDEAI-013 (ivis) (EXP-013): Informações de Contato e Redirecionamento para o WhatsApp**

**Objetivo:** Verificar se as informações de contato do vendedor são apresentadas no anúncio e se o sistema realiza corretamente o redirecionamento para o WhatsApp.  
**Pré-condições:** 

* Aplicação e contêineres em execução por meio do comando ***`docker compose up --build`***.   
* Acesso à aplicação pelo endereço [`http://localhost:3012`](http://localhost:3012).


**Passos de Execução:** 

* Acessar a página de anúncios disponíveis.  
* Selecionar um anúncio publicado.  
* Acessar os detalhes do anúncio.  
* Verificar as informações de contato do vendedor.  
* Clicar no botão ”Conversar no WhatsApp”.  
* Verificar se o redirecionamento ocorre corretamente.  
* Observar se a mensagem automática apresenta o título do anúncio selecionado.


**Resultado Esperado:** O sistema deve apresentar as informações de contato do vendedor e direcionar o usuário para o WhatsApp, com uma mensagem automática relacionada ao anúncio selecionado.  
**Resultado Obtido:** Ao clicar no botão para conversar no WhatsApp, o usuário é redirecionado para uma página do WhatsApp para iniciar uma conversa com um número fixo: “\+55 87 99999-9999”.  
**Status / Classificação:**  
**Severidade:** Baixa  
**Prioridade:** Média  
**Sugestão de Melhoria:** Adicionar o campo de WhatsApp na interface de criação do anúncio para o vendedor poder colocar seu telefone para contato, dessa forma a negociação é possível venda poderá ser feita de forma fluida.  
**Revisado por Marcelo**

# **5\. Recomendações e Próximos Passos**

1. **Validações de Formulário (Frontend e Backend):**  
   * Implementar a indicação visual explícita com asterisco `(*)` em todos os campos obrigatórios.  
   * Substituir mensagens genéricas de erro por mensagens específicas e orientativas por campo.  
   * Aplicar máscaras de entrada e travas de limite máximo de caracteres no campo Título.  
2. **Tratamento de Dados Financeiros e Numéricos:**  
   * Restringir o cadastro de anúncios com valor zero, disponibilizando a flag explícita "Preço a Combinar".  
   * Definir limite máximo de dígitos para o valor de venda (ex: até R\$ 9.999.999,99) no frontend e no banco de dados para evitar inconsistências de estouro numérico.  
3. **Ciclo de Vida do Anúncio:**  
   * Finalizar a implementação da rotina de edição e exclusão de anúncios no painel do usuário.  
4. **Acessibilidade e Design System:**  
   * Reformular a paleta de cores secundária para atender ao padrão WCAG AA, aumentando a taxa de contraste dos textos explicativos e secundários.

[image1]: ./imagens/caso-de-teste/ct-001.png

[image2]: ./imagens/caso-de-teste/ct-003.png

[image3]: ./imagens/caso-de-teste/ct-005.png

[image4]: ./imagens/caso-de-teste/ct-007.png

[image5]: ./imagens/caso-de-teste/ct-008.png

[image6]: ./imagens/caso-de-teste/ct-014.png