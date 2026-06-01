import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Coins, TrendingUp, Zap, Building2, CheckCircle2, Clock } from "lucide-react";

const packages = [
  {
    name: "Starter",
    credits: "10.000",
    creditsRaw: 10000,
    price: "R$ 490",
    pricePerK: "R$ 0,049/análise",
    features: [
      "10.000 análises de transação",
      "Score de risco em tempo real",
      "Dashboard completo",
      "Suporte por e-mail",
    ],
    highlight: false,
    badge: null,
  },
  {
    name: "Growth",
    credits: "50.000",
    creditsRaw: 50000,
    price: "R$ 1.990",
    pricePerK: "R$ 0,040/análise",
    features: [
      "50.000 análises de transação",
      "Score de risco em tempo real",
      "Análise de disputas com IA",
      "Relatórios avançados",
      "Suporte prioritário",
    ],
    highlight: true,
    badge: "Mais popular",
  },
  {
    name: "Enterprise",
    credits: "200.000+",
    creditsRaw: 200000,
    price: "Sob consulta",
    pricePerK: "Tarifa customizada",
    features: [
      "Volume personalizado",
      "SLA garantido 99,9%",
      "Integração dedicada",
      "Gerente de conta exclusivo",
      "Relatórios white-label",
    ],
    highlight: false,
    badge: "Melhor custo/benefício",
  },
];

const history = [
  { date: "15/05/2026", package: "Growth", credits: "+50.000", amount: "R$ 1.990,00", status: "Concluído" },
  { date: "01/04/2026", package: "Growth", credits: "+50.000", amount: "R$ 1.990,00", status: "Concluído" },
  { date: "10/03/2026", package: "Starter", credits: "+10.000", amount: "R$ 490,00", status: "Concluído" },
  { date: "15/02/2026", package: "Starter", credits: "+10.000", amount: "R$ 490,00", status: "Concluído" },
];

const CURRENT_CREDITS = 4850;
const MAX_CREDITS = 50000;
const pct = Math.round((CURRENT_CREDITS / MAX_CREDITS) * 100);

export default function Credits() {
  return (
    <div className="space-y-8 animate-slide-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Créditos</h1>
        <p className="text-muted-foreground text-sm mt-1">Gerencie seu saldo e recarregue quando precisar</p>
      </div>

      {/* Current balance */}
      <Card className="glass-card border-primary/20 glow-cyan">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <div className="flex items-center gap-4 flex-1">
              <div className="h-12 w-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                <Coins className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Saldo atual</p>
                <p className="text-3xl font-bold text-primary animate-count-up">
                  {CURRENT_CREDITS.toLocaleString("pt-BR")}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">créditos disponíveis</p>
              </div>
            </div>
            <div className="flex-1 space-y-2">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Uso do pacote atual (Growth)</span>
                <span className="font-medium text-foreground">{pct}% restante</span>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-secondary transition-all duration-700"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                ~{Math.floor(CURRENT_CREDITS / 8).toLocaleString("pt-BR")} transações restantes no volume médio atual
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Packages */}
      <div>
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
          <Zap className="h-4 w-4" /> Pacotes de créditos
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {packages.map((pkg) => (
            <Card
              key={pkg.name}
              className={`glass-card relative transition-all duration-300 ${
                pkg.highlight
                  ? "border-primary/40 shadow-lg shadow-primary/10"
                  : "hover:border-primary/20"
              }`}
            >
              {pkg.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className={`text-[10px] font-semibold px-3 py-0.5 ${
                    pkg.highlight
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary/80 text-secondary-foreground"
                  }`}>
                    {pkg.badge}
                  </Badge>
                </div>
              )}
              <CardHeader className="pb-2 pt-6">
                <CardTitle className="text-base font-bold">{pkg.name}</CardTitle>
                <div className="mt-1">
                  <span className="text-2xl font-bold text-foreground">{pkg.price}</span>
                  {pkg.name !== "Enterprise" && (
                    <span className="text-xs text-muted-foreground ml-2">/ pacote</span>
                  )}
                </div>
                <p className="text-xs text-primary font-medium">{pkg.pricePerK}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2 py-2 border-t border-b border-border/50">
                  <Coins className="h-4 w-4 text-primary" />
                  <span className="text-sm font-semibold">{pkg.credits} análises</span>
                </div>
                <ul className="space-y-2">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <CheckCircle2 className="h-3.5 w-3.5 text-success mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  className={`w-full h-9 text-sm font-medium ${
                    pkg.highlight
                      ? "bg-gradient-to-r from-primary to-secondary text-primary-foreground hover:opacity-90"
                      : pkg.name === "Enterprise"
                      ? "variant-outline border-border hover:border-primary/40"
                      : ""
                  }`}
                  variant={pkg.highlight ? "default" : "outline"}
                >
                  {pkg.name === "Enterprise" ? (
                    <span className="flex items-center gap-1.5">
                      <Building2 className="h-3.5 w-3.5" /> Falar com vendas
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5">
                      <Zap className="h-3.5 w-3.5" /> Comprar pacote
                    </span>
                  )}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* History */}
      <div>
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
          <Clock className="h-4 w-4" /> Histórico de recargas
        </h2>
        <Card className="glass-card">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border/50">
                    <th className="text-left text-xs text-muted-foreground font-medium px-5 py-3">Data</th>
                    <th className="text-left text-xs text-muted-foreground font-medium px-5 py-3">Pacote</th>
                    <th className="text-left text-xs text-muted-foreground font-medium px-5 py-3">Créditos</th>
                    <th className="text-left text-xs text-muted-foreground font-medium px-5 py-3">Valor pago</th>
                    <th className="text-left text-xs text-muted-foreground font-medium px-5 py-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((row, i) => (
                    <tr
                      key={i}
                      className="border-b border-border/30 last:border-0 hover:bg-muted/20 transition-colors"
                    >
                      <td className="px-5 py-3 text-muted-foreground text-xs">{row.date}</td>
                      <td className="px-5 py-3 font-medium text-xs">{row.package}</td>
                      <td className="px-5 py-3 text-primary font-mono text-xs font-semibold">{row.credits}</td>
                      <td className="px-5 py-3 text-xs">{row.amount}</td>
                      <td className="px-5 py-3">
                        <Badge variant="outline" className="text-[10px] bg-success/10 text-success border-success/20">
                          {row.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
