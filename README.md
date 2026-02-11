# 🍔 Burger House - Site de Hamburgueria

Site moderno e responsivo para hamburgueria fictícia, desenvolvido com HTML, CSS e JavaScript puro.

## 🎨 Características

- Design moderno e atraente
- Totalmente responsivo (mobile-first)
- Animações suaves
- Carrinho de compras funcional
- Sistema de pedidos
- Scroll suave
- Menu fixo
- Botão voltar ao topo

## 🎯 Funcionalidades

### 1. Seção Hero
- Banner chamativo com gradiente
- Botões de call-to-action
- Animação de flutuação

### 2. Sobre a Hamburgueria
- História e valores da marca
- Layout responsivo com grid

### 3. Cardápio Completo
- Filtros por categoria (Hambúrgueres, Combos, Acompanhamentos, Bebidas)
- Cards de produtos com hover effects
- Botão "Adicionar ao Carrinho"
- 18 produtos cadastrados

### 4. Carrinho de Compras
- Visualização de itens
- Alterar quantidade
- Remover produtos
- Cálculo automático do total
- Modal interativo

### 5. Formulário de Pedido
- Campos: Nome, Telefone, Endereço, Forma de Pagamento
- Validação de campos obrigatórios
- Máscara automática para telefone
- Mensagem de confirmação

### 6. Contato
- WhatsApp, Instagram e Endereço
- Cards com hover effects

## 🚀 Como Executar

### Opção 1: Abrir diretamente no navegador
1. Navegue até a pasta do projeto
2. Clique duas vezes no arquivo `index.html`
3. O site abrirá no seu navegador padrão

### Opção 2: Usar um servidor local (recomendado)

#### Com Python:
```bash
# Python 3
python -m http.server 8000

# Acesse: http://localhost:8000
```

#### Com Node.js (http-server):
```bash
# Instalar (se necessário)
npm install -g http-server

# Executar
http-server

# Acesse: http://localhost:8080
```

#### Com VS Code (Live Server):
1. Instale a extensão "Live Server"
2. Clique com botão direito no `index.html`
3. Selecione "Open with Live Server"

## 📁 Estrutura de Arquivos

```
hamburgueria/
│
├── index.html          # Página principal
├── README.md           # Este arquivo
│
├── css/
│   └── style.css       # Estilos do site
│
├── js/
│   ├── products.js     # Dados dos produtos
│   └── script.js       # Lógica principal
│
└── images/             # Pasta para imagens (opcional)
```

## 🎨 Paleta de Cores

- **Primária:** #FF6B35 (Laranja vibrante)
- **Secundária:** #F7931E (Amarelo alaranjado)
- **Escura:** #1A1A1A (Preto)
- **Clara:** #FFFFFF (Branco)
- **Cinza:** #F5F5F5 (Cinza claro)

## 📱 Responsividade

O site é totalmente responsivo e se adapta a:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (até 767px)

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Estilização e animações
- **JavaScript (ES6+)** - Interatividade
- **Font Awesome 6.4.0** - Ícones

## ✨ Destaques Técnicos

- Código limpo e organizado
- Comentários explicativos
- Variáveis CSS para fácil customização
- Animações CSS suaves
- LocalStorage não implementado (pode ser adicionado)
- Sem dependências externas (exceto Font Awesome para ícones)

## 🔧 Customização

### Alterar Cores
Edite as variáveis CSS no arquivo `css/style.css`:
```css
:root {
    --primary-color: #FF6B35;
    --secondary-color: #F7931E;
    /* ... */
}
```

### Adicionar/Editar Produtos
Edite o array `products` no arquivo `js/products.js`:
```javascript
{
    id: 19,
    name: 'Novo Produto',
    category: 'hamburguer',
    description: 'Descrição do produto',
    price: 29.90,
    icon: '🍔'
}
```

### Categorias Disponíveis
- `hamburguer` - Hambúrgueres
- `combo` - Combos
- `acompanhamento` - Acompanhamentos
- `bebida` - Bebidas

## 📝 Notas

- As imagens dos produtos são representadas por emojis para facilitar a execução
- Para usar imagens reais, substitua os emojis por tags `<img>` no código
- Os dados de contato são fictícios
- O formulário não envia dados para servidor (apenas simulação)

## 🎯 Melhorias Futuras (Opcionais)

- Integração com backend
- Sistema de autenticação
- Pagamento online
- Integração com WhatsApp API
- Salvamento do carrinho no LocalStorage
- Sistema de avaliações
- Galeria de fotos reais

## 📄 Licença

Este é um projeto fictício para fins educacionais e demonstrativos.

---

**Desenvolvido com ❤️ para Burger House**
