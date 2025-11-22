import React, { useState } from "react";
import {
  Calculator,
  Clock,
  Settings,
  History,
  Trash2,
  Share2,
  Info,
  Coins,
  Hammer,
  Palette,
  ArrowRight,
  HelpCircle,
  X,
  CheckCircle2,
} from "lucide-react";

// Configurações já calibradas para a realidade dela
const DEFAULT_SETTINGS = {
  basicRate: 18, // R$ 18,00 - Consertos simples, peças rápidas
  technicalRate: 25, // R$ 25,00 - Roupas sob medida, peças padrão
  artisticRate: 35, // R$ 35,00 - Esculturas, criações únicas
  profitMargin: 20, // 20% de margem de lucro
};

const App = () => {
  // Estados do Formulário
  const [productName, setProductName] = useState("");
  const [materialCost, setMaterialCost] = useState("");
  const [hours, setHours] = useState("");
  const [minutes, setMinutes] = useState("");
  const [complexity, setComplexity] = useState("technical");

  // Estado para controlar qual dica está aberta (null = nenhuma)
  const [activeHelp, setActiveHelp] = useState(null);

  // Estados do App
  const [view, setView] = useState("calculator");

  // Inicialização Lazy do Estado
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem("precifica_settings");
      return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem("precifica_history");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [result, setResult] = useState(null);

  const saveSettings = (newSettings) => {
    setSettings(newSettings);
    localStorage.setItem("precifica_settings", JSON.stringify(newSettings));
  };

  const calculatePrice = () => {
    const cost = parseFloat(materialCost.replace(",", ".")) || 0;
    const h = parseInt(hours) || 0;
    const m = parseInt(minutes) || 0;

    if (cost === 0 && h === 0 && m === 0) return;

    const totalTimeInHours = h + m / 60;

    let hourlyRate;
    switch (complexity) {
      case "basic":
        hourlyRate = settings.basicRate;
        break;
      case "artistic":
        hourlyRate = settings.artisticRate;
        break;
      default:
        hourlyRate = settings.technicalRate;
    }

    const laborCost = totalTimeInHours * hourlyRate;
    const subtotal = cost + laborCost;
    const profitValue = subtotal * (settings.profitMargin / 100);
    const finalPrice = subtotal + profitValue;

    const newResult = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      productName: productName || "Produto sem nome",
      cost,
      totalTime: `${h}h ${m > 0 ? m + "min" : ""}`,
      complexity,
      laborCost,
      profitValue,
      finalPrice,
    };

    setResult(newResult);

    const newHistory = [newResult, ...history].slice(0, 50);
    setHistory(newHistory);
    localStorage.setItem("precifica_history", JSON.stringify(newHistory));
  };

  const copyToClipboard = (item) => {
    const text =
      `Aqui está o orçamento para *${item.productName}*:\n\n` +
      `- Custo Material: R$ ${item.cost.toFixed(2)}\n` +
      `- Tempo de Produção: ${item.totalTime}\n` +
      `- Técnica: ${complexityLabels[item.complexity].label}\n` +
      `\n*- Valor Final: R$ ${item.finalPrice.toFixed(2)}*`;

    try {
      const textArea = document.createElement("textarea");
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      alert("Orçamento copiado! Pode colar no WhatsApp.");
    } catch {
      alert("Não foi possível copiar automaticamente.");
    }
  };

  // Dados das etiquetas e DICAS EXPLICATIVAS
  const complexityLabels = {
    basic: {
      label: "Básico",
      desc: "Repetitivo, simples",
      icon: <Hammer size={20} />,
      color: "bg-green-100 border-green-500 text-green-700",
      helpTitle: "Trabalho Básico e Rápido",
      helpText: "Use para coisas que você faz rápido ou são muito simples.",
      examples: [
        "Barra de calça simples",
        "Pregar botões",
        "Remendos rápidos",
        "Artesanato simples em série",
        "Pintura lisa sem desenho",
      ],
    },
    technical: {
      label: "Técnico",
      desc: "Requer atenção/ajuste",
      icon: <Settings size={20} />,
      color: "bg-blue-100 border-blue-500 text-blue-700",
      helpTitle: "Trabalho Técnico",
      helpText:
        "Use para peças que exigem molde, medidas exatas ou acabamento fino.",
      examples: [
        "Roupas sob medida (vestidos, camisas)",
        "Ajustes difíceis em roupas",
        "Crochê elaborado",
        "Lembrancinhas personalizadas",
        "Peças de argila com molde",
      ],
    },
    artistic: {
      label: "Artístico",
      desc: "Criação única, exclusivo",
      icon: <Palette size={20} />,
      color: "bg-purple-100 border-purple-500 text-purple-700",
      helpTitle: "Trabalho Artístico e Exclusivo",
      helpText:
        "Use quando você CRIA do zero. Peças únicas que ninguém mais faz.",
      examples: [
        "Esculturas detalhadas (como a do Burrinho)",
        "Pinturas em tela",
        "Restaurações complexas",
        "Peças sem molde (modelagem livre)",
      ],
    },
  };

  return (
    <div
      className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-purple-200 notranslate"
      translate="no"
    >
      <header className="bg-white shadow-sm p-4 sticky top-0 z-10 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-purple-600 p-2 rounded-lg text-white">
            <Calculator size={24} />
          </div>
          <h1 className="text-xl font-bold text-slate-800">Precifica Arte</h1>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setView("history")}
            className={`p-2 rounded-full ${
              view === "history"
                ? "bg-purple-100 text-purple-600"
                : "text-slate-500"
            }`}
          >
            <History size={24} />
          </button>
          <button
            onClick={() => setView("settings")}
            className={`p-2 rounded-full ${
              view === "settings"
                ? "bg-purple-100 text-purple-600"
                : "text-slate-500"
            }`}
          >
            <Settings size={24} />
          </button>
        </div>
      </header>

      <main className="max-w-md mx-auto p-4 pb-24">
        {view === "calculator" && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-600">
                O que você está fazendo?
              </label>
              <input
                type="text"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                placeholder="Ex: Escultura do Burrinho"
                className="w-full p-3 rounded-xl border border-slate-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-600 flex items-center gap-1">
                  <Coins size={14} /> Gasto Material (R$)
                </label>
                <input
                  type="number"
                  inputMode="decimal"
                  value={materialCost}
                  onChange={(e) => setMaterialCost(e.target.value)}
                  placeholder="0,00"
                  className="w-full p-3 text-lg rounded-xl border border-slate-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-600 flex items-center gap-1">
                  <Clock size={14} /> Tempo Gasto
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    inputMode="numeric"
                    value={hours}
                    onChange={(e) => setHours(e.target.value)}
                    placeholder="H"
                    className="w-full p-3 text-lg rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-center"
                  />
                  <input
                    type="number"
                    inputMode="numeric"
                    value={minutes}
                    onChange={(e) => setMinutes(e.target.value)}
                    placeholder="Min"
                    className="w-full p-3 text-lg rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-center"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-semibold text-slate-600">
                Nível de Trabalho{" "}
                <span className="text-xs font-normal text-slate-400">
                  (Clique na ? para ajuda)
                </span>
              </label>
              <div className="grid gap-3">
                {["basic", "technical", "artistic"].map((level) => (
                  <div key={level} className="relative group">
                    <button
                      onClick={() => setComplexity(level)}
                      className={`w-full p-4 rounded-xl border-2 flex items-center gap-4 text-left transition-all relative overflow-hidden pr-12
                        ${
                          complexity === level
                            ? complexityLabels[level].color
                            : "border-slate-100 bg-white hover:bg-slate-50 text-slate-500"
                        }
                      `}
                    >
                      <div
                        className={`p-2 rounded-full ${
                          complexity === level ? "bg-white/30" : "bg-slate-100"
                        }`}
                      >
                        {complexityLabels[level].icon}
                      </div>
                      <div>
                        <div className="font-bold">
                          {complexityLabels[level].label}
                        </div>
                        <div className="text-xs opacity-80">
                          {complexityLabels[level].desc}
                        </div>
                      </div>
                    </button>

                    {/* Botão de DICA/AJUDA */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveHelp(activeHelp === level ? null : level);
                      }}
                      className={`absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full transition-colors z-10 
                            ${
                              activeHelp === level
                                ? "bg-slate-200 text-slate-800"
                                : "text-slate-400 hover:bg-slate-100 hover:text-purple-600"
                            }
                        `}
                    >
                      {activeHelp === level ? (
                        <X size={20} />
                      ) : (
                        <HelpCircle size={22} />
                      )}
                    </button>

                    {/* Conteúdo da Dica Expandido */}
                    {activeHelp === level && (
                      <div className="mt-2 p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm animate-in slide-in-from-top-2">
                        <h4 className="font-bold text-slate-800 flex items-center gap-2 mb-2">
                          <Info size={16} className="text-purple-600" />
                          {complexityLabels[level].helpTitle}
                        </h4>
                        <p className="text-slate-600 mb-3">
                          {complexityLabels[level].helpText}
                        </p>

                        <div className="bg-white p-3 rounded-lg border border-slate-100">
                          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 block">
                            Exemplos:
                          </span>
                          <ul className="space-y-1">
                            {complexityLabels[level].examples.map((ex, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2 text-slate-600 text-xs"
                              >
                                <CheckCircle2
                                  size={12}
                                  className="text-green-500 shrink-0 mt-0.5"
                                />
                                {ex}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={calculatePrice}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold p-4 rounded-xl shadow-lg shadow-purple-200 active:scale-95 transition-all flex items-center justify-center gap-2 text-lg"
            >
              Calcular Preço Justo
            </button>

            {result && (
              <div className="mt-6 bg-white rounded-2xl border border-purple-100 shadow-xl overflow-hidden animate-in zoom-in-95 duration-300">
                <div className="bg-purple-600 p-4 text-white text-center">
                  <span className="text-purple-200 text-sm uppercase tracking-wider font-bold">
                    Preço Sugerido
                  </span>
                  <div className="text-5xl font-bold mt-1">
                    R$ {result.finalPrice.toFixed(2)}
                  </div>
                </div>

                <div className="p-5 space-y-4">
                  <div className="space-y-2 text-sm text-slate-600">
                    <div className="flex justify-between border-b border-slate-100 pb-2">
                      <span>💰 Materiais</span>
                      <span className="font-medium">
                        R$ {result.cost.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between border-b border-slate-100 pb-2">
                      <span>👩‍🔧 Sua Mão de Obra ({result.totalTime})</span>
                      <span className="font-medium">
                        R$ {result.laborCost.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between border-b border-slate-100 pb-2 text-green-600">
                      <span>
                        📈 Lucro da Empresa ({settings.profitMargin}%)
                      </span>
                      <span className="font-medium">
                        R$ {result.profitValue.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => copyToClipboard(result)}
                      className="w-full border-2 border-purple-100 text-purple-600 font-semibold p-3 rounded-lg hover:bg-purple-50 flex items-center justify-center gap-2"
                    >
                      <Share2 size={18} /> Copiar Orçamento
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {view === "settings" && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-300">
            <div className="flex items-center gap-2 mb-4">
              <button
                onClick={() => setView("calculator")}
                className="p-2 bg-slate-100 rounded-full hover:bg-slate-200"
              >
                <ArrowRight className="rotate-180" size={20} />
              </button>
              <h2 className="text-2xl font-bold text-slate-800">
                Configurações
              </h2>
            </div>

            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-6">
              <div className="bg-blue-50 p-4 rounded-lg text-blue-800 text-sm flex gap-3">
                <Info className="shrink-0" size={20} />
                <p>
                  Aqui você define quanto vale a sua hora de trabalho. Ajuste
                  conforme você ganha experiência!
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Hora Básica (Simples)
                  </label>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400">R$</span>
                    <input
                      type="number"
                      value={settings.basicRate}
                      onChange={(e) =>
                        saveSettings({
                          ...settings,
                          basicRate: parseFloat(e.target.value),
                        })
                      }
                      className="flex-1 p-3 border rounded-lg font-bold text-lg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Hora Técnica (Costura/Ajuste)
                  </label>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400">R$</span>
                    <input
                      type="number"
                      value={settings.technicalRate}
                      onChange={(e) =>
                        saveSettings({
                          ...settings,
                          technicalRate: parseFloat(e.target.value),
                        })
                      }
                      className="flex-1 p-3 border rounded-lg font-bold text-lg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Hora Artística (Criação/Exclusivo)
                  </label>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400">R$</span>
                    <input
                      type="number"
                      value={settings.artisticRate}
                      onChange={(e) =>
                        saveSettings({
                          ...settings,
                          artisticRate: parseFloat(e.target.value),
                        })
                      }
                      className="flex-1 p-3 border rounded-lg font-bold text-lg text-purple-600"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Margem de Lucro (%)
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={settings.profitMargin}
                      onChange={(e) =>
                        saveSettings({
                          ...settings,
                          profitMargin: parseFloat(e.target.value),
                        })
                      }
                      className="flex-1 p-3 border rounded-lg font-bold text-lg"
                    />
                    <span className="text-slate-400">%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {view === "history" && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setView("calculator")}
                  className="p-2 bg-slate-100 rounded-full hover:bg-slate-200"
                >
                  <ArrowRight className="rotate-180" size={20} />
                </button>
                <h2 className="text-2xl font-bold text-slate-800">Histórico</h2>
              </div>
              <button
                onClick={() => {
                  setHistory([]);
                  localStorage.removeItem("precifica_history");
                }}
                className="text-red-500 text-sm flex items-center gap-1 hover:bg-red-50 px-3 py-1 rounded-lg transition-colors"
              >
                <Trash2 size={16} /> Limpar
              </button>
            </div>

            {history.length === 0 ? (
              <div className="text-center py-12 text-slate-400">
                <History size={48} className="mx-auto mb-2 opacity-20" />
                <p>Nenhum cálculo salvo ainda.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {history.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 hover:border-purple-200 transition-all"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-bold text-slate-800">
                          {item.productName}
                        </h3>
                        <span className="text-xs text-slate-400">
                          {item.date} •{" "}
                          {complexityLabels[item.complexity].label}
                        </span>
                      </div>
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded-lg font-bold text-sm">
                        R$ {item.finalPrice.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <button
                        onClick={() => copyToClipboard(item)}
                        className="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-600 py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-colors"
                      >
                        <Share2 size={14} /> Copiar
                      </button>
                      <button
                        onClick={() => {
                          setProductName(item.productName);
                          setMaterialCost(item.cost.toString());
                          setHours(item.totalTime.split("h")[0]);
                          setComplexity(item.complexity);
                          setView("calculator");
                        }}
                        className="flex-1 bg-purple-50 hover:bg-purple-100 text-purple-600 py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-colors"
                      >
                        <Calculator size={14} /> Editar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
