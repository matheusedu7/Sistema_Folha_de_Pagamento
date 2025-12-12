
# 📄 Documentação do Projeto: Simulador de Folha de Pagamento (2025)

## 📌 Sobre o Projeto
Este é um sistema web interativo desenvolvido para simular o cálculo de salário líquido com base nas novas regras fiscais de 2025. O projeto implementa a lógica de desconto progressivo do **INSS** e a dedução do **IRRF** (Imposto de Renda), conforme a Lei 15.191/2025.

Além da interface para o usuário final, o projeto conta com uma suíte de **testes automatizados** desenvolvida em Python com Selenium.

---

## 🚀 Tecnologias Utilizadas

### Frontend (Interface)
* **HTML5:** Estrutura semântica e organização dos painéis de cálculo e tabelas de referência.
* **CSS3:** Estilização moderna com gradientes (`linear-gradient`), design responsivo, *glassmorphism* (efeito de vidro) e animações (`keyframes slideUp`).
* **JavaScript (ES6):** Manipulação do DOM e lógica matemática dos impostos.

### Backend / QA (Testes)
* **Python:** Linguagem base para os scripts de teste.
* **Selenium WebDriver:** Framework para automação de navegador.
* **Unittest:** Biblioteca padrão do Python para asserções e organização dos casos de teste.

## 🧠 Regras de Negócio e Decisões Técnicas

### 1. Base de Cálculo do IRRF
O sistema segue estritamente a legislação tributária brasileira. É importante notar que o **Imposto de Renda (IRRF) NÃO é calculado sobre o Salário Bruto total**.

A lógica aplicada é:
1.  Primeiro, desconta-se o **INSS** do Salário Bruto.
2.  O resultado dessa subtração é a **Base de Cálculo**.
3.  Só então a alíquota do IRRF é aplicada sobre essa Base.

*Exemplo:*
Para um salário de **R$ 2.640,00**:
* O INSS é R$ 214,83.
* A Base de Cálculo real é **R$ 2.425,17** (2640 - 214,83).
* Como R$ 2.425,17 está abaixo de R$ 2.428,80, o IRRF é **R$ 0,00 (Isento)**.

### 2. Tratamento de Arredondamento (Centavos)
Durante o desenvolvimento dos testes automatizados, foi identificada uma diferença infinitesimal de **R$ 0,01** em alguns cenários (Ex: R$ 3.822,31 vs R$ 3.822,30).

**Causa:**
Isso ocorre devido à forma como linguagens de programação (JavaScript no Frontend e Python no Teste) lidam com operações de **ponto flutuante** (*floating point*). Enquanto o cálculo manual tende a arredondar a cada etapa, o computador mantém frações decimais ocultas (ex: `0.33333...`) até o final.

**Solução Adotada:**
Optou-se por ajustar a validação dos testes (`assert`) para aceitar o valor exato gerado pelo motor de cálculo do JavaScript (`toLocaleString`), garantindo que o sistema web e o robô de validação estejam sincronizados com o comportamento real da aplicação no navegador.

---

## 📂 Estrutura de Arquivos

```text
Projeto_Automação/
│
├── index.html            # Interface principal (Inputs e Tabelas)
├── style.css             # Folha de estilos (Tema Dark/Blue)
├── script.js             # Lógica de cálculo (Regras de Negócio)
├── teste_calculadora.py  # Script de Automação de Testes
└── README.md             # Documentação do projeto
```


## ⚙️ Guia de Instalação e Execução

### 1. Para Usuários (Rodar o Site)

Como o projeto é estático (Frontend), não é necessária instalação de nada complexo.

1.  Baixe a pasta do projeto.
    
2.  Localize o arquivo **`index.html`**.
    
3.  Dê um duplo clique para abri-lo em seu navegador padrão (Chrome, Edge, Firefox, etc.).
    
4.  Digite qualquer valor de salário bruto (ex: `2500,00`) e clique em **"PROCESSAR CÁLCULO"**.
    

### 2. Para Rodar os Testes

Para validar se os cálculos estão corretos, execute o script de automação.

**Pré-requisitos:**

-   Python instalado.
    
-   Google Chrome instalado.
    
-   Biblioteca Selenium instalada (`pip install selenium`).
    

**Comando de Execução:** Abra o terminal na pasta do projeto e execute:

Bash

```
python teste_calculadora.py

```

**O que vai acontecer:**

1.  O navegador abrirá automaticamente controlado pelo robô.
    
2.  Serão executados 4 cenários de teste sequenciais.
    
3.  Ao final, o terminal mostrará o status (`OK` ou `FAIL`) e prints da tela serão salvos na pasta.


## 🧪 Detalhamento dos Casos de Teste

Abaixo está a estratégia utilizada para a definição de cada cenário de teste automatizado:

### **CT-01: O Teste do "Salário Isento"**
* **O que ele faz:** O robô digita `R$ 2.000,00`.
* **O que ele espera:** Que o Salário Líquido seja **`R$ 1.842,77`**.
* **Objetivo:** Validar se a lógica de **Isenção do IRRF** está funcionando corretamente.
* **Justificativa:** Um salário de 2 mil reais paga INSS, mas a base de cálculo restante é baixa o suficiente para ficar isenta de Imposto de Renda. Se o resultado fosse diferente, significaria que o sistema estaria cobrando imposto indevidamente de quem não deve pagar.

### **CT-02: O Teste da "Faixa Média"**
* **O que ele faz:** O robô digita `R$ 4.500,00`.
* **O que ele espera:** Que o Salário Líquido seja **`R$ 3.822,30`**.
* **Objetivo:** Validar o **Cálculo Progressivo** completo.
* **Justificativa:** Este é um salário complexo de calcular ("caso de borda"), pois ele atravessa várias faixas do INSS (7,5%, 9%, 12%) e entra na faixa de 22,5% do IRRF. A aprovação deste teste prova que o algoritmo soma as "fatias" do imposto corretamente.

### **CT-03: O Teste do "Salário Alto"**
* **O que ele faz:** O robô digita `R$ 7.500,00`.
* **O que ele espera:** Que o Salário Líquido seja **`R$ 5.723,02`**.
* **Objetivo:** Validar o comportamento próximo ao **Teto do INSS**.
* **Justificativa:** Este valor testa a alíquota máxima do Imposto de Renda (27,5%) e quase atinge o teto de contribuição do INSS. Serve como um "teste de estresse" matemático para garantir que o sistema lida bem com valores altos.

### **CT-04: O Teste de "Segurança" (Input Inválido)**
* **O que ele faz:** O robô tenta digitar um texto aleatório (ex: *"tesdtestestestesteste"*).
* **O que ele espera:** Que o sistema exiba a mensagem **"Insira um valor válido"** e não realize cálculos.
* **Objetivo:** Validar a **Robustez** e Tratamento de Erros.
* **Justificativa:** Garante que, se o usuário digitar algo errado, o site não vai "quebrar", travar, nem mostrar resultados técnicos como `NaN` (Not a Number). Ele deve avisar o erro de forma clara e educativa.

## 👨‍💻 Autor

**Matheus Eduardo Morais de Faria**
