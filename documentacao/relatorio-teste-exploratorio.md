**RELATÓRIO DE TESTE EXPLORATÓRIO \- VENDEAÍ**

O teste exploratório tem como objetivo analisar o sistema por meio da utilização de suas funcionalidades, buscando identificar falhas, comportamentos inesperados e possíveis problemas que possam afetar a experiência dos usuários.

Esse tipo de teste é realizado sem a necessidade de seguir um roteiro rígido, permitindo que o testador explore as funcionalidades, realize diferentes ações e observe as respostas do sistema. É comumente aplicado para avaliar a experiência do usuário e verificar o comportamento da aplicação em diferentes situações, contribuindo para encontrar falhas que poderiam passar despercebidas em testes mais estruturados.

A aplicação desse tipo de teste no VendeAí tem como finalidade avaliar as funcionalidades da plataforma, especialmente o cadastro e a visualização de anúncios. Com isso, busca-se verificar se os recursos funcionam adequadamente, identificar possíveis falhas de validação e problemas na interface, além de levantar oportunidades de melhoria que contribuam para aprimorar a experiência dos vendedores e compradores.

**Resultados dos Testes Exploratórios**

EXP-001 – Falta de identificação dos campos obrigatórios e mensagens de validação genéricas

**Data e hora:** 13/12/2026 – 20h35  
**Testador:** Maria Clara  
**Módulo:** Cadastro de anúncios  
**Objetivo:** Verificar se o sistema identifica visualmente os campos obrigatórios e apresenta mensagens de validação específicas durante a criação de anúncios.

**Procedimento realizado:** 

1. Acessar o cadastro de anúncios.  
2. Verificar se os campos obrigatórios estão identificados visualmente.  
3. Deixar um dos campos obrigatórios vazio.  
4. Tentar criar o anúncio.  
5. Repetir o procedimento, deixando outros campos obrigatórios vazios.

**Resultado esperado:** O sistema deve impedir a criação do anúncio e informar especificamente qual campo obrigatório precisa ser preenchido.  
**Resultado obtido:** O sistema impede a criação do anúncio, mas apresenta sempre a mesma mensagem genérica: “Erro ao criar anúncio”, independentemente de qual campo obrigatório esteja vazio.  
**Classificação:** Bug de usabilidade – mensagens de validação genéricas e ausência de indicação visual dos campos obrigatórios.  
**Severidade:** Baixa  
**Prioridade:** Alta  
**Falha:** Mensagem de erro genérica, sem indicar qual campo está vazio e o sistema não identifica visualmente os campos obrigatórios.   
**Justificativa:** A severidade é baixa porque o sistema não quebra e não deixa criar um anúncio com campos obrigatórios vazios. A prioridade é alta porque o problema acontece na tela principal de criar anúncio e o sistema não apresenta uma mensagem específica de qual campo deve ser obrigatório preencher.

**Evidência:** 

![Evidência 1 — EXP-001][image1]

**Informações adicionais:** 

**Navegador:** Google Chrome e Firefox.  
**Ambiente:** Plataforma Digital VendeAí – ambiente utilizado nos testes.  
**Observações:** O comportamento foi reproduzido ao deixar diferentes campos obrigatórios vazios durante a criação de anúncios. Em todas as tentativas, o sistema apresentou a mensagem genérica “Erro ao criar anúncio”. Além disso, não há indicação visual dos campos obrigatórios no formulário, como o uso de asteriscos (\*) ou uma indicação textual antes do envio.  
**Sugestão de melhoria:** Recomenda-se que o sistema apresente mensagens de validação específicas para cada campo não preenchido, além de identificar visualmente os campos obrigatórios, por meio de asteriscos (\*) ou indicações textuais, informando ao usuário quais campos precisam ser preenchidos.

EXP-002 – Título do anúncio ultrapassa os limites do formulário

**Data e hora:** 13/12/2026 – 21h40  
**Testador:** Maria Clara  
**Módulo:** Cadastro de anúncios  
**Objetivo:** Verificar se o formulário mantém sua organização visual ao receber títulos muito longos.

**Procedimento realizado:** 

1. Acessar o cadastro de anúncios.  
2. Inserir um título muito longo no campo correspondente.  
3. Preencher os demais campos obrigatórios.  
4. Observar a apresentação do texto dentro do formulário.

