# NassauTickets — evidências de teste de interface

Branch `feature/minhas-telas`, commit `9b36134`. Testes executados no navegador em 29/11/2026. Os resultados abaixo correspondem às ações descritas em cada tela.

## 1. Validação da tela de Início

- **Arquivo da evidência:** 01-inicio.jpg
- **Ambiente do teste:** `http://localhost:4200/inicio`
- **Data do teste:** 29/11/2026
- **Responsável pelo registro:** Vinicius Costa (execução assistida)

### Descrição do teste

Abrir o sistema pela raiz.

### Elementos validados na tela

A página apresentou o nome nassauTickets, o subtítulo do laboratório, o slogan e os acessos “Solicitar senha” e “Fazer login”. Ambos abriram os respectivos fluxos.

![Início](01-inicio.jpg)

### Resultado do teste

Aprovado para a verificação descrita.

## 2. Validação da tela de Emissão de senha

- **Arquivo da evidência:** 02-emissao.jpg
- **Ambiente do teste:** `http://localhost:4200/emitir-senha`
- **Data do teste:** 29/11/2026
- **Responsável pelo registro:** Vinicius Costa (execução assistida)

### Descrição do teste

Abrir “Solicitar senha” e selecionar a categoria Geral.

### Elementos validados na tela

A tela ofereceu SP (Prioritária), SE (Retirada de Exames) e SG (Geral). A seleção de SG abriu o comprovante.

![Emissão de senha](02-emissao.jpg)

### Resultado do teste

Aprovado para a verificação descrita.

## 3. Validação da tela de Comprovante de emissão

- **Arquivo da evidência:** 03-comprovante.jpg
- **Ambiente do teste:** `http://localhost:4200/emitir-senha`
- **Data do teste:** 29/11/2026
- **Responsável pelo registro:** Vinicius Costa (execução assistida)

### Descrição do teste

Conferir o retorno da emissão de uma senha geral.

### Elementos validados na tela

A confirmação exibiu SG 011, tipo Geral e emissão em 29/11/2026 às 18:39. “Voltar para início” levou à tela inicial.

![Comprovante de emissão](03-comprovante.jpg)

### Resultado do teste

Aprovado para a verificação descrita.

## 4. Validação da tela de Login do atendente

- **Arquivo da evidência:** 04-login.jpg
- **Ambiente do teste:** `http://localhost:4200/login-atendente`
- **Data do teste:** 29/11/2026
- **Responsável pelo registro:** Vinicius Costa (execução assistida)

### Descrição do teste

Acessar “Fazer login” e entrar com a conta de teste do projeto.

### Elementos validados na tela

O formulário apresentou usuário, senha, “Entrar” e “Esqueci minha senha”. O login com a conta de teste abriu a área do atendente.

![Login do atendente](04-login.jpg)

### Resultado do teste

Aprovado para a verificação descrita.

## 5. Validação da tela de Área do atendente

- **Arquivo da evidência:** 05-area-atendente.jpg
- **Ambiente do teste:** `http://localhost:4200/inicio-atendente`
- **Data do teste:** 29/11/2026
- **Responsável pelo registro:** Vinicius Costa (execução assistida)

### Descrição do teste

Verificar os destinos disponíveis após o login.

### Elementos validados na tela

A saudação “Olá, Ana!” e os atalhos de chamada, fila, relatórios e auditoria apareceram. O atalho de auditoria está escrito “Auditória”.

![Área do atendente](05-area-atendente.jpg)

### Resultado do teste

Tela verificada com a observação registrada acima.

## 6. Validação da tela de Fila de atendimento

- **Arquivo da evidência:** 06-fila.jpg
- **Ambiente do teste:** `http://localhost:4200/fila-atendimento`
- **Data do teste:** 29/11/2026
- **Responsável pelo registro:** Vinicius Costa (execução assistida)

### Descrição do teste

Localizar na fila a senha SG emitida durante o teste.

### Elementos validados na tela

A tabela mostrou número, tipo, status e posição. A senha 011 apareceu como SG, “Aguardando”, na 11ª posição. Os filtros disponíveis eram Todos, SP, SE e SG.

![Fila de atendimento](06-fila.jpg)

### Resultado do teste

Aprovado para a verificação descrita.

## 7. Validação da tela de Próxima chamada

- **Arquivo da evidência:** 07-atendimento.jpg
- **Ambiente do teste:** `http://localhost:4200/atendimento`
- **Data do teste:** 29/11/2026
- **Responsável pelo registro:** Vinicius Costa (execução assistida)

### Descrição do teste

Selecionar “Chamar próxima senha” na área do atendente.

### Elementos validados na tela

O sistema apresentou SP 001 como prioritária, com status “Aguardando” e guichê a definir. Estavam disponíveis iniciar, cancelar e chamar novamente.

![Próxima chamada](07-atendimento.jpg)

### Resultado do teste

Aprovado para a verificação descrita.

## 8. Validação da tela de Chamar novamente

- **Arquivo da evidência:** 08-rechamada.jpg
- **Ambiente do teste:** `http://localhost:4200/chamar-novamente`
- **Data do teste:** 29/11/2026
- **Responsável pelo registro:** Vinicius Costa (execução assistida)

### Descrição do teste

