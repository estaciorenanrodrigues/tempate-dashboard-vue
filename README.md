# Dashboard Vue

Um dashboard moderno construído com Vue 3, TypeScript e Tailwind CSS, baseado no projeto React original.

## 🚀 Tecnologias

- **Vue 3** - Framework JavaScript progressivo
- **TypeScript** - Superset tipado do JavaScript
- **Vite** - Build tool moderna e rápida
- **Vue Router** - Roteamento oficial do Vue
- **Pinia** - Store oficial do Vue
- **Tailwind CSS** - Framework CSS utilitário
- **ApexCharts** - Biblioteca de gráficos interativos
- **VueUse** - Coleção de composables utilitários

## 📦 Instalação

```bash
# Instalar dependências
npm install

# Executar em modo de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview
```

## 🏗️ Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── card/           # Componente de card
│   ├── graphics/       # Componentes de gráficos
│   ├── navbar/         # Barra de navegação
│   └── sidebar/        # Barra lateral
├── pages/              # Páginas da aplicação
├── router/             # Configuração de rotas
├── shared/             # Código compartilhado
│   ├── data/           # Dados mockados
│   ├── hooks/          # Composables customizados
│   ├── types/          # Definições TypeScript
│   └── utils/          # Funções utilitárias
└── theme/              # Configurações de tema
```

## 🎨 Funcionalidades

- ✅ Dashboard responsivo
- ✅ Gráficos interativos (Donut, Column, Line)
- ✅ Navegação com sidebar
- ✅ Design moderno com Tailwind CSS
- ✅ TypeScript para tipagem
- ✅ Estrutura modular e escalável

## 📊 Componentes de Gráficos

- **SimpleDonutCharts** - Gráfico de rosca para vendas por categoria
- **ColumnCharts** - Gráfico de barras para vendas mensais
- **LineCharts** - Gráfico de linha para tendências

## 🛠️ Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Gera build de produção
- `npm run preview` - Preview da build de produção
- `npm run lint` - Executa o linter

## 📱 Responsividade

O dashboard é totalmente responsivo e funciona perfeitamente em:
- Desktop
- Tablet
- Mobile

## 🎯 Próximos Passos

- [ ] Adicionar mais páginas
- [ ] Implementar autenticação
- [ ] Adicionar testes unitários
- [ ] Integrar com API real
- [ ] Adicionar mais tipos de gráficos
