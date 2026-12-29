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
![][image1]  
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
![][image2]  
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
![][image3]  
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
![][image4]  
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

**Resultado Obtido:** O sistema exibiu “Anúncio criado com sucesso\!” e publicou o anúncio. ![][image5]  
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
![][image6]  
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

[image1]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMcAAADLCAYAAADax4e9AAAL60lEQVR4Xu3dy28bxx3A8RzbeyEENtVK8ROu6qiKBSmyosSyZPkpWbEiy9ST5JKXXFKgSU9tgQIBCvjSXpIAQV0EbRDAQYHEaNEUaZpDnR7SIgchB+Xi5qAAvfXQP2C6M7tDLnf4s5ZcUnx9Dx/sckguJXm+XtmUdp549tnzqh0mJ6fU+akZlckMAg2Zm71u5lF8bjXLE5cuXVGHbX7+spq/eMP5ZIF6jXz/B2pubsGZY83wRKlUUoepWCyqzc1N55MEGvXc9AtmXsXnWlqHHkehUFCXLy05nyCQhp5X8bmWVuI4Nre21cpLa6ndXF5R0+cvOJ8ckIaeV/G5dpC17IYzz6MSx9EsOzs76oXn55xPDkhDz6v4XEuLONAT0sQhnUGIAz0hTRz6W6z4mEYc6Al9E8f+/jf+1jPbRw/fVG88/MbsB+OVx+x/+aD6duT+iz96s3LMVx+Y+351x33u/p6/Ld4zYw/fuu18LK+VPx7340Tn6LM43P3d91422/x7u859n9z1t3c/dY716OvKYx796afOc00cNV7rky++Up9/eLccx14Y396HP3FeA+3XWXF41f+vnPc8VYyNlUqe2Xr2Mfm8eQPw+ZmLzicXZSfpIyESfSbRWz1h7dj94qA5Q8SPVX3cXee5No742UFHYbflkGKPQefo6Dh0CMX4Y8I4dBSa3tdxJDlzvPbhV2ZbnphfB2eF6ETd++iuyrz1Wfm2ve/+y9XHst+WvTZZGTPP1ft+HB/sCd+27f+7HIfFmaMzdXQc0QAqqs8cWpI4gHp1VhwNSvJvDqBexAEIiAMQEAcgIA5AkCaOVD9b5XnB/zo1w0Fx6P92vff2PWcceJw0cUgSxaE16/c5lm7eeuzvc9g36TKZN9Urc4Nqbzd4R/v3fjD6R0n0vn6/YffRN2r1rc+qQtJv7N1754HaD5+j3Q/v3/2iMnbv7ffN9tE/P1J//pk+nn6vJHj/Qj/+83s3zWvc/3hXffDqoHrov9bDPd4A7GR6XsXn2kGkM4aVOI5mSXLmCPaDEII33V43+w/DN+nM2GTw81D6tnl3PBP+CIm/3Q8jykwGW/1G3hv2NSJj5rF7+ueuviqPmzE/lny4r+PY/9uvy/ehM7X1zNEsB8UBNII4AAFxAALiAATEAQiIAxAQB7rSX/7+X/XXf/yvIT9//R3neLW0PY6JF92xehFHf9ETXG+v3VivK5Lfvvcv5xiP0/Y4Bo5M+U6q8YlptbBdUoNnxs347Hpw/+ypYbNd8o0vVZ43NzOtZrPB/s7yNHH0gTd+86m6cj3rTPpG6OPZraTtceR8g0d0AJXf+Bvwbw8MTalScb0qjoGjZ9XSuZPqhHm8Z+IYvbKpjh35HnH0gd+9v6uyW684E71R+ph2W0vb46jX9Jo7xrdVvU9/+6S38Qme1oW5Ree1rK6Loxbi6H3xSd0s+tjPX7juvJ5GHOgK8UldSyZz3Gyv+Y9f0U4e/Dx97Acf1/7paOJAV4hP6loymUmztXH8eObg5+ljv/uHL53X09oax2H9Pge6X3xSS+xjdRzB7TPOY+KPl76t6ovf50D3s2/cxSd3Wr/45bvOa1ltPXM0C3H0h276r1zpDEIcaImzT4+byXz+uUvORK+XPp7dStLEob/Fio9pxIGWspO6k398hDjQNsePn3ImfxJ//OQ/zrEknRWHVwgvHh2/2vrjEQdaoePisPt5L1gg3V5lveh51fvhGtF6TH8SF2cvO58ckEbnxpG3Z5GIMIjo8gPa9va2Wly86XxyQBru8hfJtTQOHYD94OJh5Av6aomVKybqwrPZrPPJAY166aXVVFflbH4cKeiAVldX1cK8/FOWQBJ6HqX5lkrrqDi0XC5nziC3bt1Sy8vLQF30vFlbWzPzqFgM/s3bqI6LQ9OflD4dFvxvw4B66HmTNgqrI+MAOgFxAALiAATEAQiIAxAQByAgDkBAHICAOAABcQAC4gAExAEIiAMQEAcgIA5AQByAgDgAAXEAAuIABMQBCIgDEBAHICAOQEAcgIA4AAFxAALpItSJ4ri9lnXGgF5gVwSoJVEcQD8iDkBAHICAOAABcQAC4gAExAEIiAMQEAcgIA5AkCiOgSPDRnwc6GWJ4rAWtkvq+sY1s1+OJXdHnX5moXoM6AF1xaHNZkvqRHgmGTg1r05cWDfjY2EYA0dGnOcA3aihOEr5O2p0Ylrl/NtjQ8PqSRNGXo1PjKvlnPscoBvVHUctp+d2nDGg2zUlDqAXEQcgIA5AkDiOjY0tZwzoZju5vPj741riOIB+Qxzoe6u3a19AhDjQ97huFSAgDkDQ9DjGzp5To89MqDP+Vt8+62/tflyx6Kl8Pl81Fr0dvw84TC2JQ2831hbNVgpDK3hFs/Xs7UIQg47ChkEgaJeWxXEu3E4tBZdVHLsc/JRuVMGLbcMQ9JY40G4ti0Nb2PAjefqcGhHOHsHED84egeCNl3y+oDwviMqeXYDD1vQ4GuUV3TGgnTomDqDTEAcgIA5AQByAYHNr2xnTEsXByk7oVazsBDSAOAABcQAC4gAExAEIiAMQEAcgIA5AkCCOynV9jk6u1Lg/tDjljmXn3TGgSySIo6RWI/tPfTdYaiBYhuCY2T89dExt3QjisGt0bN2YUSsrQRz6Kuy5or5vSl1dd48PdKJEcQz5k/v6D4fN2cGu8qTjqHqcf5aIrtthlioo3QyV1NI5fR9rd6B7JIpDG5q5Y7ZPHh9Vpy+uV8UxkDmjBoZOVq3bMagj0WP+/unRaTVwYoY40FUSxwH0G+IABMQBCIgDECSOg/U50GtYnwNoEHGg77E+ByDg6iOAgDgAQQvisBeDDq6Uri8KHX9M/jH/E5BE2ucDSbQwDhtFZSJ7hTAYf3Lrq6jr/WJ4X2XJgYIqRu7Tt+190edH1/CIL1kQ3bdrfwD1OoQ4KuyFsoLJHe6HE1mLhhI/8+g1PKqfH9xvxiNnkvJCOOGaH0CjWh5HdPKX/0YPJ7demyM6saN/45ttQZ81InH442aptPLzgxjMeLiehzlbhPtAGi2IA+gNxAEIiAMQEAcgIA5AwPocQA2szwE0gDgAAXEAAuIABMQBCIgDEBAHICAOQJAsju075aUFGjF7qvHnAu2SLI7QUyMLSv8ex0DmpL9dD4LxNv3xGXN/eWkCf8yu3bGyMluOI01gwGGrKw5t5cJ4GEdw267XYdfhMGt0nAv2N3xLpcqZgzjQTRLFoVdmGp8YN7+NV4mhpMYmptXo0LA6ejS4feaZaXPf+LBvNFiLw8bhLU2psZEzJpj48YFOlCiOpHQYXOgAvaKpcQC9hDgAAXEAgsRxsD4Heg3rcwANIg70PdbnAARcfQQQEAcgaH4c4fIB0QtIuypXSc8XKldct/SSAtHbtY5VKLhjQDO1JI7obT3x45M9umaHfUx0vY7qq60Xg4gia3qYY4Zx2Mg8c0X2yvNrBQXUo+Vx1ObGUT6TxGKyk1zHYJcW0GMmjshrldfuMPdVFrwBGtXyOGr/LV47DrPvf5sVjUOvu2HPBk4c+v6q1yiqglc0x9D71a8J1Kf5cQA9gjgAAXEAAuIABMQBCFifA6iB9TmABhAHICAOQEAcgIA4AAFxAALiAASJ4rhwJa++ldkAes63Bzec+V5XHPEDAr1kbb32rz0QB/qedPYgDiBDHIAoPueJo4vx59Jc8TlPHE1gvz61vk6lnOc8Dp0pPuc14kjJfn2CbV7dvrqhbkfGjkzm1cp89f1mf2TH3980+2O3imoscixtMRc57lVPLV7aqbyWH13Vc8yxKvv2z23oelHt3AkuUBH/uFHNfs2iiCOl6q9PXu28GJnE4bYyFonDHx95Wo6j6hhXgzNQZcxT17ZLVc+JHnfxWs7s68cc829n+TM8UHS+W8SRUvzro2/PZsNJnK38rR1sgzjs3+56/PZOSY36tzeXK2PGqcoZIB7HjldS33nOc+KIPsZus/7x56e3qj5GuOJzXiMOIEMcgCg+54kDCMXnPHEAvuHR2utdEgf6Xny+1xWH9uzFnHNQoJtJZwwrcRxAvyEOQEAcgIA4AAFxAALiAAT/B/guyLDQ45KOAAAAAElFTkSuQmCC>

