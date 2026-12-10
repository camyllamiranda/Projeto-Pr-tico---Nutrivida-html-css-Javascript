# NutriVida

Site para apresentação de serviços de nutrição, desenvolvido com **HTML, CSS e JavaScript**. O NutriVida apresenta a nutricionista Regiane Silva, seus serviços e as formas de contato, com foco em uma navegação simples e em um visual acolhedor.

## Sobre o projeto

O NutriVida reúne informações sobre atendimento nutricional em uma página única, com seções de apresentação, serviços, depoimentos e contato. O layout se adapta a diferentes tamanhos de tela e inclui interações desenvolvidas com JavaScript puro.

## Funcionalidades

- Navegação por seções com rolagem suave.
- Menu de navegação entre as seções do site.
- Apresentação da profissional e dos serviços oferecidos.
- Seleção de objetivo alimentar com exibição de uma sugestão predefinida.
- Carrossel de depoimentos com navegação entre mensagens.
- Botão de contato pelo WhatsApp.
- Formulário com campos obrigatórios e mensagem de confirmação na tela.
- Botão para voltar ao topo da página.

## Tecnologias utilizadas

| Tecnologia | Aplicação |
| --- | --- |
| HTML5 | Estrutura e organização do conteúdo. |
| CSS3 | Estilização, responsividade, Grid, Flexbox e efeitos visuais. |
| JavaScript | Manipulação do DOM, eventos e interações da página. |

O projeto não utiliza frameworks, banco de dados ou backend e não exige instalação de dependências.

## Como executar

1. Clone o repositório:

   ```bash
   git clone https://github.com/camyllamiranda/Nutrivida.git
   ```

2. Acesse a pasta do projeto:

   ```bash
   cd Nutrivida
   ```

3. Abra o arquivo `index.html`, localizado na pasta `lading page`, em um navegador.

Você também pode abrir a pasta no **Visual Studio Code** e utilizar a extensão **Live Server** para visualizar a página durante o desenvolvimento.

## Organização dos arquivos

| Caminho | Descrição |
| --- | --- |
| `lading page/index.html` | Estrutura da página e conteúdo das seções. |
| `lading page/style.css` | Estilos e regras de adaptação para telas menores. |
| `lading page/script.js` | Menu, sugestões por objetivo, depoimentos e formulários. |
| `lading page/img/nutricionista.jpg` | Imagem utilizada na apresentação da profissional. |

## Formulário e sugestões

O formulário de contato funciona como uma demonstração de interface: ao enviar, o JavaScript exibe uma confirmação e limpa os campos. As mensagens não são enviadas por e-mail nem armazenadas. Para entrar em contato, a página disponibiliza um link para o WhatsApp.

As sugestões por objetivo são textos predefinidos no JavaScript; não há cálculo nutricional ou geração de plano alimentar individualizado.

## Personalização

- Edite `index.html` para atualizar textos, serviços, dados de contato e o link do WhatsApp.
- Ajuste as cores nas variáveis definidas em `:root`, no arquivo `style.css`.
- Altere as sugestões e os depoimentos em `script.js`.
- Substitua a imagem em `img/nutricionista.jpg`, mantendo o nome ou atualizando o caminho no HTML.

## Autoras

**Camylla Miranda**

[GitHub](https://github.com/camyllamiranda)

**Maria Fernanda**
