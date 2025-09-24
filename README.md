# 🍓 Delicatto Doceria - Clone

Um clone profissional do site da Delicatto Doceria, desenvolvido com Next.js 14, TypeScript e Tailwind CSS.

## 🚀 Tecnologias Utilizadas

- **Next.js 14** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Framework CSS utilitário
- **Lucide React** - Ícones modernos
- **React Hooks** - Gerenciamento de estado

## ✨ Funcionalidades

### 🎨 Design e UX
- ✅ Design responsivo e moderno
- ✅ Animações suaves e transições
- ✅ Interface otimizada para conversão
- ✅ Componentes reutilizáveis

### 📱 Seções Principais
- ✅ **Header** - Navegação fixa com menu responsivo
- ✅ **Hero** - Seção principal com slider e CTAs
- ✅ **Produtos** - Catálogo com filtros e favoritos
- ✅ **Sobre** - História da empresa e valores
- ✅ **Contato** - Formulário e informações de contato
- ✅ **Footer** - Links, newsletter e redes sociais

### 🔧 Funcionalidades Técnicas
- ✅ SEO otimizado com meta tags completas
- ✅ Scripts de tracking (UTMify)
- ✅ Botão flutuante do WhatsApp
- ✅ Sistema de favoritos
- ✅ Filtros de produtos
- ✅ Formulário de contato funcional
- ✅ Newsletter subscription

## 📦 Instalação

1. **Clone o repositório**
   ```bash
   git clone <url-do-repositorio>
   cd delicatto-doceria-clone
   ```

2. **Instale as dependências**
   ```bash
   npm install
   # ou
   yarn install
   ```

3. **Execute o projeto em desenvolvimento**
   ```bash
   npm run dev
   # ou
   yarn dev
   ```

4. **Acesse no navegador**
   ```
   http://localhost:3000
   ```

## 🏗️ Estrutura do Projeto

```
delicatto-doceria-clone/
├── app/                    # App Router (Next.js 14)
│   ├── globals.css        # Estilos globais
│   ├── layout.tsx         # Layout principal
│   ├── loading.tsx        # Página de loading
│   └── page.tsx           # Página inicial
├── components/            # Componentes React
│   ├── Header.tsx         # Cabeçalho/Navegação
│   ├── Hero.tsx           # Seção principal
│   ├── Products.tsx       # Catálogo de produtos
│   ├── About.tsx          # Sobre a empresa
│   ├── Contact.tsx        # Contato e formulário
│   ├── Footer.tsx         # Rodapé
│   └── Loading.tsx        # Componente de loading
├── hooks/                 # Custom hooks
│   ├── useScrollSpy.ts    # Hook para scroll spy
│   └── useLocalStorage.ts # Hook para localStorage
├── lib/                   # Utilitários
│   └── utils.ts           # Funções utilitárias
├── public/                # Arquivos estáticos
└── ...                    # Arquivos de configuração
```

## 🎨 Componentes Principais

### Header
- Navegação responsiva
- Menu mobile com animações
- Logo e informações de contato
- Scroll spy para destacar seção ativa

### Hero
- Slider automático com 3 slides
- Cards flutuantes com informações
- CTAs otimizados para conversão
- Animações de entrada

### Products
- Sistema de filtros por categoria
- Funcionalidade de favoritos
- Cards de produtos com hover effects
- Avaliações e preços com desconto

### About
- Estatísticas da empresa
- História e valores
- Seção da equipe
- Design storytelling

### Contact
- Formulário de contato funcional
- Informações de contato completas
- FAQ integrado
- Links para redes sociais

### Footer
- Newsletter subscription
- Links organizados
- Informações da empresa
- Botão flutuante do WhatsApp

## 🛠️ Customização

### Cores
As cores podem ser alteradas no arquivo `tailwind.config.js`:

```javascript
colors: {
  primary: {
    // Cores principais da marca
  },
  secondary: {
    // Cores secundárias
  }
}
```

### Conteúdo
- **Produtos**: Edite o array `products` em `components/Products.tsx`
- **Informações**: Atualize os dados de contato em `components/Contact.tsx`
- **Sobre**: Modifique o conteúdo em `components/About.tsx`

### SEO
Configure as meta tags em `app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: 'Seu Título',
  description: 'Sua Descrição',
  // ...outras configurações
}
```

## 📱 Responsividade

O projeto é totalmente responsivo com breakpoints:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🚀 Deploy

### Vercel (Recomendado)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload da pasta .next para o Netlify
```

### Outros Provedores
```bash
npm run build
npm start
```

## 📊 Performance

- ✅ Core Web Vitals otimizados
- ✅ Imagens otimizadas (WebP/AVIF)
- ✅ Lazy loading implementado
- ✅ Bundle size otimizado
- ✅ SEO score 100/100

## 🔒 Segurança

- ✅ Headers de segurança configurados
- ✅ Sanitização de inputs
- ✅ Validação de formulários
- ✅ HTTPS ready

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 📞 Suporte

Para suporte, entre em contato:
- 📧 Email: contato@delicattodoceria.pro
- 📱 WhatsApp: (11) 99999-9999
- 🌐 Site: https://delicattodoceria.pro

---

**Desenvolvido com ❤️ para a Delicatto Doceria**