**Resultado esperado:** O campo deve manter o texto dentro de seus limites, sem comprometer o layout ou ultrapassar os elementos do formulário.  
**Resultado obtido:** O sistema permite inserir títulos muito longos, fazendo com que o texto ultrapasse os limites do formulário e prejudique a organização visual da interface.  
**Classificação:** Bug visual – falha na apresentação de textos extensos.  
**Severidade:** Baixa  
**Prioridade:** Alta   
**Falha:** O sistema permite inserir títulos muito longos, ultrapassando os limites do formulário e falta uma limitação adequada de caracteres. Isso prejudica a organização visual da interface, porém não impede a criação e nem a visualização do anúncio.  
**Justificativa:** A severidade é baixa porque o problema é apenas visual e não impede a criação nem a visualização do anúncio. A prioridade é alta  porque o título escrito de forma extensa descredibiliza a plataforma e traz uma experiência ruim para o usuário.

**Evidências:**

![Evidência 2 — EXP-002][image2]

**Informações adicionais:** 

**Navegador:** Google Chrome e Firefox.  
**Ambiente:** Plataforma Digital VendeAí – ambiente utilizado nos testes.  
**Observações:** O problema ocorre ao inserir títulos muito longos no campo correspondente, fazendo com que o texto ultrapasse os limites visuais do formulário e prejudique a organização da interface.  
**Sugestão de melhoria:** Recomenda-se avaliar a implementação de um limite de caracteres para o título, além de ajustes na apresentação visual de textos extensos, evitando que ultrapasse os limites do formulário.

EXP-003 – Validação de preço negativo

**Data e hora:** 14/12/2026 – 20h00  
**Testador:** Maria Clara  
**Módulo:** Cadastro de anúncios.  
**Objetivo:** Verificar se o sistema impede o cadastro de anúncios com valores negativos.

**Procedimento realizado:**

1. Acessar o cadastro de anúncios.  
2. Informar um valor negativo no campo de preço.  
3. Tentar cadastrar o anúncio.

**Resultado esperado:** O sistema deve impedir a utilização de valores negativos.  
**Resultado obtido:** O sistema não permite inserir valores negativos no campo de preço.  
**Classificação:** Teste aprovado.

**Evidências:**   
![Evidência 3 — EXP-003][image3]

**Informações adicionais:** 

**Navegador:** Google Chrome e Firefox.  
**Ambiente:** Plataforma Digital VendeAí – ambiente utilizado nos testes.

EXP \-004 –  Validação de anúncio com preço igual a zero 

**Data e hora:** 13/12/2026 – 09h30  
**Testador:** Carlos  
**Módulo:** Cadastro de anúncios.  
**Objetivo:** Verificar se o sistema impede a criação de anúncios com preço igual a zero.

**Procedimento realizado:**

1. Acessar o cadastro de anúncios.  
2. Inserir zero no campo de preço.  
3. Tentar cadastrar o anúncio.

**Resultado esperado:** O sistema deve impedir a criação de anúncios com valores iguais a zero.  
**Resultado obtido:** O sistema permite a criação de anúncios com valores iguais a zero.  
**Classificação:** Bug funcional \- falha na validação do campo preço.  
**Severidade:** Baixa  
**Prioridade:** Média  
**Falha:** O sistema permite inserir valores iguais a zero.  
**Justificativa:** A severidade é baixa porque a falha não compromete o funcionamento geral da aplicação, mas permite criar anúncios com valores que ferem a regra de negócio e podem confundir o comprador. A prioridade é média porque acontece na tela principal mas não trava o usuário. 

**Evidências:**  
![Evidência 4 — EXP-004][image4]

**Informações adicionais:** 

**Observação:** Foi identificada uma inconsistência no sistema, que permite a criação de anúncios com valor igual a zero, contrariando a regra estabelecida.  
**Sugestão de melhoria:** Avaliar a inclusão de uma opção de “Preço a combinar”, permitindo que vendedores negociem diretamente o valor do produto ou serviço com os interessados.

EXP \-005 – Anúncio com letras no campo de preço

**Data e hora:** 13/12/2026 – 10h00  
**Testador:** Carlos  
**Módulo:** Cadastro de anúncios.  
**Objetivo:** Verificar se o sistema impede a criação de anúncios com letras no campo de preço.

**Procedimento realizado:**

1. Acessar o cadastro de anúncios.  
2. Inserir letras no campo de preço.  
3. Tentar cadastrar o anúncio.

**Resultado esperado:** O sistema deve impedir a criação de anúncios com letras no campo de preço.  
**Resultado obtido:** O sistema não permitiu a inserção de letras no campo de preço.  
**Classificação:** Teste aprovado.

**Evidências :**   
![Evidência 5 — EXP-005][image5]

**Informações adicionais:** 

