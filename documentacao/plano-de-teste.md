

# **Plano de Teste – VendeAí** 

**Membros da equipe do Plano de Teste:**

> * Ester Cristine – **Líder supervisora**  
> * Franciele Alice  
> * Guilherme David  
> * Nilton Gabriel

## **1 \- Funcionalidades e itens incluídos no escopo**

O Plano de Teste da plataforma VendeAi tem como foco avaliar as principais funcionalidades do sistema, principalmente aquelas relacionadas ao cadastro, à publicação, à visualização e ao gerenciamento de anúncios.  
A plataforma tem como objetivo facilitar a divulgação de produtos entre moradores do bairro, permitindo que os interessados visualizem os anúncios e entrem em contato com os vendedores.

### **As funcionalidades incluídas no escopo são:**

> 1. **Cadastro e publicação de anúncios:** verificar se o usuário consegue cadastrar e publicar anúncios corretamente, preenchendo as informações necessárias, como título, descrição, preço, vendedor e categoria.  
> 2. **Validação dos campos:** verificar se os campos do formulário recebem informações adequadas e se o sistema identifica dados inválidos, como preços negativos, valores iguais a zero e títulos preenchidos apenas com caracteres especiais.  
> 3. **Visualização dos anúncios:** verificar se os anúncios publicados são exibidos corretamente na plataforma e permanecem disponíveis após a atualização da página.  
> 4. **Exibição das informações dos anúncios:** conferir se os dados dos produtos, como título, descrição, preço, categoria e informações do vendedor, são apresentados corretamente.  
> 5. **Contato com o vendedor pelo WhatsApp:** verificar se o recurso de contato funciona corretamente e direciona o usuário para o WhatsApp.

> 

### **Funcionalidades críticas**

Entre as funcionalidades identificadas, **o cadastro e a publicação de anúncios**, **a visualização dos produtos** e **o contato pelo WhatsApp** são considerados pontos de maior importância para o funcionamento da plataforma.  
Isso acontece porque essas funções representam as principais etapas da utilização do VendeAi. Caso o cadastro apresente falhas, o vendedor poderá ficar impossibilitado de divulgar seus produtos. Se houver problemas na visualização, os compradores poderão ter dificuldades para encontrar os anúncios. Já uma falha no redirecionamento para o WhatsApp pode prejudicar o contato entre as partes.  
O gerenciamento dos anúncios também merece atenção, principalmente porque, durante os testes exploratórios, foi identificada a ausência de uma opção para excluir anúncios já criados. Essa limitação pode dificultar a correção de publicações feitas incorretamente ou que estejam desatualizadas.

## **2 \- Itens fora do escopo**

Nesta etapa do projeto, serão considerados fora do escopo os recursos que não fazem parte das funcionalidades disponíveis ou confirmadas para a entrega atual da plataforma VendeAi.  
Durante os testes exploratórios, foram identificadas algumas sugestões de melhorias que poderão ser avaliadas em outras etapas do projeto. Entre elas estão:

> 1. **Inclusão de fotos nos anúncios:** a possibilidade de adicionar imagens aos produtos foi apontada como uma melhoria para complementar as informações dos anúncios. No momento, esse recurso não será contemplado nas atividades de teste desta entrega.  
> 2. **Compartilhamento de anúncios:** foi identificada a possibilidade de incluir um recurso para compartilhar anúncios, facilitando sua divulgação. Como sua implementação nesta entrega ainda não foi confirmada, não será considerada no escopo atual.  
> 3. **Opção de preço a combinar:** durante os testes exploratórios, foi sugerida a possibilidade de permitir que o vendedor indique que o preço do produto pode ser negociado. Esse recurso ainda não foi confirmado para a entrega atual e, por isso, não será contemplado nesta etapa.  
> 4. **Edição e exclusão de anúncios:** a possibilidade de permitir que os vendedores alterem ou removam anúncios já publicados. Como essas funcionalidades não estão disponíveis na versão avaliada, sua implementação ficará fora do escopo desta etapa.  
> 5. **Inclusão de campo de localização:** a possibilidade de informar a cidade onde o produto está disponível, permitindo que os compradores encontrem anúncios de sua região.  
> 6. **Ordenação de anúncios por preço:** a possibilidade de organizar os anúncios por preço, do menor para o maior valor ou vice-versa. Essa funcionalidade não será avaliada nesta etapa.  
> 7. **Sistema de reputação do vendedor:** a possibilidade de permitir avaliações dos vendedores por meio de estrelas e comentários após uma negociação. Como essa funcionalidade não está disponível na entrega atual, ficará fora do escopo.  
> 8. **Melhorias nas mensagens de validação:** a implementação de mensagens específicas para indicar campos obrigatórios, limites de caracteres e formatos aceitos. Essa melhoria não será contemplada na entrega atual.  
> 9. **Implementação de barra de pesquisa:** a possibilidade de incluir uma ferramenta de pesquisa para facilitar a localização de anúncios por título, categoria ou palavra-chave.

## **3 \- Tipos e níveis de teste**

