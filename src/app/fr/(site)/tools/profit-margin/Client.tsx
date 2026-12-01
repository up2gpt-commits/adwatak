"use client";
import { useState } from "react";
import StructuredData, { howToSchema, speakableSchema, toolSchema, faqSchema, breadcrumbSchema } from "../../../../components/StructuredData";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";
import FAQSection from "../../../../components/FAQSection";
import RelatedTools from "../../../../components/RelatedTools";
import SEOContent from "../../../../components/SEOContent";

const faqs = [
  {
    "question": "Marge brute vs marge nette ?",
    "answer": "La marge brute ne tient compte que du coût direct des marchandises. La marge nette déduit tout — charges, marketing, impôts. Un café peut afficher 70 % de marge brute sur le café mais seulement 10 % de marge nette après loyer et personnel. Les deux sont essentielles pour des décisions différentes."
  },
  {
    "question": "Qu'est-ce qu'une bonne marge bénéficiaire ?",
    "answer": "Cela dépend du secteur : restaurants 3-9 %, logiciels 15-25 %, commerce de détail 2-5 %, conseil 20-40 %, fabrication 5-15 %. Une marge nette de 5 % est solide pour l'épicerie mais insuffisante pour le conseil. Comparez-vous aux normes de votre secteur spécifique."
  },
  {
    "question": "Taux de marque vs marge — quelle est la différence ?",
    "answer": "Majoration = bénéfice / coût × 100. Marge = bénéfice / prix × 100. Coût de $60, prix de $100 : majoration = 66,7 %, marge = 40 %. Pour viser une marge de 40 %, il faut majorer de 66,7 % — et non de 40 %. C'est l'erreur de tarification la plus fréquente."
  },
  {
    "question": "Comment calculer le prix de vente à partir de la marge ?",
    "answer": "Prix de vente = Coût ÷ (1 - Marge souhaitée). Exemple : coût = $60, marge souhaitée = 40 %. Prix = $60 ÷ 0.6 = $100. Pour une marge de 50 % : $60 ÷ 0.5 = $120. Calculez toujours la marge ainsi, et non en ajoutant un pourcentage au coût."
  },
  {
    "question": "Comment calculer le coût à partir du prix et de la marge ?",
    "answer": "Coût = Prix × (1 - Marge). Exemple : vente à $100, marge de 40 %. Coût max = $100 × 0.6 = $60. Si votre coût dépasse $60, vous ne pouvez pas atteindre 40 % de marge à $100. Soit augmentez le prix, soit réduisez les coûts."
  },
  {
    "question": "Qu'est-ce qu'une marge bénéficiaire saine pour une startup ?",
    "answer": "Pour les startups SaaS, une marge nette de 20-40 % à l'échelle est excellente. En phase précoce : visez des marges brutes de 60-80 % (fréquent en SaaS). Si la marge brute passe sous 50 %, votre modèle de tarification ou votre structure de coûts mérite un examen sérieux avant tout passage à l'échelle."
  },
  {
    "question": "Comment calculer le point mort ?",
    "answer": "Break-Even = Fixed Costs ÷ Contribution Margin per Unit. Contribution Margin = Price - Variable Cost per Unit. Example: fixed costs $10,000, price $100, variable cost $60 → CM = $40 → BE = 250 units. Every sale after 250 = pure profit."
  },
  {
    "question": "Quelle est la différence entre la marge brute et la marge sur coût variable ?",
    "answer": "Marge brute = (Chiffre d'affaires - COGS) ÷ Chiffre d'affaires. Marge de contribution = (Chiffre d'affaires - Coûts variables) ÷ Chiffre d'affaires. Le COGS ne représente que le coût du produit. La marge de contribution inclut TOUS les coûts variables (produit + commissions + emballage + livraison). La marge de contribution est plus utile pour les décisions tarifaires."
  },
  {
    "question": "Une marge bénéficiaire de 50 % est-elle bonne ?",
    "answer": "Une marge brute de 50 % est excellente dans la plupart des secteurs. Mais souvenez-vous : sur ces 50 %, vous déduisez loyer 10 %, salaires 15 %, marketing 5 %, charges 2 % → bénéfice net ≈ 18 % seulement. La marge brute n'est PAS le bénéfice net. Pensez toujours en marge nette pour la santé de votre entreprise."
  },
  {
    "question": "Comment puis-je améliorer ma marge bénéficiaire ?",
    "answer": "1) Négociez avec vos fournisseurs pour réduire vos coûts. 2) Augmentez vos prix progressivement. 3) Réduisez les pertes de stock. 4) Vendez des produits à haute marge aux côtés de ceux à faible marge. 5) Proposez des packs plutôt que des remises individuelles. 6) Automatisez les processus pour réduire les coûts opérationnels. 7) Misez sur les clients récurrents — leur coût d'acquisition est moindre."
  },
  {
    "question": "La marge bénéficiaire peut-elle dépasser 100 % ?",
    "answer": "La marge bénéficiaire (marge %) ne peut JAMAIS dépasser 100 %, car c'est le profit ÷ le prix. Le profit ne peut pas être supérieur au prix. En revanche, la majoration PEUT dépasser 100 %. Exemple : coût $10, prix $100 → marge = 90 %, majoration = 900 %. Ne confondez pas les deux !"
  },
  {
    "question": "Qu'est-ce qu'une bonne marge bénéficiaire pour le commerce électronique ?",
    "answer": "Le e-commerce atteint en moyenne une marge nette de 10-20 %. Les meilleurs performent entre 25 et 40 %. Les défis : publicités (10-30 % du CA), livraison (5-15 %), retours (5-20 %), traitement des paiements (2-3 %). Pour dégager 15 % nets, il faut au moins 45 % de marge brute. Utilisez cette calculatrice pour partir à rebours de votre marge nette cible."
  }
];

