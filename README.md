# Precifica Arte - Sistema de Precificação para Artesãos

## 📋 Índice

- [Visão Geral](#visão-geral)
- [Funcionalidades](#funcionalidades)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Instalação e Uso](#instalação-e-uso)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Configurações e Personalização](#configurações-e-personalização)
- [Armazenamento de Dados](#armazenamento-de-dados)
- [Componentes e Interface](#componentes-e-interface)
- [Métodos de Cálculo](#métodos-de-cálculo)

## 🎯 Visão Geral

**Precifica Arte** é uma aplicação web desenvolvida em React para auxiliar artesãos e criadores a calcular preços justos para seus trabalhos. A ferramenta considera múltiplos fatores como custos de materiais, tempo de produção, complexidade do trabalho e margem de lucro para fornecer uma precificação precisa e profissional.

## ✨ Funcionalidades

### Calculadora Inteligente

- **Cálculo de custos materiais** com entrada formatada
- **Controle de tempo de produção** em horas e minutos
- **Seleção de nível de complexidade** com três categorias distintas
- **Cálculo automático** de mão de obra e margem de lucro

### Sistema de Níveis de Trabalho

- **Básico/Repetitivo**: Trabalhos simples e padronizados
- **Técnico/Customizado**: Projetos que requerem ajustes e atenção especial
- **Artístico/Exclusivo**: Criações únicas e personalizadas

### Gerenciamento de Histórico

- **Armazenamento local** dos últimos 50 cálculos
- **Recuperação rápida** de orçamentos anteriores
- **Função de edição** para reutilizar cálculos passados

### Personalização Avançada

- **Configurações flexíveis** de valores horários por categoria
- **Ajuste de margem de lucro** para reinvestimento
- **Persistência automática** das preferências

## 🛠 Tecnologias Utilizadas

- **React 18** - Biblioteca principal para interface
- **Lucide React** - Conjunto de ícones modernos
- **Tailwind CSS** - Framework CSS para estilização
- **Local Storage API** - Persistência de dados local
- **Hooks do React** - Gerenciamento de estado e efeitos

## 🚀 Instalação e Uso

### Pré-requisitos

- Node.js 16 ou superior
- npm ou yarn

### Instalação

```bash
# Clone o repositório
git clone [url-do-repositorio]

# Instale as dependências
npm install

# Execute em modo de desenvolvimento
npm start

# Construa para produção
npm run build
```

### Estados Principais

```javascript
// Estados do formulário
const [productName, setProductName] = useState("");
const [materialCost, setMaterialCost] = useState("");
const [hours, setHours] = useState("");
const [minutes, setMinutes] = useState("");
const [complexity, setComplexity] = useState("technical");

// Estados da aplicação
const [view, setView] = useState("calculator");
const [settings, setSettings] = useState(initialSettings);
const [history, setHistory] = useState([]);
const [result, setResult] = useState(null);
```

## ⚙️ Configurações e Personalização

### Configurações Padrão

```javascript
const DEFAULT_SETTINGS = {
  basicRate: 25, // Valor hora para trabalhos básicos
  technicalRate: 35, // Valor hora para trabalhos técnicos
  artisticRate: 50, // Valor hora para trabalhos artísticos
  profitMargin: 20, // Percentual de margem de lucro
};
```

### Níveis de Complexidade

Cada nível possui características específicas e valores horários diferenciados:

- **Básico**: Trabalhos repetitivos e simples
- **Técnico**: Requer atenção especial e ajustes
- **Artístico**: Criações únicas e exclusivas

## 💾 Armazenamento de Dados

### Persistência Local

A aplicação utiliza localStorage para manter:

- Configurações personalizadas do usuário
- Histórico de cálculos (últimos 50 registros)

### Inicialização Lazy

```javascript
const [settings, setSettings] = useState(() => {
  try {
    const saved = localStorage.getItem("precifica_settings");
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
});
```

## 🎨 Componentes e Interface

### Navegação Principal

- **Calculadora**: Visualização padrão para cálculos
- **Histórico**: Lista de orçamentos anteriores
- **Configurações**: Personalização de valores e margens

### Design System

- **Cores**: Esquema de cores baseado em purple para ações primárias
- **Tipografia**: Fontes sans-serif para melhor legibilidade
- **Animações**: Transições suaves entre views
- **Responsividade**: Layout adaptável para dispositivos móveis

## 📊 Métodos de Cálculo

### Fórmula de Precificação

```javascript
const calculatePrice = () => {
  const cost = parseFloat(materialCost.replace(",", ".")) || 0;
  const totalTimeInHours =
    (parseInt(hours) || 0) + (parseInt(minutes) || 0) / 60;
  const hourlyRate = settings[`${complexity}Rate`];

  const laborCost = totalTimeInHours * hourlyRate;
  const subtotal = cost + laborCost;
  const profitValue = subtotal * (settings.profitMargin / 100);
  const finalPrice = subtotal + profitValue;
};
```

### Componentes de Resultado

O cálculo gera um breakdown detalhado incluindo:

- Custo total de materiais
- Valor da mão de obra baseado no tempo
- Margem de lucro aplicada
- Preço final sugerido

## 🔄 Fluxo de Trabalho

1. **Entrada de Dados**: Usuário informa produto, custos e tempo
2. **Seleção de Complexidade**: Escolha do nível de trabalho
3. **Cálculo Automático**: Sistema processa todas as variáveis
4. **Apresentação de Resultado**: Exibição detalhada do preço
5. **Compartilhamento**: Opção de copiar orçamento para WhatsApp
6. **Armazenamento**: Salva automaticamente no histórico

## 🎯 Casos de Uso

### Para Artesãos Independentes

- Precificação consistente para diferentes tipos de trabalho
- Controle de custos e tempo de produção
- Histórico para análise de rentabilidade

### Para Pequenas Empresas

- Padronização de preços entre diferentes artesãos
- Cálculo de margens para sustentabilidade do negócio
- Orçamentos profissionais para clientes

## 📈 Benefícios

- **Transparência**: Cliente entende a composição do preço
- **Justiça**: Artesão recebe valor adequado pelo trabalho
- **Profissionalismo**: Apresentação organizada dos orçamentos
- **Eficiência**: Agilidade no processo de precificação

---

**Precifica Arte** - Valorize seu trabalho com precificação justa e profissional.
