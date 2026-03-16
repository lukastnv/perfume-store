# Perfume Store

Uma loja de perfumes moderna e elegante construída com Next.js, TypeScript e Tailwind CSS.

## 🚀 Tecnologias Utilizadas

- **Next.js 14** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Framework de estilização
- **Lucide React** - Ícones modernos

## 🎨 Características

- **Design Premium**: Cores preto, dourado e branco para uma aparência sofisticada
- **Layout Responsivo**: Funciona perfeitamente em todos os dispositivos
- **Navegação Intuitiva**: Menu principal com links para todas as páginas
- **Catálogo de Produtos**: Exibição elegante dos perfumes com cards interativos
- **Página de Detalhes**: Informações completas sobre cada produto
- **Integração WhatsApp**: Botões de compra diretos via WhatsApp
- **Contato Completo**: Formulário de contato e informações múltiplas
- **Seção Sobre**: História e valores da empresa

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── globals.css          # Estilos globais
│   ├── layout.tsx           # Layout principal
│   ├── page.tsx             # Página Home
│   ├── produtos/
│   │   └── page.tsx         # Catálogo de produtos
│   ├── produto/
│   │   └── [id]/
│   │       └── page.tsx     # Detalhes do produto
│   ├── sobre/
│   │   └── page.tsx         # Página Sobre
│   └── contato/
│       └── page.tsx         # Página de Contato
├── components/
│   ├── Header.tsx           # Cabeçalho do site
│   ├── Footer.tsx           # Rodapé do site
│   └── ProductCard.tsx      # Card de produto
├── lib/
│   └── data.ts              # Dados mock dos produtos
└── types/
    └── product.ts           # Tipos TypeScript
```

## 🛠️ Instalação

1. Clone o repositório:
```bash
git clone <repository-url>
cd perfume-store
```

2. Instale as dependências:
```bash
npm install
```

3. Execute o servidor de desenvolvimento:
```bash
npm run dev
```

4. Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## 📦 Build para Produção

```bash
npm run build
npm start
```

## 🎯 Funcionalidades Principais

### Página Home
- Hero section com banner atrativo
- Produtos em destaque
- Seção de benefícios
- Call-to-action para WhatsApp

### Catálogo de Produtos
- Grid responsivo de produtos
- Cards com informações essenciais
- Indicadores de estoque baixo
- Botões de detalhes e compra

### Detalhes do Produto
- Imagem em destaque
- Informações completas
- Notas olfativas
- Produtos relacionados
- Botão de compra via WhatsApp

### Página Sobre
- História da empresa
- Valores e missão
- Estatísticas e conquistas

### Página de Contato
- Informações de contato
- Formulário de contato funcional
- FAQ
- Botão WhatsApp

## 🔧 Configuração para Firebase

O projeto está preparado para integração futura com Firebase. Para configurar:

1. Crie um projeto no Firebase Console
2. Adicione as configurações no arquivo de ambiente
3. Implemente as funções de CRUD no `lib/firebase.ts`

## 🎨 Design System

### Cores
- **Primária**: Dourado (#fbbf24)
- **Secundária**: Preto (#111827)
- **Neutra**: Branco (#ffffff)

### Tipografia
- **Serif**: Playfair Display (títulos)
- **Sans**: Inter (corpo de texto)

### Componentes
- **btn-primary**: Botão primário dourado
- **btn-secondary**: Botão secundário preto
- **btn-outline**: Botão com borda

## 📱 Responsividade

O site é totalmente responsivo e se adapta a:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🚀 Deploy

O projeto pode ser deployado em:
- **Vercel** (recomendado)
- **Netlify**
- **AWS Amplify**
- Qualquer plataforma que suporte Next.js

## 📄 Licença

MIT License - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 🤝 Contribuição

Contribuições são bem-vindas! Por favor:
1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request