**Navegador:** Google Chrome e Firefox.  
**Ambiente:** Plataforma Digital VendeAí – ambiente utilizado nos testes.

EXP \-006 – Validação de valores excessivamente altos no campo preço

**Data e hora:**  12/12/26 \- 10:30  
**Testador:** Maria Clara e Carlos  
**Módulo:** Cadastro de anúncios  
**Objetivo:** Verificar se o campo preço impede a publicação de  valores excessivamente altos, exibindo mensagem de erro e sem alterar silenciosamente o valor informado.

**Procedimento realizado:**

1. Acessar o cadastro de anúncios.  
2. Preencher os campos.  
3. Informar um valor extremamente alto no campo preço.  
4. Tentar publicar o anúncio.  
5. Verificar se  o anúncio foi publicado e conferir o valor apresentado.

**Resultado esperado:** O sistema deve impedir a publicação de valores acima do limite permitido, apresentando uma mensagem de erro informando que o valor excede o limite permitido, sem publicar o anúncio.  
**Resultado obtido:** Ao inserir o valor R\$ 22222222222222222222,00, na máquina 1 o sistema permitiu a publicação, mas alterou o valor para R\$ 0,02  sem exibir mensagem de erro**.** Na máquina 2, o mesmo valor foi bloqueado e o anúncio não foi publicado.  
**Classificação:** Bug funcional  
**Tipo:** Bug funcional  
**Severidade:** Alta  
**Prioridade:** Alta  
**Falha:** O sistema permite inserir um valor extremamente alto no campo preço, mas altera o valor após a publicação. Ao informar 222222222222222222222222222222222222222.00, o preço apresentado no anúncio passa a ser R\$ 0.02.  
**Justificativa:** A severidade é alta porque o sistema apresenta um valor diferente daquele informado pelo usuário, comprometendo a integridade dos dados do anúncio. A prioridade é alta porque a falha afeta diretamente uma informação essencial para a negociação entre vendedores e compradores.

**Evidência:** 

**Máquina 1:**

![Evidência 6 — EXP-006 (Máquina 1)][image6]

![Evidência 7 — EXP-006 (Máquina 1)][image7]

**Máquina 2:**  
![Evidência 8 — EXP-006 (Máquina 2)][image8]

**Informações adicionais:**

**Observação:** Uma máquina permite a publicação do anúncio e altera o preço, enquanto outra máquina impede a publicação. Como o comportamento varia entre equipamentos, isso indica que a falha pode estar relacionada ao ambiente de execução.  
**Sugestão de melhoria:** Implementar uma validação de valor máximo permitido, impedindo a publicação de preços acima do limite estabelecido, informando claramente o usuário sobre a restrição.

**EXP \-007 –** Ausência de informação sobre o limite de caracteres no campo descrição

**Data e hora:** 12/12/26 \- 10:40  
**Testador:** Carlos  
**Módulo:** Cadastro de anúncios.  
**Objetivo:** Verificar se o sistema valida a descrição muito longa

**Procedimento realizado:**

1. Acessar o cadastro de anúncios.  
2. Preencher a descrição de forma longa  
3. Preencher os demais campos  
4. Tentar publicar o anúncio

**Resultado esperado:** O sistema deve impedir a publicação do anúncio, pois ultrapassa o limite de caracteres do campo descrição.  
**Resultado obtido:** O sistema impediu a publicação do anúncio, mas não especificou o limite de caracteres que o campo deveria ter.  
**Classificação:** Problema de usabilidade.  
**Severidade:** média  
**Prioridade:** Alta  
**Falha:** O sistema impede a publicação de um anúncio com descrição muito longa, mas não especificou o limite de caracteres.  
**Justificativa:** A severidade é média, pois o sistema não quebra e protege o dado, impedindo a publicação inválida. A prioridade é alta pois o usuário não conhece  o limite dos caracteres do campo descrição e precisa realizar várias tentativas, sem saber o  que precisa corrigir, o que prejudica a usabilidade. 

**Evidências:** 

![Evidência 9 — EXP-007][image9]

**Informações adicionais:**

**Navegador:** Google Chrome e Firefox  
**Ambiente:** Plataforma Digital VendeAí – ambiente utilizado nos testes.  
**Observações:** Durante a exploração, foi identificado que o sistema impede a inserção, de descrições muito longas, porém não informa ao usuário a quantidade máxima de caracteres permitidos.  
**Sugestão de melhoria:** Recomenda-se informar o limite máximo de caracteres no campo descrição, por meio de uma indicação ou uma mensagem clara quando o limite for atingido, facilitando o preenchimento pelo usuário.

**EXP \-008 –** Aceitação de título composto apenas por caracteres especiais