const relatedTools = [
  { title: "VAT Calculator", icon: "🏛️", href: "/fr/tools/vat-calculator" },
  { title: "Calculateur de prêt", icon: "💰", href: "/fr/tools/loan-calculator" },
  { title: "Convertisseur de Devises", icon: "💱", href: "/fr/tools/currency-converter" },
  { title: "Salary Calculator", icon: "💵", href: "/fr/tools/salary-calculator" },
  { title: "Intérêts Composés", icon: "📊", href: "/fr/tools/compound-interest" },
  { title: "Générateur de Factures", icon: "🧾", href: "/fr/tools/invoice-generator" },
];

const seoContent = [
  "Le Profit Margin Calculator est un outil indispensable pour les dirigeants d'entreprise, les entrepreneurs et les vendeurs e-commerce. Calculez la marge bénéficiaire, la majoration, le prix de vente ou le coût en un instant — saisissez deux valeurs et obtenez le reste automatiquement.",
  "Comprendre la différence entre marge et majoration est essentiel pour la fixation des prix. La marge indique quelle part de chaque vente est profit. La majoration dit combien vous avez ajouté au-dessus du coût. Confondre les deux est l'erreur de tarification la plus courante en entreprise.",
  "Exemple : vous achetez un produit à $60 et le vendez à $100. Bénéfice = $40. Marge = 40 ÷ 100 × 100 = 40 %. Majoration = 40 ÷ 60 × 100 = 66,7 %. Si vous dites « ajouter 40 % au coût », c'est une majoration, et cela ne vous donne que 28,6 % de marge. Utilisez ce calculateur pour éviter le piège majoration-marge.",
  "Pourquoi la marge varie-t-elle selon le secteur ? Les supermarchés opèrent avec une marge nette de 1-3 % car ils vendent en très gros volumes. Les bijouteries fonctionnent sur 20-40 % car les ventes sont moins fréquentes. Les entreprises logicielles atteignent 20-40 % car les coûts marginaux sont quasi nuls. Connaître la norme de votre secteur vous aide à fixer des objectifs réalistes.",
  "Ce calculateur de marge bénéficiaire prend en charge trois méthodes : (A) À partir du coût et du prix de vente → obtenir marge et majoration. (B) À partir du coût et de la marge souhaitée → obtenir le prix de vente. (C) À partir du prix de vente et de la marge souhaitée → obtenir le coût maximal acceptable. Parfait pour fixer les prix et gérer les coûts.",
  "Astuce : Ne confondez pas la marge brute et le bénéfice net. La marge brute ne déduit que le coût du produit. Le bénéfice net déduit tout : loyer, salaires, marketing, charges, entretien. Utilisez cette calculatrice pour fixer vos prix initiaux, puis intégrez tous les autres coûts pour obtenir le bénéfice net réel."
];