Os testes da plataforma VendeAi foram definidos de acordo com as funcionalidades disponíveis. A proposta é verificar se a aplicação funciona corretamente, se os dados inseridos são validados adequadamente e se a navegação oferece uma experiência satisfatória ao usuário.

### **Tipos de teste**

> * **Teste Funcional:** verifica se as funcionalidades da plataforma executam corretamente as ações esperadas. Pode-se avaliar o cadastro e a publicação de anúncios, a permanência das informações após atualizar a página e o direcionamento para o WhatsApp, por exemplo.  
  * **Validação de Dados:** analisa se os campos aceitam apenas informações adequadas e se os dados obrigatórios estão preenchidos corretamente. Verifica os campos de título, descrição, preço e ID do vendedor, identificando entradas inválidas, como preços negativos ou títulos compostos apenas por caracteres especiais.  
> * **Teste de Usabilidade:** avalia a facilidade de utilização da plataforma e a clareza das informações apresentadas ao usuário. Identifica mensagens de erro genéricas, ausência de indicação dos campos obrigatórios e falta de informações sobre limites de caracteres.  
  * **Interface e Responsividade:** verifica a organização visual dos elementos e a adaptação da plataforma a diferentes tamanhos de tela. Identifica problemas de layout, textos que ultrapassam os limites dos campos e dificuldades de visualização em dispositivos móveis.  
> * **Testes Exploratórios:** avaliam o funcionamento geral da plataforma, identificando possíveis defeitos que não foram previstos nos testes roteirizados e verificando se as funcionalidades atendem ao comportamento esperado, contribuindo para a qualidade, confiabilidade e usabilidade do sistema.  
> * **Teste de API:** verifica se as APIs funcionam corretamente, se retornam os códigos de status HTTP esperados, se processam as requisições adequadamente e se os dados são enviados e recebidos de forma correta, garantindo a integração e a confiabilidade dos serviços da aplicação.

### **Níveis de teste**

> * **Teste de Integração:** verifica se as diferentes funcionalidades da plataforma estão corretas quando utilizadas em conjunto. Serão testadas as interações em diferentes módulos e etapas, como o preenchimento dos formulários, o cadastro de anúncios e o direcionamento para contatar o vendedor pelo WhatsApp. O objetivo é identificar possíveis falhas na comunicação entre as funcionalidades, garantindo que as informações sejam transmitidas corretamente e que o sistema seja executado de maneira integrada.  
> * **Teste de Sistema:** consiste em avaliar a plataforma VendeAi como um todo, verificando seu funcionamento. Serão analisados os processos de cadastro de anúncios, preenchimento dos formulários, validação dos dados, navegação e direcionamento para o WhatsApp.  
> * **Teste de Aceitação:** tem como objetivo verificar se a plataforma atende às necessidades e expectativas dos usuários. Serão observados aspectos como a facilidade de cadastro e publicação de anúncios, a clareza das mensagens mostradas no site e a organização das informações, permitindo identificar falhas, avaliar a qualidade da plataforma e solucionar problemas encontrados antes de ser lançada para os usuários.

## **4 \- Ambientes e plataformas de teste**

Para realizar os testes da plataforma VendeAi, será utilizado um ambiente local, permitindo que a equipe acesse o sistema e verifique o funcionamento das funcionalidades disponíveis.  
Durante as atividades de teste, serão utilizadas algumas ferramentas para auxiliar na execução dos cenários, na identificação de possíveis falhas e na organização dos arquivos do projeto.

### **As principais ferramentas são:**

> 1. **Google Chrome, Firefox:** será utilizado para acessar a plataforma VendeAi e verificar o funcionamento do sistema, a navegação entre as páginas e a apresentação das informações.  
> 2. **Playwright (Webkit, Google Chrome e Firefox):** será utilizado para realizar a automação dos testes, permitindo verificar se as funcionalidades do sistema estão funcionando conforme o esperado.  
> 3. **GitHub:** será utilizado para armazenar os arquivos do projeto e manter o controle das alterações realizadas pela equipe, incluindo os códigos de automação e os documentos de teste.  
> 4. **Ambiente local da aplicação:** a plataforma será acessada localmente pelo endereço https\://127.0.0.1:3012, onde serão realizados os testes das funcionalidades disponíveis.  
> 5. **Docker Desktop:** utilizado para gerenciar e executar os ambientes necessários para o funcionamento da aplicação, permitindo configurar e padronizar ambientes e facilitando a execução dos testes automatizados.  
> 6. **VS Code:** ambiente de criação do projeto, permitindo editar, organizar e corrigir possíveis erros dos arquivos no projeto.  
> 7. **GitHub Actions:** tem a função de automatizar a execução de testes automaticamente mesmo após sua alteração no repositório, contribuindo para identificar falhas e avaliar a qualidade do sistema. Além disso, faz parte da esteira de CI/CD (Integração Contínua e Entrega Contínua), automatizando etapas do processo de desenvolvimento, validação e disponibilização de novas versões do sistema. 

### 

### 

### **Configurações do ambiente de teste**

Para a execução das atividades, serão consideradas as seguintes configurações:

| Item | Configuração   |
| :---- | :---- |
| Navegadores | Google Chrome, Firefox e WebKit |
| Ambiente | Local |
| Endereço da aplicação | https\://127.0.0.1:3012 |
| Automação dos testes | Playwright |
| Versionamento dos arquivos | Git e GitHub |
| Editor de código | Visual Studio Code (VS Code) |
| Integração contínua (CI) | GitHub Actions |

## **5 \- Critérios de entrada e saída**

Para organizar o andamento das atividades de teste da plataforma VendeAi, foram definidas as condições necessárias para iniciar e encerrar os testes. Esses critérios ajudam a equipe a garantir que o sistema esteja pronto para ser avaliado e que os resultados obtidos sejam devidamente registrados ao final do processo.

### **Critérios de entrada**

São as condições que precisam ser atendidas para que os testes possam começar:

> 1. **Aplicação disponível para testes:** a plataforma VendeAi deve estar acessível no ambiente local (https\://127.0.0.1:3012) e funcionando corretamente.  
> 2. **Ambiente configurado e acessível:** as ferramentas e serviços necessários, como o Docker Desktop e os navegadores (Google Chrome, Firefox e WebKit), devem estar configurados e prontos para uso.  
> 3. **Funcionalidades mínimas disponíveis:** os principais fluxos da plataforma, como cadastro e publicação de anúncios, visualização, exibição das informações e contato pelo WhatsApp, devem estar disponíveis para avaliação.  
> 4. **Massa de dados necessária:** devem existir dados mínimos para que a equipe consiga preencher os formulários e executar os cenários de teste.  
> 5. **Casos de teste elaborados e revisados:** os cenários planejados devem estar documentados e revisados pela equipe antes da execução.

### **Critérios de saída**

São as condições que indicam que as atividades de teste desta entrega foram concluídas:

> 1. **Casos de teste planejados executados:** os cenários definidos para o escopo atual devem ter sido testados pela equipe.  
> 2. **Resultados documentados:** o resultado de cada teste executado deve estar registrado de forma clara.  
> 3. **Bugs identificados e registrados:** as falhas encontradas durante a validação, como problemas na validação de campos ou a ausência da opção de excluir anúncios, devem estar documentadas.  
> 4. **Evidências coletadas:** capturas de tela, registros ou relatórios que comprovem a execução dos testes devem ser salvos.  
> 5. **Resultados da automação documentados:** a execução dos testes automatizados com o Playwright deve ter seus resultados registrados no repositório do GitHub.  
> 6. **Pendências e limitações conhecidas registradas:** os cenários que não puderam ser testados ou automatizados dentro do prazo devem ser listados na seção de itens fora do escopo, com seus respectivos IDs e motivos.

## **6 \- Restrições e riscos**

Nesta seção são apresentados os fatores que podem influenciar o planejamento, a execução e os resultados dos testes da plataforma VendeAi, considerando as limitações do projeto e possíveis situações que afetem o cronograma.

### **Restrições**

São as limitações que podem afetar a realização das atividades de teste:

> 1. **Prazo disponível para a realização do projeto:** o tempo reduzido limita a quantidade de verificações que podem ser feitas nesta entrega.

> A equipe precisa dividir o prazo entre a execução dos testes exploratórios, a elaboração da documentação e a criação dos scripts no Playwright.

> 2. **Disponibilidade limitada de massa de dados:** a pouca variedade de dados disponíveis dificulta a validação de diferentes cenários de uso.  
> 3. **Limitações do ambiente disponibilizado para os testes:** eventuais dificuldades na configuração ou no funcionamento do ambiente local e do Docker Desktop podem impactar o andamento dos testes.

### **Riscos**

Um risco importante identificado neste projeto é o atraso na disponibilização do projeto e dos dados por parte do cliente. Esse atraso impactou o cronograma inicialmente previsto e, consequentemente, reduziu o tempo disponível para as atividades de teste e a disponibilidade de massa de dados para a execução dos cenários.  
Diante dessa situação, a equipe avaliou os seguintes pontos:

> 1. **Impactos causados pelo atraso:** o prazo útil para validar a plataforma foi reduzido, exigindo maior organização e diminuindo a margem para revisões completas de todos os cenários.  
> 2. **Atividades prejudicadas:** a execução mais aprofundada dos testes exploratórios, a finalização da documentação e a automação completa de todos os casos de teste podem ser comprometidas pelo tempo curto.  
> 3. **Como a falta de massa de dados compromete os testes:** sem dados suficientes ou variados, cenários como a visualização dos anúncios, a conferência das informações dos produtos e o contato pelo WhatsApp podem ficar parcialmente testados ou bloqueados.  
> 4. **Medidas adotadas para minimizar os impactos:** a equipe priorizará as funcionalidades críticas da plataforma, utilizará uma massa de dados mínima para viabilizar a execução dos cenários principais e registrará formalmente na seção **“2 \- Itens fora do escopo”** os IDs dos casos de teste que não forem automatizados dentro do prazo, indicando os respectivos motivos para que fiquem como pendências para entregas futuras.