Abrir a confirmação de rechamada e selecionar “Cancelar”.

### Elementos validados na tela

A confirmação identificou SP 001 e perguntou se a senha deveria ser chamada de novo. Cancelar retornou à tela de atendimento com a mesma senha.

![Chamar novamente](08-rechamada.jpg)

### Resultado do teste

Aprovado para a verificação descrita.

## 9. Validação da tela de Atendimento em andamento

- **Arquivo da evidência:** 09-em-andamento.jpg
- **Ambiente do teste:** `http://localhost:4200/iniciar-atendimento`
- **Data do teste:** 29/11/2026
- **Responsável pelo registro:** Vinicius Costa (execução assistida)

### Descrição do teste

Iniciar o atendimento de SP 001 e acionar “Finalizar Atendimento”.

### Elementos validados na tela

A tela exibiu SP 001, Guichê 2, tipo Prioritária e cronômetro em execução. Finalizar retornou à área do atendente. O campo Cliente continuou exibindo “Aguardando” durante o atendimento.

![Atendimento em andamento](09-em-andamento.jpg)

### Resultado do teste

Tela verificada com a observação registrada acima.

## 10. Validação da tela de Relatórios

- **Arquivo da evidência:** 10-relatorios.jpg
- **Ambiente do teste:** `http://localhost:4200/relatorios`
- **Data do teste:** 29/11/2026
- **Responsável pelo registro:** Vinicius Costa (execução assistida)

### Descrição do teste

Abrir Relatórios após finalizar o atendimento e observar o estado inicial do painel.

### Elementos validados na tela

O seletor de período mostrou “Selecionar”. Os indicadores exibiram traços e a tabela informou “Nenhum dado disponível”. A captura registra a tela antes de escolher um período.

![Relatórios](10-relatorios.jpg)

### Resultado do teste

Estado inicial verificado. Os cálculos por período ficaram fora desta verificação.

## 11. Validação da tela de Auditoria

- **Arquivo da evidência:** 11-auditoria.jpg
- **Ambiente do teste:** `http://localhost:4200/auditoria`
- **Data do teste:** 29/11/2026
- **Responsável pelo registro:** Vinicius Costa (execução assistida)

### Descrição do teste

Abrir a aba Auditoria a partir de Relatórios.

### Elementos validados na tela

O histórico apresentou cinco registros com atendente, guichê, senha, início e fim. A primeira linha mostrou Ana, guichê 1, SP 001, das 09:20 às 09:40. O teste verificou a apresentação do histórico.

![Auditoria](11-auditoria.jpg)

### Resultado do teste

Aprovado para a verificação descrita.

## 12. Validação da tela de Painel de chamadas

- **Arquivo da evidência:** 12-painel.jpg
- **Ambiente do teste:** `http://localhost:4200/painel-chamadas`
- **Data do teste:** 29/11/2026
- **Responsável pelo registro:** Vinicius Costa (execução assistida)

### Descrição do teste

Abrir o painel público e conferir as últimas chamadas exibidas.

### Elementos validados na tela

A tabela apresentou cinco senhas, de 005 a 001, com guichê e horário. A primeira linha mostrou 005, Guichê 2, às 09:38.

![Painel de chamadas](12-painel.jpg)

### Resultado do teste

Aprovado para a verificação descrita.

## 13. Validação da tela de Aba de exemplo 1

- **Arquivo da evidência:** 13-tab1.jpg
- **Ambiente do teste:** `http://localhost:4200/tabs/tabs/tab1`
- **Data do teste:** 29/11/2026
- **Responsável pelo registro:** Vinicius Costa (execução assistida)

### Descrição do teste

Abrir diretamente a rota da aba 1 do modelo Ionic.

### Elementos validados na tela

A página apresentou “Tab 1 page”, o link “UI Components” e a navegação do modelo Ionic.

![Aba de exemplo 1](13-tab1.jpg)

### Resultado do teste

Aprovado para a verificação descrita.

## 14. Validação da tela de Aba de exemplo 2

- **Arquivo da evidência:** 14-tab2.jpg
- **Ambiente do teste:** `http://localhost:4200/tabs/tabs/tab2`
- **Data do teste:** 29/11/2026
- **Responsável pelo registro:** Vinicius Costa (execução assistida)

### Descrição do teste

Abrir diretamente a rota da aba 2 do modelo Ionic.

### Elementos validados na tela

A página apresentou “Tab 2 page”, o link “UI Components” e a navegação do modelo Ionic.

![Aba de exemplo 2](14-tab2.jpg)

### Resultado do teste

Aprovado para a verificação descrita.

## 15. Validação da tela de Aba de exemplo 3

- **Arquivo da evidência:** 15-tab3.jpg
- **Ambiente do teste:** `http://localhost:4200/tabs/tabs/tab3`
- **Data do teste:** 29/11/2026
- **Responsável pelo registro:** Vinicius Costa (execução assistida)

### Descrição do teste

Abrir diretamente a rota da aba 3 do modelo Ionic.

### Elementos validados na tela

A página apresentou “Tab 3 page”, o link “UI Components” e a navegação do modelo Ionic.

![Aba de exemplo 3](15-tab3.jpg)

### Resultado do teste

Aprovado para a verificação descrita.