**Data e hora:** 13/12/26 \- 10:20  
**Testador:** Maria Clara  
**Módulo:** Cadastro de anúncios.  
**Objetivo:** Verificar se o sistema valida o título do anúncio composto apenas por caracteres especiais.

**Procedimento realizado:**

1. Acessar o cadastro de anúncios.  
2. Inserir apenas caracteres especiais no campo título.  
3. Preencher os demais campos obrigatórios.  
4. Tentar publicar o anúncio.  
5. Verificar se o anúncio foi publicado na lista de anúncios 

**Resultado esperado:** O sistema deve verificar  o campo título e impedir a publicação de anúncios cujo título seja composto apenas por caracteres especiais, exibindo mensagem de erro.  
**Resultado obtido:** O sistema aceitou a publicação do anúncio com o título @@@@\#\#\#\#, permitindo que o anúncio fosse exibido na lista, sem exibir uma mensagem de erro.  
**Classificação:** Bug de validação  
**Severidade:** Média  
**Prioridade:** Alta  
**Falha:** O sistema aceita título composto apenas por caracteres especiais e permite a publicação do anúncio.  
**Justificativa:** A severidade é média, pois o sistema não quebra, mas permite a publicação de um anúncio com dado inválido. A prioridade é alta, pois anúncios com títulos compostos apenas por caracteres especiais prejudicam a busca, a organização da lista e a credibilidade da plataforma.

**Evidência:** 

![Evidência 10 — EXP-008][image10]

**Informações adicionais:**

**Navegador:** Google Chrome e Firefox  
**Ambiente:** Plataforma Digital VendeAí – ambiente utilizado nos testes.  
**Observações:** Durante a exploração, foi identificado que o sistema permite inserir títulos compostos exclusivamente por caracteres especiais e realizar a publicação do anúncio.  
**Sugestão de melhoria:** Recomenda-se implementar uma validação no campo de título para impedir a publicação de anúncios cujo conteúdo seja composto exclusivamente por caracteres especiais, garantindo que o título apresenta informações válidas e compreensíveis. 

**EXP \-009 –** Ausência da opção de exclusão de anúncios

**Data e hora:** 12/12/26 \- 9:30  
**Testador:** Maria Clara  
**Módulo:** Gerenciamento de anúncios  
**Objetivo:** Verificar se o usuário consegue excluir anúncios criados.

**Procedimento realizado:**

1. Criar e publicar um anúncio de teste.  
2. Acessar a aba de anúncios criados.  
3. Procurar por botão ou opção de exclusão no anúncio criado.  
4. Verificar se existe confirmação ou se o anúncio pode ser removido da lista.

**Resultado esperado:** O sistema deve disponibilizar uma opção de exclusão do anúncio criado, permitindo que o usuário remova o anúncio e ele deixe de ser exibido na lista.  
**Resultado obtido:** Não foi encontrada uma opção, botão ou menu de exclusão no anúncio criado. O anúncio permaneceu exibido na lista, sem possibilidade de remoção pelo usuário.  
**Classificação:** Bug funcional \- Funcionalidade ausente  
**Severidade:** Alta  
**Prioridade:** Alta  
**Falha:** Não existe opção para excluir anúncios já criados.  
**Justificativa:** A severidade é alta, pois o usuário fica sem controle sobre os anúncios que vão sendo criados, ele não consegue apagar anúncios errados ou desatualizados. A prioridade é alta porque excluir é uma função básica do gerenciamento de anúncios e todo usuário precisa dessa função.

**Evidências:**

![Evidência 11 — EXP-009][image11]

**Informações adicionais:**

**Navegador:** Google Chrome e Firefox  
**Ambiente:** Plataforma Digital VendeAí – ambiente utilizado nos testes.  
**Observações:** Durante a exploração, foi identificado que não há uma opção visível para excluir anúncios já criados, impossibilitando que o usuário realize essa ação pela interface da plataforma.  
**Sugestão de melhoria:** Recomenda-se  implementar uma opção de exclusão dos anúncios, permitindo que o usuário gerencie os próprios anúncios publicados.

**EXP \-0010 –** Letras informativas em tonalidade clara 

**Data e hora:** 13/12/26 \- 9:20  
**Testador:** Carlos  
**Módulo:** Cadastro de anúncios  
**Objetivo:** Verificar se as letras informativas nos campos de preenchimento possuem contraste adequado e são legíveis para  todos os usuários.

**Procedimento realizado:**

1. Acessar o cadastro de anúncios  
2. Observar os textos informativos exibidos nos campos de preenchimento  
3. Verificar o contraste entre o texto e o fundo da tela.

