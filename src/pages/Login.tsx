import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Shield, TrendingUp, Zap, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const stats = [
  { label: "Transações protegidas", value: "184.7k", icon: Shield },
  { label: "Chargebacks bloqueados", value: "1.243", icon: TrendingUp },
  { label: "Uptime garantido", value: "99.97%", icon: Zap },
];

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !password) {
      setError("Preencha e-mail e senha.");
      return;
    }
    setError("");
    setLoading(true);
    setTimeout(() => {
      localStorage.setItem("shield_auth", "true");
      navigate("/");
    }, 900);
  }

  return (
    <div className="min-h-screen flex bg-background">
      {/* Left panel — branding */}
      <div className="hidden lg:flex w-[52%] flex-col justify-between p-12 relative overflow-hidden bg-gradient-to-br from-[hsl(228,84%,4%)] to-[hsl(222,47%,8%)] border-r border-border">
        {/* Background grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(hsl(187,94%,43%) 1px, transparent 1px), linear-gradient(90deg, hsl(187,94%,43%) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        {/* Glow blobs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 rounded-full bg-secondary/5 blur-3xl pointer-events-none" />

        {/* Logo */}
        <div className="relative flex items-center gap-3 animate-fade-in">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 glow-cyan">
            <Shield className="h-5 w-5 text-primary" />
          </div>
          <div>
            <span className="text-sm font-bold text-foreground tracking-tight">Chargeback Shield</span>
            <span className="block text-[10px] font-medium text-primary tracking-widest uppercase">AI Platform</span>
          </div>
        </div>

        {/* Main copy */}
        <div className="relative space-y-6 animate-slide-in">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse-glow" />
              <span className="text-xs text-primary font-medium">Proteção em tempo real</span>
            </div>
            <h1 className="text-4xl font-bold leading-tight">
              Inteligência artificial{" "}
              <span className="shimmer-text">contra chargebacks</span>
            </h1>
            <p className="text-muted-foreground text-base leading-relaxed max-w-sm">
              Analise transações, bloqueie fraudes e gerencie disputas — tudo em uma plataforma B2B de alta performance.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-border/60 bg-card/40 backdrop-blur p-3 space-y-1"
              >
                <s.icon className="h-4 w-4 text-primary" />
                <p className="text-lg font-bold text-foreground">{s.value}</p>
                <p className="text-[11px] text-muted-foreground leading-tight">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer note */}
        <p className="relative text-xs text-muted-foreground animate-fade-in">
          Plataforma exclusiva para clientes corporativos.
        </p>
      </div>

      {/* Right panel — form */}
      <div className="flex flex-1 flex-col items-center justify-center p-8 lg:p-16">
        {/* Mobile logo */}
        <div className="lg:hidden flex items-center gap-2 mb-10">
          <Shield className="h-6 w-6 text-primary" />
          <span className="font-bold text-foreground">Chargeback Shield AI</span>
        </div>

        <div className="w-full max-w-sm space-y-8 animate-slide-in">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold tracking-tight">Acessar plataforma</h2>
            <p className="text-sm text-muted-foreground">Entre com as credenciais da sua empresa</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">E-mail corporativo</Label>
              <Input
                id="email"
                type="email"
                placeholder="voce@empresa.com.br"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-muted/40 border-border/60 focus:border-primary/50 h-11"
                autoComplete="email"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-sm font-medium">Senha</Label>
                <button type="button" className="text-xs text-muted-foreground hover:text-primary transition-colors">
                  Esqueci a senha
                </button>
              </div>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-muted/40 border-border/60 focus:border-primary/50 h-11 pr-10"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-xs text-destructive bg-destructive/10 border border-destructive/20 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <Button
              type="submit"
              className="w-full h-11 bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-primary-foreground font-semibold transition-all"
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Entrando...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Lock className="h-4 w-4" />
                  Entrar com segurança
                  <ArrowRight className="h-4 w-4" />
                </span>
              )}
            </Button>
          </form>

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Lock className="h-3 w-3" />
            <span>Acesso protegido com criptografia TLS 1.3</span>
          </div>
        </div>
      </div>
    </div>
  );
}