interface Scenario { name: string; cost: number; price: number; margin: number; markup: number; profit: number }

export default function Client() {
  const [cost, setCost] = useState("");
  const [price, setPrice] = useState("");
  const [margin, setMargin] = useState("");
  const [result, setResult] = useState<{
    margin: number; markup: number; profit: number; price: number; cost: number
  } | null>(null);
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [showWhatIf, setShowWhatIf] = useState(false);

  const calculate = () => {
    const c = parseFloat(cost);
    const p = parseFloat(price);
    const m = parseFloat(margin);
    if (c > 0 && p > 0) {
      const res = { margin: ((p - c) / p * 100), markup: ((p - c) / c * 100), profit: p - c, price: p, cost: c };
      setResult(res);
      return;
    }
    if (c > 0 && m > 0 && m < 100) {
      const calcPrice = c / (1 - m / 100);
      setResult({ margin: m, markup: (calcPrice - c) / c * 100, profit: calcPrice - c, price: calcPrice, cost: c });
      return;
    }
    if (p > 0 && m > 0 && m < 100) {
      const calcCost = p * (1 - m / 100);
      setResult({ margin: m, markup: (p - calcCost) / calcCost * 100, profit: p - calcCost, price: p, cost: calcCost });
    }
  };

  const saveScenario = () => {
    if (!result) return;
    const count = scenarios.length;
    const label = `Product ${count + 1}`;
    setScenarios([...scenarios, { name: label, ...result }]);
  };

  const removeScenario = (idx: number) => {
    setScenarios(scenarios.filter((_, i) => i !== idx));
  };

  const clearAll = () => {
    setScenarios([]);
  };

  const whatIfData = result ? [-20, -15, -10, -5, 0, 5, 10, 15, 20].map(pct => {
    const newPrice = result.price * (1 + pct / 100);
    const newProfit = newPrice - result.cost;
    return { change: pct, price: newPrice, profit: newProfit, margin: (newProfit / newPrice * 100), markup: (newProfit / result.cost * 100) };
  }) : [];

  const inputStyle = "w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 transition-all";
  const labelStyle = "block text-sm font-semibold text-gray-700 mb-1.5";
  const cardStyle = "bg-white/80 backdrop-blur-sm rounded-2xl border border-white/30 shadow-lg p-6 mb-5";
  const gradientBtn = "bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-bold p-3.5 rounded-xl border-none text-lg w-full cursor-pointer hover:from-indigo-700 hover:to-blue-700 transition-all shadow-md hover:shadow-lg active:scale-[0.98]";
  const resultCardStyle = "bg-gradient-to-br from-white/90 to-white/70 backdrop-blur-sm rounded-xl p-5 text-center border border-white/40 shadow-sm";

  return (
    <div className="max-w-[760px] mx-auto">
      <StructuredData data={toolSchema("Profit Margin Calculator", "En ligne Profit Margin Calculator  - outil gratuit", "https://adwatak.cloud/fr/tools/profit-margin", "fr", "Utility")} />
      <StructuredData data={faqSchema(faqs)} />
      <StructuredData data={breadcrumbSchema([{ name: "Accueil", url: "https://adwatak.cloud/fr" }, { name: "Calculateurs Financiers", url: "https://adwatak.cloud/fr/category/calculators" }, { name: "Marge Bénéficiaire", url: "https://adwatak.cloud/fr/tools/profit-margin" }])} />
      <StructuredData data={howToSchema("How to use the Profit Margin Calculator", "Outil gratuit en ligne. Fonctionne dans votre navigateur. Aucune inscription requise.", [{ name: "Ouvrir l'outil", text: "Navigate to the Profit Margin Calculator on Adwatak" }, { name: "Entrez vos données", text: "Fill in cost, price, or desired margin (any 2 values)" }, { name: "Click Calculate", text: "Press the calculate button to get results instantly" }, { name: "Save scenarios", text: "Compare multiple products using the Scenario feature" }], "moins d'une minute", "fr")} />
      <StructuredData data={speakableSchema(["h1", "h2", "main"])} />
      <Breadcrumb lang="fr" category="Calculatrices Financières" categorySlug="calculatrices" toolName="Calculateur de marge bénéficiaire" />

      {/* Main Calculator Card */}
      <div className={cardStyle}>
        <h1 className="text-2xl font-extrabold mb-1">📈 Calculateur de Marge Bénéficiaire</h1>
        <p className="text-sm text-gray-500 mb-6">Calculez la marge bénéficiaire, le coût et le prix de vente</p>

        {[
          { label: "Coût ($)", value: cost, set: setCost, placeholder: "60", step: "any" },
          { label: "Prix de Vente ($) — optionnel", value: price, set: setPrice, placeholder: "100", step: "any" },
          { label: "Marge Souhaitée (%) — optionnel", value: margin, set: setMargin, placeholder: "40", step: "any" },
        ].map((f, i) => (
          <div key={i} className="mb-4">
            <label className={labelStyle}>{f.label}</label>
            <input type="number" value={f.value} onChange={(e) => f.set(e.target.value)}
              step={f.step} className={inputStyle} placeholder={f.placeholder} />
          </div>
        ))}

        <p className="text-xs text-gray-400 mb-3">Enter any 2 values — the rest will be calculated automatically</p>
        <button onClick={calculate} className={gradientBtn}>
          <span className="inline-flex items-center gap-2">🧮 Calculate</span>
        </button>
      </div>

      {/* Results Section */}
      {result && (
        <>
          {/* KPI Cards */}
          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className={resultCardStyle}>
              <p className="text-xs text-indigo-500 mb-1 font-medium">Profit Margin</p>
              <p className="text-2xl font-extrabold text-indigo-600">{result.margin.toFixed(2)}%</p>
            </div>
            <div className={resultCardStyle}>
              <p className="text-xs text-emerald-500 mb-1 font-medium">Markup</p>
              <p className="text-2xl font-extrabold text-emerald-600">{result.markup.toFixed(2)}%</p>
            </div>
            <div className={resultCardStyle}>
              <p className="text-xs text-amber-500 mb-1 font-medium">Net Profit</p>
              <p className="text-2xl font-extrabold text-amber-600">${result.profit.toFixed(2)}</p>
            </div>
          </div>

          {/* Visual Stacked Bar Chart */}
          <div className={cardStyle}>
            <h3 className="text-sm font-bold text-gray-700 mb-3">📊 Cost vs Profit Breakdown</h3>
            {(() => {
              const total = result.cost + result.profit;
              const costPct = (result.cost / total * 100);
              const profitPct = (result.profit / total * 100);
              return (
                <>
                  <div className="h-10 rounded-xl overflow-hidden flex mb-2 shadow-inner">
                    <div className="bg-gradient-to-r from-gray-300 to-gray-400 flex items-center justify-center text-xs font-bold text-gray-700 transition-all duration-300"
                      style={{ width: `${costPct}%` }}>
                      {costPct >= 12 ? `Cost ${costPct.toFixed(1)}%` : ""}
                    </div>
                    <div className="bg-gradient-to-r from-emerald-400 to-emerald-500 flex items-center justify-center text-xs font-bold text-white transition-all duration-300"
                      style={{ width: `${profitPct}%` }}>
                      {profitPct >= 12 ? `Profit ${profitPct.toFixed(1)}%` : ""}
                    </div>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>🔵 Cost: ${result.cost.toFixed(2)}</span>
                    <span>🟢 Profit: ${result.profit.toFixed(2)}</span>
                    <span>💰 Total: ${total.toFixed(2)}</span>
                  </div>
                </>
              );
            })()}
          </div>

          {/* What-If Analysis */}
          <div className={cardStyle}>
            <button onClick={() => setShowWhatIf(!showWhatIf)}
              className="flex items-center justify-between w-full">
              <h3 className="text-sm font-bold text-gray-700">🔮 What-If Analysis — Price Sensitivity</h3>
              <span className={`text-gray-400 text-lg transition-transform ${showWhatIf ? 'rotate-180' : ''}`}>▾</span>
            </button>
            {showWhatIf && (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="p-2.5 text-left text-gray-600 font-semibold">Price Δ</th>
                      <th className="p-2.5 text-left text-gray-600 font-semibold">Price</th>
                      <th className="p-2.5 text-left text-gray-600 font-semibold">Profit</th>
                      <th className="p-2.5 text-left text-gray-600 font-semibold">Margin</th>
                      <th className="p-2.5 text-left text-gray-600 font-semibold">Markup</th>
                    </tr>
                  </thead>
                  <tbody>
                    {whatIfData.map((row, i) => (
                      <tr key={i} className={`border-b border-gray-100 hover:bg-indigo-50/50 transition-colors ${row.change === 0 ? 'bg-indigo-50 font-bold' : ''}`}>
                        <td className={`p-2.5 ${row.change > 0 ? 'text-emerald-600' : row.change < 0 ? 'text-red-500' : 'text-indigo-600'}`}>
                          {row.change > 0 ? `+${row.change}%` : `${row.change}%`}
                        </td>
                        <td className="p-2.5">${row.price.toFixed(2)}</td>
                        <td className="p-2.5">${row.profit.toFixed(2)}</td>
                        <td className="p-2.5">{row.margin.toFixed(2)}%</td>
                        <td className="p-2.5">{row.markup.toFixed(2)}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="text-xs text-gray-400 mt-3">Bold row = current price. See how price changes affect your margin at different levels.</p>
              </div>
            )}
          </div>

          {/* Scenario Comparison */}
          <div className={cardStyle}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-gray-700">📋 Scenario Comparison</h3>
              <div className="flex gap-2">
                {scenarios.length > 0 && (
                  <button onClick={clearAll} className="text-xs text-red-500 hover:text-red-700 font-medium px-2 py-1 rounded-lg hover:bg-red-50 transition-colors">Clear All</button>
                )}
                <button onClick={saveScenario} className="text-xs text-indigo-600 hover:text-indigo-800 font-medium px-3 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 transition-colors">+ Save Current</button>
              </div>
            </div>
            {scenarios.length === 0 ? (
              <p className="text-xs text-gray-400 text-center py-4">Click "Save Current" to compare different products or pricing scenarios side by side</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="p-2.5 text-left text-gray-600 font-semibold">Scenario</th>
                      <th className="p-2.5 text-left text-gray-600 font-semibold">Cost</th>
                      <th className="p-2.5 text-left text-gray-600 font-semibold">Price</th>
                      <th className="p-2.5 text-left text-gray-600 font-semibold">Margin</th>
                      <th className="p-2.5 text-left text-gray-600 font-semibold">Profit</th>
                      <th className="p-2.5"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {scenarios.map((s, i) => (
                      <tr key={i} className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors">
                        <td className="p-2.5 font-medium">{s.name}</td>
                        <td className="p-2.5">${s.cost.toFixed(2)}</td>
                        <td className="p-2.5">${s.price.toFixed(2)}</td>
                        <td className="p-2.5">
                          <span className={`${s.margin >= 20 ? 'text-emerald-600' : s.margin >= 10 ? 'text-amber-600' : 'text-red-500'} font-semibold`}>
                            {s.margin.toFixed(1)}%
                          </span>
                        </td>
                        <td className="p-2.5">${s.profit.toFixed(2)}</td>
                        <td className="p-2.5">
                          <button onClick={() => removeScenario(i)} className="text-red-400 hover:text-red-600 transition-colors text-xs">✕</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}

      <SEOContent content={seoContent} lang="fr" />
      <FAQSection faqs={faqs} lang="fr" />
      <RelatedTools tools={relatedTools} lang="fr" />
      <ShareButtons lang="fr" />
    </div>
  );
}