**Resultado esperado:** Espera-se que as letras informativas sejam exibidas com contraste adequado em relação ao fundo, permitindo uma leitura fácil das informações.  
**Resultado obtido:** As letras informativas  estão sendo exibidas em uma tonalidade muito clara, com baixo contraste, o que dificulta a leitura das informações.  
**Classificação:** Bug visual  
**Severidade:** Alta  
**Prioridade:** Alta  
**Falha:** Letras informativas em tonalidade muito clara, gerando baixo contraste e inconsistência visual na interface.

**Justificativa:** A severidade é alta  porque o problema é visual e usuários com problemas de visão não conseguem ler e usar. A prioridade é alta  porque a legibilidade é essencial  para a utilização adequada do sistema, afetando diretamente  a experiência dos usuá

**Evidência:**

![Evidência 12 — EXP-0010][image12]

 **EXP \- 0011 – Alteração de status do anúncio** 

**Data e hora:** 15/12/2026 \- 22:35  
**Testador:** Vandeson  
**Módulo:** Cadastro de anúncios  
**Objetivo:** Verificar se é possível alterar o status de um anúncio após sua criação.

**Procedimento realizado:** 

1. Acessar o cadastro de anúncios..  
2. Preencher os campos e criar o anúncio.  
3. Acessar a listagem de anúncios.  
4. Localizar o anúncio criado.  
5. Verificar se existe a opção de alterar seu status.  
6. Tentar realizar a alteração.  
     
   

**Resultado esperado:** O sistema deve disponibilizar uma opção para que o vendedor altere o status do anúncio, permitindo indicar quando o produto foi vendido ou quando o anúncio deve ficar inativo.  
**Resultado obtido:** Não foi identificado nenhuma opção na interface para alterar o status do anúncio após sua criação.  
**Classificação:** Bug funcional – ausência da funcionalidade de alteração de status do anúncio.  
**Severidade:** Alta  
**Prioridade:** Alta

**Falha:** O sistema não possui funcionalidade para alterar o status do anúncio (ex: marcar como "Vendido" ou "Inativo"), exibindo todos os anúncios cadastrados indefinidamente como disponíveis.

**Justificativa:** A severidade é alta porque o ciclo de vida do anúncio fica incompleto; mesmo após a venda do produto, o anúncio continua ativo no marketplace gerando contatos desnecessários. A prioridade é alta porque a gestão de disponibilidade dos produtos é essencial em uma plataforma de compra e venda.

**Evidência:**

![Evidência 13 — EXP-0011][image13]

**Informações adicionais:**

**Navegador:** Google Chrome e Firefox  
**Ambiente:** Plataforma Digital VendeAí – ambiente utilizado nos testes.  
**Observações:** Durante a exploração, foi identificado que todos os anúncios publicados permanecem listados indefinidamente como disponíveis, sem controle de ciclo de vida por parte do vendedor.   
**Sugestão de melhoria:** Recomenda-se implementar uma opção de gerenciamento de status nos anúncios publicados (como "Disponível", "Vendido" ou "Inativo"), permitindo que o vendedor atualize a disponibilidade do produto. 

**EXP \- 0012 – Criação e persistência de anúncios com sucesso**

**Data e hora:** 15/12/2026 \- 22:42  
**Testador:** Vandeson  
**Módulo:** Cadastro e gerenciamento de anúncios.   
**Objetivo**: Verificar se o sistema permite criar anúncios com sucesso, salvá-los na área de anúncios criados e mantê-los disponíveis após atualizar a página.

**Procedimento realizado:**

1. Acessar o cadastro de anúncios.  
2. Preencher corretamente todos os obrigatórios.  
3. Realizar a publicação do anúncio.  
4. Acessar a área de anúncios criados.  
5. Verificar se o  anúncio publicado aparece na listagem.  
6. Atualizar a página.  
7. Verificar se o anúncio continua salvo e disponível na área de anúncios criados.

**Resultado esperado:** O sistema deve permitir a criação e publicação de anúncios, exibi-los na área de anúncios criados e manter as informações salvas mesmo após a atualização da página.  
**Resultado obtido**: O anúncio foi criado e publicado com sucesso, apareceu na área de anúncios criados e permaneceu salvo após a atualização da página.  
**Classificação:** Teste aprovado.

**Evidência:** 

![Evidência 14 — EXP-0012][image14]

![Evidência 15 — EXP-0012][image15]

![Evidência 16 — EXP-0012][image16]

**Informações adicionais:**