[image2]: <data:image/png;base64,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>

[image3]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAdgAAADhCAYAAABr26RIAAAOYUlEQVR4Xu3cz28c9d0HcP6KHnrouYceekKqVKmNOPZUcWolThyq0gPq81SV2iqPQiNOrZRQVZVaIVRFtBKUCj30oZBWgCAxCiWkITUpIAJxE9uJiROcX05iJ99nZ3Znd+a7u44J+/Gsw+slvRX7O7OzM3vgvd/vjLln5eLltHjmbLp8+UqK9MnKpbR07kI+DADh1tdvpo/+s5APT9TNmzfTuXPn0sfnzqeiW+/ZqoK9sbaWPpxbKE8AALbS8oWV9PFy7CSvtYItFBe4eHY5HwaAMJevrJaz1/X19XzTRLVasIVimfj0wlK6cnU13wQAE1MsCxcTu6Jcr65eyzdPXOsFW7jYea/Ti0vlkvHc6TMiIiITzclTi2WxFsvC0TPXylQUbOXWrVtpbW1dRERkstmiUq2bqoIFgLuFggWAAAoWAAIoWAAIoGABIICCBYAAChYAAihYAAigYAEggIIFgAAKFgACKFgACKBgASCAggWAAAoWAAIoWAAIoGD7DqWdO+5PD+w7leb3PZx2Hsi3A8DmtViwp9KTD96f7t1Rz8Ppybl8v0novteGpXlgb79c792xN83k2wHgU2i9YItS6+uUXFzJAsDWma6C7ZjZPRgrfq5mt9VYd4bZG3/wmTRfjtZnw72CLsr6wb1pZzG++/nGDLZ+3P6stiz324zvPtQbBICNTV3BlgXaKbLq367i/mhRnNW/xdhg2bfctyrbslg7Pzdmw7Ul4nK8twQ890x6oPfzzIFBefbfu9zePEZ+vgAwytQWbH2WWZ/F9sf7s9fmrLevXqR5GY+bieaz1aqse5s3fC0A1ExdwVZlObI0+wZLwmP3/VQF2zter0z7+yhYAO7QdBVsbVm3+TRv909odh4o/h084VsV69AScbHPmIIdXiIu3q/+lHGvbC0RA/AZtF6wzWXg5hPEox5yaizjZsvE1fhQkdYLNjUflBp+eKpzDvtqM9d82RgANqHFgm1RZ2a600wUgECfz4JN3Rnrhv/jCQD4DD6HBVstTfsfWgAQ53NYsAAQT8ECQAAFCwABFCwABFCwABBAwQJAgKkq2Fu3bqW1tXUREZHJZn09r5xwU1GwFzvvdXpxKX04t5DmTp8RERGZaE6eWkwf/Wchfbx8Ia1vUdm2XrBL5y6k0wtL6crV1XwTAEzM+vrNtHxhpSzaq6vX8s0T12rBFhe6eHY5HwaAMJevrJYlGz2Tba1gb6ytlUvCxQkAwFYqJnjFcnGk1gr2k5VL5fIwAGy1Yrm4mMVGaq1gi3JduXQ5HwaALVE8+BT5dHFrBXv24/Pp4qXY9wCAceZOnSn/hCeKggXgc0nBAkAABQsAARQsAARQsAAQQMECQAAFCwABFGzDjbR69Wq6mmX1er4fm9f9TG/3Ga5dW01XV2/kwwDbloJtGFEGa9eGx/gURnymIyhY4G6jYBtGl0H3P/7X0lrv9xurtdnttWq04/pqbea7mup10XhNefy1dK0ztrrafU19LJ85F6+tv095rKqMGu85fO59vS8Ko86tr9xnNV0rrre3X/W25TlU59obHPs51K+j85r+Z9o7fv+9i3MvPtf6NVTXtZnzBZhiCrZhdMHWi6FRto3ZbfHaQSEV+1Wl05id9Y/VK6HarG24OHvHq4qoe4BuMdcKq/6e9S8CA73rqhfjqP2qUuudQ/14+WvKbVXxZbP8xr698tywYKvj9T+LTZ4vwBRTsA23K9heuWWzye7vzYIdqBXiqPH+C/L3HlOkeUnVNYq4Jn9NVsx9Q+ODa2qUf7FlxOfQ3Z5f7/B13LZg8/2Gzgtg+inYhrzkenqzyf6ss790ucGyZr/oxhxzqIjGPGDVbdX+vvm9yvoybfN9a/rnXxnzZSAvtqxgB4Wafzmon1d+vXdQsJs9X4AppmAb8nLoGiyV5qU43qAwxr0mH9+4RKrjlUVXvSYvoknPYGu/j5qx5r+Pvt7xBVtfgjaDBe42CrZhRMH2ZqXVWPM+Z+1e4YjyaN5DbJbHtbW8iEbtV9venx1nhdr/vTe7HlWw9fMsfhu3X/Wevf3ye7BDM9bqvTf6jIbuwVb7Nc/XPVjgbqNgG8Ys02azz8aybG25tls61Xi9EJpLy/WCaR47268xZasKafB+zf07pX09m/nV9Qu6u+/4fTpfDGrH7FdeVrDV2Ibn2vsc6tc5+IxWu08rZ0Wcf8HIz2O4iAcz21HnCNAWBctAvjQLwB1TsAwoWICJUbAAEEDBAkAABQsAARQsAARQsAAQQMECQAAFCwABFCwABFCwABBAwQJAAAULAAEULAAEULAAEEDBAkAABQsAARQsAARQsAAQQMECQAAFCwABFCwABFCwABBAwQJAAAULAAEULAAEULAAEEDBAkAABQsAARQsAARQsAAQQMECQAAFCwABFCwABFCwABBAwQJAAAULAAEULAAEULAAEEDBAkAABQsAARQsAARQsAAQQMECQAAFCwABFCwABFCwABBAwQJAAAULAAEULAAEULAAEEDBAkAABQsAARQsAARQsAAQQMECQAAFCwABFCwABFCwABBAwQJAAAULAAEULAAEULAAEOCuLdhz51fShU8u5sMAsCU+nFtIt27dyocnprWCvXxlNc0vfpwPA0C4K1dX0+nFpXx4olor2MKphSXLxABsudNF/wT3XKsFu3rtejpxcl7JArAlitJbPLucls5dyDdNXKsFWyhKtpjJFsvFxT3ZomxFREQmmZVLl8tSLe67Ll9YyasoROsFWynuyRYPPhVPF4uIiEwyRbl+snIp3Vhby+snzNQULADcTRQsAARQsAAQQMECQAAFCwABFCwABFCwABBAwQJAAAULAAEULAAEULAAEEDBAkAABQsAARQsAARQsAAQQMECQAAFCwABFCwABFCwABBAwQJAAAULAAEULAAEULAAEKDFgj2Vnnzw/nTvjmZ2Hsj3A4Dtp/WCfWDfqcHQgb2dkt2bZgYjALAtTVfBpkNp546H05Nz3X937n64X7gzuwez3P5r5p5JD1Sz3wefSfO9o8zvK16X7QsAW2i6CrY/gy0KdrCtLMzdh3o7VSXcfH1RwOXPjVlw9ziWnQHYaq0X7Oh7sM1irM9eBzPT53tFWz9mXsa14gWALdR6wY4uv+GCHd6vmsk2RxUsANNgWxRs955qvuw7vERcFqslYgCmwLYo2MLIh5x6+3XHB08fe8gJgLa1WLCTMbPbn/UAMH22fcGWs9jan+gAwDTY3gVb3m/t3XsFgCmyvQsWAKaUggWAAAoWAAIoWAAIoGABIMBUFOzxxYvp0RffT9/+7T/SN/fMiIiITDT3PTaTvvfHo+npt7bujzpbL9gfPHUs3fPQ/5b5yu6X09d/+ZqIiMhE87VfvJq+8OMXyq758iMvpb/860xeRxPXWsFeX7uZvrHnYHmx3//DW+nlIyfS4ffm06F/L4iIiEw0b7y7kI6+fzr95u/H01cffaXsnt8dPJlX00S1VrDffeJweYG/2n88zRxfTC/OLqcXZs+LiIiE5aXZpfR2p2i/9evXyw46+MFyXk8T00rB/vWds+WF/fTPb6fXZheHPgAREZGo7J89l948Ppe+9LO/pfseez2vqIlppWCL2esXf7K//BaRX7iIiEh0Xpk9k/7n2bfLyd6x+ZW8piailYItyvU7j79h9ioiIq1l/+ETofdiWynY4oJ++NQ/08uzZ4cuWEREZCtSrKIWffTI8+/mNTURrRXsfz+tYEVEpL1UBbvr/xSsiIjIxKJgRUREAqJgRUREAqJgRUREAqJgRUREAqJgRUREAqJga3l878/TQ/+VZ2/ac2DcPk+kx0cc53Y5cnI5HStzPh0Ysf12+x04cb43vpyOfDD8OhERaT8KtpayPPe+2hj70+/3pod2PZv+VPz+3BPdnw88m3b9/p3utmz/2+XNTikePdH9+dBHnZL8aHifDff7oCjXzljx83vn09HOz2++N/x6ERFpNwq2llEF+0KnTH/Um6n2C7VXsPnrN5Mj9UKsl+Um9ytnr7VSrhexiIhMTxRsLaMKtjGDLct2b9rz3B0W7LvdGWe/UMfNQHvjo/YrZrP1Qt1oFiwiIu1FwdYy+h5sfp/1nbRn1+j7s7fN+9mMdVzB5jPb2n75jFXBiohMZxRsLc0ZbLdIfzRqplotEVf3ZPPt42IGKyLyuYmCrWVoibhcEv552vXcYHtZuP17sK+mXUMz3I0z7t7qZvdzD1ZEZHtEwdYyVLCzI54iLgq1/hTxp5nBzm7wdPBm9/MUsYjItoiCrWVUwXZnqYOl4rJUx96f3VxG/X1rPjMdt19/X38HKyIy1VGwd5LP8Gc6G+XImNmsiIhsvyjYaUlnJmo2KiJy90TBioiIBETBioiIBETBioiIBETBioiIBETBioiIBETBioiIBETBioiIBOSuLdgfPqVgRUSkvVQF+8jzd1HBfvEn+9N3Hn8jvTa7OHTBIiIiW5H9h0+UBfu7gyfzmpqIVgr2u08cLku2+PaQX7CIiEh0Xpk9k3Y++3ZZsMfmV/KamohWCvav75wtL+qnf37bLFZERLY0+2fPpTePz6Uv/exv6b7HXs8ramJaKdhCMYstSvZX+4+nmeOL6cXZ5aEPQUREZJJ5aXapXD391q9fLzvo4AfLeT1NTGsFe33tZvrGnoPlBX7/ybfSy0dOpMPvzadD/14QERGZaN54dyEd7RTrb/5+PH310VdC771WWivYyg+eOlZeaJGv7H45ff2Xr4mIiEw0X/vFq+kLP36h7JovP/JS+su/zuR1NHGtF2zh+OLF9OiL76dv//Yf6Zt7ZkRERCaa+x6bSd/749H09FvzeQWFmYqCBYC7jYIFgAAKFgACKFgACKBgASCAggWAAAoWAAIoWAAIoGABIICCBYAAChYAAihYAAiQF+z/A5ee5u5NoJP8AAAAAElFTkSuQmCC>

[image4]: <data:image/png;base64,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>

[image5]: <data:image/png;base64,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>

[image6]: <data:image/png;base64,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>