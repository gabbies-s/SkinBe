# SkinBe - Landing Page

Site institucional e catálogo de uma marca fictícia de skincare, desenvolvido com HTML, CSS e JavaScript. O projeto reúne navegação entre páginas, catálogo com filtro, detalhes de produtos, formulário com validação, animações de rolagem e layout responsivo.

> **Slogan:** *Sua pele pode ser o que você quiser.*

---

## Páginas

| Página | Arquivo | Conteúdo |
|---|---|---|
| Início | `index.html` | Hero, produtos em destaque (com filtro), benefícios, sobre, chamada para ação e depoimentos |
| Produtos | `pages/produtos.html` | Catálogo completo com filtro por categoria e detalhes de cada produto |
| Sobre | `pages/sobre.html` | História, propósito da marca e FAQ expansível |
| Contato | `pages/contato.html` | Informações de atendimento e formulário de contato |

---

## Funcionalidades

### Catálogo de produtos
- Cada produto exibe nome, categoria, descrição, preço e imagem.
- Produtos esgotados recebem o selo **Esgotado**, imagem em tons de cinza e a indicação no preço.
- Na Home, cada "Ver detalhes" leva direto ao produto correspondente na página Produtos.

### Filtro de produtos
- Categorias: **Todos, Limpeza, Séruns, Hidratação e Proteção**.
- Os produtos aparecem e desaparecem conforme a categoria escolhida.
- Funciona na Home e na página Produtos.
- Na página Produtos, mostra a quantidade de produtos encontrados (anunciada por leitores de tela).

### Detalhes dos produtos (jQuery)
- O botão **Ver detalhes** mostra e oculta informações adicionais (tamanho, modo de uso etc.) com `slideToggle`.
- O texto do botão alterna entre "Ver detalhes" e "Ocultar detalhes", e o atributo `aria-expanded` é atualizado.

### Formulário de contato
- Campos: nome, e-mail, assunto (lista) e mensagem.
- Validação no lado do cliente com JavaScript, campo a campo:
  - nome com no mínimo 3 letras;
  - e-mail em formato válido;
  - assunto selecionado;
  - mensagem com no mínimo 10 caracteres.
- A mensagem de erro aparece abaixo de cada campo, e o foco vai para o primeiro campo inválido.
- Ao enviar sem erros, aparece a mensagem de sucesso e o formulário é limpo.
- O rodapé tem ainda um campo de newsletter, com validação de e-mail.

### Interações com JavaScript
1. Filtro de produtos.
2. Detalhes dos produtos (jQuery).
3. Validação do formulário de contato.
4. Botão **voltar ao topo** (jQuery), que aparece depois de rolar a página.
5. Menu mobile (Bootstrap collapse).
6. FAQ expansível (Bootstrap accordion).
7. Validação da newsletter.

### Animações
- **AOS (Animate On Scroll)** faz os elementos aparecerem conforme entram na tela, com `fade-up`, `fade-right` e `fade-left`, além de atrasos escalonados nos cards.
- Botões, cards e ícones têm transições suaves de hover.

### Responsividade
O layout se adapta a desktop, tablet e celular. Os principais pontos de quebra do CSS são:

| Largura | Mudança principal |
|---|---|
| até 1100px | Produtos em 3 colunas; benefícios e depoimentos reorganizados |
| até 991px | Menu vira botão (hambúrguer); hero e seção "sobre" em coluna |
| até 700px | Produtos em 2 colunas; seções empilhadas |
| até 420px | Produtos em 1 coluna |

---

## Tecnologias e bibliotecas

| Tecnologia | Versão | Uso |
|---|---|---|
| HTML5 e CSS3 | - | Estrutura e estilo próprio (`css/style.css`) |
| JavaScript | ES6 | Filtro, formulário, newsletter e inicialização do AOS |
| [Bootstrap](https://getbootstrap.com/) | 5.3.3 | Menu responsivo (navbar/collapse) e FAQ (accordion), convivendo com o CSS próprio |
| [jQuery](https://jquery.com/) | 3.7.1 | Detalhes dos produtos e botão voltar ao topo |
| [AOS](https://michalsnik.github.io/aos/) | 2.3.1 | Biblioteca externa de animações de entrada na rolagem |
| [Google Fonts](https://fonts.google.com/) | Poppins | Tipografia |

Todas as bibliotecas são carregadas por **CDN**, então é necessário ter conexão com a internet para que menu, animações e fonte funcionem.

---

## Estrutura de arquivos

```
skinbe/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
├── img/
│   ├── hero.jpg
│   ├── sobre-rosto.jpg
│   └── produtos/
│       ├── hydrate.png
│       ├── clean.png
│       ├── glow.png
│       ├── care.png
│       └── protect.png
└── pages/
    ├── produtos.html
    ├── sobre.html
    └── contato.html
```

---

## Como executar

Não há instalação nem etapa de build.

1. Baixe ou clone o projeto, mantendo a estrutura de pastas acima.
2. Abra o arquivo `index.html` no navegador (duplo clique).
3. Conecte-se à internet para carregar as bibliotecas por CDN.

Opcionalmente, use um servidor local, como a extensão *Live Server* do VS Code.

---

## Produtos cadastrados

| Produto | Categoria | Situação |
|---|---|---|
| SkinBe Hydrate | Séruns | Disponível |
| SkinBe Glow | Séruns | **Esgotado** |
| SkinBe Clean | Limpeza | Disponível |
| SkinBe Soft Foam | Limpeza | Disponível (sem foto) |
| SkinBe Care | Hidratação | Disponível |
| SkinBe Protect | Proteção | Disponível |

---

## Pontos de atenção

- **Imagens provisórias:** `img/hero.jpg` e `img/sobre-rosto.jpg` foram recortadas do mockup e têm resolução baixa. Substitua pelos arquivos originais, mantendo os nomes.
- **Soft Foam:** não possui foto, então usa um espaço reservado. O preço dele é fictício.
- **Contato:** e-mail, perfil social e horário de atendimento são exemplos e devem ser substituídos pelos dados reais.
- **Envio do formulário:** a validação é feita só no navegador. A mensagem não é enviada a nenhum servidor.
- **Elementos decorativos:** os ícones de busca, conta e sacola no topo e os links das redes sociais no rodapé ainda não têm função.

---

## Atendimento aos requisitos do trabalho

| Requisito | Situação |
|---|---|
| Navegação entre páginas (Início, Produtos, Sobre, Contato) | Atendido |
| Catálogo (nome, categoria, descrição, preço, imagem, esgotado) | Atendido |
| Filtro por categoria | Atendido |
| Detalhes dos produtos com jQuery | Atendido |
| Formulário com validação em JavaScript e mensagens de sucesso e erro | Atendido |
| Pelo menos 3 interações em JavaScript | Atendido (7) |
| Bootstrap em parte do layout | Atendido (menu e FAQ) |
| Responsividade (desktop, tablet e celular) | Atendido |
| Animações e transições | Atendido (AOS e transições em CSS) |
| Biblioteca ou plugin externo | Atendido (AOS e jQuery) |

---

## Autoria

Projeto desenvolvido para fins acadêmicos.

- **Integrantes:** _preencher_
- **Disciplina / Professor(a):** _preencher_
- **Ano:** 2026