**Navegador:** Google Chrome.  
**Ambiente:** Plataforma Digital VendeAí – ambiente utilizado nos testes.  
**Observações:** Durante a exploração, foi identificado que, após o preenchimento correto dos campos, o sistema realiza o cadastro e mantém a persistência dos dados na listagem mesmo após o recarregamento da página.   
**Sugestão de melhoria:** Recomenda-se implementar opções de edição e exclusão nos anúncios criados, permitindo que o usuário gerencie os próprios anúncios publicados. 

**EXP \-0013 – Informações de contato e redirecionamento para WhatsApp**

**Data e hora:**  
**Testador:** Maria Clara  
**Módulo:** Visualização de anúncios / Contato com o vendedor  
**Objetivo**: Verificar se as informações de contato do vendedor são apresentadas no anúncio e se o sistema realiza corretamente o redirecionamento para o WhatsApp.

**Procedimento realizado:**

1. Acessar a página de anúncios disponíveis.  
2. Selecionar um anúncio publicado.  
3. Acessar os detalhes do anúncio.  
4. Verificar as informações de contato do vendedor.  
5. Clicar no botão ”Conversar no WhatsApp”.  
6. Verificar se o redirecionamento ocorre corretamente.  
7. Observar se a mensagem automática apresenta o título do anúncio selecionado.

**Resultado esperado:** O sistema deve apresentar as informações de contato do vendedor e direcionar o usuário para o WhatsApp, com uma mensagem automática relacionada ao anúncio selecionado.  
**Resultado obtido**: O anúncio apresentou as informações de contato e, ao clicar no botão ”Conversar no WhatsApp”, o sistema redirecionou corretamente para a página do WhatsApp. A mensagem automática foi preenchida com o título do anúncio.  
**Classificação:** Teste aprovado parcialmente – redirecionamento e preenchimento da mensagem automática funcionando conforme esperado. Não foi possível validar se o número apresentado corresponde ao contato real do vendedor, pois foi utilizado um número fictício no ambiente de testes.

**Evidência:**   
![Evidência 17 — EXP-0013][image17]

![Evidência 18 — EXP-0013][image18]

**Informações adicionais:**

**Navegador:** Google Chrome.  
**Ambiente:** Plataforma Digital VendeAí – ambiente utilizado nos testes.  
**Observações:** Não foi possível validar se o número apresentado corresponde ao contato real do vendedor, pois foi utilizado um número fictício no ambiente de testes.   
**Sugestão de melhoria:** Recomenda-se validar o vínculo do número de telefone cadastrado ao perfil do vendedor no ambiente de produção, garantindo que o redirecionamento direcione ao contato real. 

**EXP \-0014 –** Validação da categoria na criação de anúncios 

**Data e hora:**15/12/26 \- 22:00  
**Testador:** Maria Clara  
**Módulo:** Criação de anúncios  
**Objetivo:** Verificar se o sistema valida a existência da categoria informada durante a criação de um anúncio, impedindo o cadastro de categorias inexistentes.

**Procedimento realizado:**

1. Acessar o cadastro de anúncios.  
2. Preencher os campos com informações válidas.  
3. Informar um texto aleatório ou uma categoria inexistente no campo categoria.  
4. Tentar publicar o anúncio.  
5. Verificar se o sistema aceita a categoria informada.  
6. Verificar se o anúncio é criado mesmo com uma categoria inexistente.

**Resultado esperado:** O sistema deve validar a categoria informada, permitindo apenas categorias existentes e previamente cadastradas, impedindo a publicação de anúncios vinculados a categorias inexistentes.  
**Resultado obtido:** O sistema aceitou um texto aleatório como categoria válida e permitiu a criação do anúncio, sem verificar se a categoria informada existia no cadastro de categorias.  
**Classificação:** Bug de validação – o sistema permite a criação de anúncios com categorias inexistentes, podendo gerar registros inconsistentes no banco de dados.  
**Severidade:** Baixa  
**Prioridade:** Média  
**Falha:** O sistema não valida a existência da categoria, aceitando qualquer texto aleatório como categoria válida ao criar um anúncio.  
**Justificativa:** A severidade é baixa, pois o sistema não quebra e conclui a publicação do anúncio. A prioridade é média, pois permite a criação de anúncios vinculados a categorias inexistentes, o que pode prejudicar a organização e a busca dos anúncios.

**Evidência:**

![Evidência 19 — EXP-0014][image19]

**Informações adicionais:**

**Sugestão de melhoria:** Implementar uma validação no campo categoria para permitir apenas a seleção de categorias previamente cadastradas no sistema. Além disso, o sistema deve verificar a existência da categoria antes de concluir a publicação do anúncio, impedindo o cadastro de informações inválidas e garantindo a integridade dos dados.

