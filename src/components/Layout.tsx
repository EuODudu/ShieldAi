import { useLocation, useNavigate } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Bell, Coins, LogOut, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const CREDITS = 4850;

const breadcrumbMap: Record<string, string> = {
  "/": "Dashboard",
  "/transactions": "Transações",
  "/risk-analysis": "Análise de Risco",
  "/disputes": "Disputas",
  "/reports": "Relatórios",
  "/settings": "Configurações",
  "/credits": "Créditos",
};

export function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const pageName = breadcrumbMap[location.pathname] ?? "Página";
  const isHome = location.pathname === "/";

  function handleLogout() {
    localStorage.removeItem("shield_auth");
    navigate("/login");
  }

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-14 flex items-center justify-between border-b border-border px-4 bg-background/80 backdrop-blur-md sticky top-0 z-30">
            {/* Left: trigger + breadcrumb */}
            <div className="flex items-center gap-2 text-sm">
              <SidebarTrigger />
              <div className="flex items-center gap-1 text-muted-foreground">
                <span className="hidden sm:inline">Shield AI</span>
                {!isHome && (
                  <>
                    <ChevronRight className="h-3.5 w-3.5 hidden sm:inline" />
                    <span className="font-medium text-foreground">{pageName}</span>
                  </>
                )}
                {isHome && <span className="hidden sm:inline font-medium text-foreground ml-1">Dashboard</span>}
              </div>
            </div>

            {/* Right: live badge + credits + bell + avatar */}
            <div className="flex items-center gap-2">
              {/* Live status */}
              <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-success/20 bg-success/5 px-2.5 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse-glow" />
                <span className="text-[11px] font-medium text-success">Ao Vivo</span>
              </div>

              {/* Credits badge */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => navigate("/credits")}
                    className="flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/8 px-3 py-1 hover:border-primary/50 hover:bg-primary/15 transition-all duration-200 cursor-pointer"
                    style={{ background: "hsl(187 94% 43% / 0.08)" }}
                  >
                    <Coins className="h-3.5 w-3.5 text-primary" />
                    <span className="text-[11px] font-semibold text-primary">
                      {CREDITS.toLocaleString("pt-BR")} créditos
                    </span>
                  </button>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="text-xs">
                  Clique para recarregar créditos
                </TooltipContent>
              </Tooltip>

              {/* Bell */}
              <Button variant="ghost" size="icon" className="relative h-8 w-8">
                <Bell className="h-4 w-4" />
                <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-destructive animate-pulse-glow" />
              </Button>

              {/* Avatar + logout */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={handleLogout}
                    className="h-8 w-8 rounded-full bg-primary/20 border border-primary/20 flex items-center justify-center text-xs font-bold text-primary hover:bg-destructive/20 hover:border-destructive/20 hover:text-destructive transition-all duration-200 group"
                  >
                    <span className="group-hover:hidden">AC</span>
                    <LogOut className="h-3.5 w-3.5 hidden group-hover:block" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="text-xs">
                  Sair da plataforma
                </TooltipContent>
              </Tooltip>
            </div>
          </header>

          <main className="flex-1 p-6 overflow-auto">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