**EXP-0015 – Ausência da funcionalidade de edição de anúncios**

**Data e hora:** 15/12/2026  \- 23:25  
**Testador:** Vandeson  
**Módulo:** Gerenciamento de anúncios  
**Objetivo:** Verificar se o sistema disponibiliza a opção de editar os dados de um anúncio já cadastrado e permite atualizar suas informações.

**Procedimento realizado:**

1. Acessar a listagem ou página de detalhes dos anúncios cadastrados.  
2. Verificar os botões, menus e ações disponíveis para um anúncio existente.  
3. Procurar pela opção de edição (ex.: botão "Editar", ícone de lápis ou menu de ações).  
4. Tentar acessar uma eventual rota direta de edição, caso aplicável.

**Resultado esperado:** O sistema deve exibir de forma clara uma opção para editar o anúncio, permitindo alterar informações como título, descrição ou valor e salvar as atualizações.  
**Resultado obtido:** O sistema não apresenta nenhum botão, ícone ou opção na interface que permita editar um anúncio após sua publicação, impossibilitando qualquer alteração nos dados cadastrados.  
**Classificação:** Bug funcional / Funcionalidade ausente – impossibilidade de editar anúncios cadastrados.  
**Severidade:** Média  
**Prioridade:** Média  
**Falha:** O sistema não disponibiliza opção, botão ou fluxo para editar anúncios já cadastrados, impedindo qualquer atualização de dados após a publicação.  
**Justificativa:** A severidade é média porque, apesar de o sistema não quebrar nem impedir a criação ou visualização dos anúncios, bloqueia a correção de informações incorretas ou desatualizadas após o cadastro. A prioridade é média porque afeta diretamente a manutenção dos dados publicados pelos usuários no fluxo de gerenciamento de anúncios, sem derrubar o funcionamento principal do sistema.

**Evidência:**

![Evidência 20 — EXP-0015][image20]

**Informações adicionais:**

**Navegador:** Google Chrome.  
**Ambiente:** Plataforma Digital VendeAí – ambiente utilizado nos testes.  
**Observações:** Durante a exploração, foi identificado que, uma vez publicado o anúncio, o vendedor não dispõe de recursos na interface para corrigir erros de digitação, atualizar valores ou complementar a descrição.    
**Sugestão de melhoria:** Recomenda-se implementar uma funcionalidade de edição nos cartões ou na área de gerenciamento de anúncios, permitindo que o vendedor atualize os dados publicados de forma prática.  

**EXP-0016 –** Aceitação de números no campo de ID do vendedor

**Data e hora:** 15/12/2026 – 23:45  
**Testador:** Vandeson  
**Módulo:** Cadastro de anúncios  
**Objetivo:** Verificar se o campo de ID do vendedor aceita apenas letras, conforme a regra estabelecida.

**Procedimento realizado:**

1. Acessar o cadastro de anúncios.  
2. Localizar o campo de ID do vendedor.  
3. Inserir números no campo.  
4. Tentar prosseguir com o cadastro.  
5. Observar se o sistema aceita os valores informados.

**Resultado esperado:** O sistema deve impedir a inserção de números no campo de ID do vendedor, permitindo apenas letras.  
**Resultado obtido:** O sistema permite a inserção de números no campo de ID do vendedor, contrariando a regra estabelecida.  
**Classificação:** Bug funcional – falha na validação do campo de ID do vendedor.  
**Severidade:** Baixa  
**Prioridade:** Média  
**Falha:** O campo ID do vendedor permite a inserção de caracteres numéricos, sem restringir o preenchimento a valores alfabéticos.  
**Justificativa:** A severidade é baixa porque a falha está relacionada à validação de um campo específico e não representa, por si só, a interrupção do funcionamento do sistema. A prioridade é média porque a ausência dessa validação pode permitir o preenchimento de informações inconsistentes, comprometendo a integridade dos dados do anúncio.

**Evidência:**  
![Evidência 21 — EXP-0016][image21]

**Informações adicionais:**

**Navegador:** Google Chrome e Firefox  
**Ambiente:** Plataforma Digital VendeAí – ambiente utilizado nos testes.  
**Observações:** Durante a exploração, verificou-se que o campo aceita valores numéricos (como “23” ou “013”) sem exibir alerta ou bloquear a publicação do anúncio    
**Sugestão de melhoria:** Recomenda-se implementar uma validação no campo de ID do vendedor para permitir exclusivamente a inserção de letras, impedindo a aceitação de números e informando ao usuário quando um valor inválido for inserido.  

**Sugestões de melhoria**

**Implementação de imagens nos anúncios**

Adicionar a possibilidade de incluir imagens dos produtos anunciados, permitindo que os compradores visualizem os itens antes de entrar em contato com o vendedor.

**Implementação de barra de pesquisa**

Adicionar uma barra de pesquisa para facilitar a localização de anúncios por título, categoria, cidade ou palavra-chave.

**Inclusão de campo de localização nos anúncios**

Adicionar um campo para informar a cidade onde o produto está disponível, permitindo que os compradores identifiquem a localização do vendedor e encontrem produtos em sua região.

**Implementação de ordenação de anúncios por preço**

Adicionar a opção de ordenar os anúncios por preço, permitindo que os usuários visualizem os produtos do menor para o maior valor ou vice-versa, facilitando a comparação de preços.

**Inclusão de campo de condição do produto**

Adicionar um campo no formulário de criação de anúncios para informar a condição do produto, permitindo identificar se o item é novo ou usado, oferecendo mais informações aos compradores.

**Implementação de sistema de reputação do vendedor** 

Adicionar um sistema de avaliação dos vendedores, permitindo que os compradores avaliem suas experiências após uma negociação. As avaliações poderiam ser apresentadas por meio de estrelas e comentários, ajudando outros usuários a identificar vendedores com boas experiências de atendimento e negociação.

**Inclusão de categoria para os anúncios**

Adicionar opções de categorias para organizar os anúncios, permitindo que os usuários encontrem produtos de acordo com seus interesses. Também seria interessante apresentar sugestões de categorias durante a criação do anúncio, facilitando a classificação correta dos produtos.

**Inclusão da opção de preço a combinar**

Adicionar a opção de “Preço a combinar” no formulário de criação de anúncios, permitindo que os vendedores publiquem produtos sem informar um valor fixo e negociem diretamente o preço com os interessados.

**Acessibilidade e contraste**

Ajustar o contraste dos textos informativos e dos botões, garantindo a legibilidade para todos os usuários, incluindo pessoas com baixa visão.

**Implementação de mensagens de validação nos campos**

Adicionar mensagens de erro claras, abaixo de cada campo inválido, informando limite de caracteres, formato correto e motivo do bloqueio de publicação.

**Implementação de edição e exclusão de anúncios** 

Adicionar as opções de editar e excluir anúncios já publicados, permitindo que o vendedor corrija informações do produto de forma organizada, como descrição completa, preço, vendedor e localização.

**Considerações Finais**

Os testes exploratórios realizados na plataforma VendeAí permitiram avaliar o funcionamento das principais funcionalidades de cadastro, publicação e visualização de anúncios, assim como identificar falhas, bugs e inconsistências que afetam diretamente a experiência do usuário. Durante a execução dos testes, foram identificados problemas relacionados a validação de campos, como a ausência de informação sobre o limite de caracteres, a permissão de títulos muito extensos e a aceitação de categorias inexistentes. Além disso, foram identificadas falhas de usabilidade e acessibilidade, como o baixo contraste nas letras informativas, que prejudicam a leitura por usuários com baixa visão.  
De modo geral, o fluxo de publicação de anúncios funciona, pois é possível cadastrar e exibir os anúncios na lista. No entanto, as falhas encontradas nas validações dos campos utilizados como título, descrição e categoria somadas ao baixo contraste dos textos informativos, indicam a necessidade de correções antes do uso real, para garantir que apenas anúncios válidos e legíveis sejam publicados.

[image1]: ./imagens/evidencia1.png

[image2]: ./imagens/evidencia2.png

[image3]: ./imagens/evidencia3.png

[image4]: ./imagens/evidencia4.png

[image5]: ./imagens/evidencia5.png

[image6]: ./imagens/evidencia6.png

[image7]: ./imagens/evidencia7.png

[image8]: ./imagens/evidencia8.png

[image9]: ./imagens/evidencia9.png

[image10]: ./imagens/evidencia10.png

[image11]: ./imagens/evidencia11.png

[image12]: ./imagens/evidencia12.png

[image13]: ./imagens/evidencia13.png

[image14]: ./imagens/evidencia14.png

[image15]: ./imagens/evidencia15.png

[image16]: ./imagens/evidencia16.png

[image17]: ./imagens/evidencia17.png

[image18]: ./imagens/evidencia18.png

[image19]: ./imagens/evidencia19.png

[image20]: ./imagens/evidencia20.png

[image21]: ./imagens/evidencia21.png