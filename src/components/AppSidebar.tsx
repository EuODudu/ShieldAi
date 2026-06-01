import {
  LayoutDashboard,
  ArrowLeftRight,
  Brain,
  ShieldAlert,
  BarChart3,
  Settings,
  Shield,
  Coins,
  Building2,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";

const menuItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Transações", url: "/transactions", icon: ArrowLeftRight },
  { title: "Análise de Risco", url: "/risk-analysis", icon: Brain },
  { title: "Disputas", url: "/disputes", icon: ShieldAlert },
  { title: "Relatórios", url: "/reports", icon: BarChart3 },
  { title: "Créditos", url: "/credits", icon: Coins },
  { title: "Configurações", url: "/settings", icon: Settings },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 border border-primary/20 glow-cyan">
            <Shield className="h-5 w-5 text-primary" />
          </div>
          {!collapsed && (
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-foreground tracking-tight truncate">Chargeback Shield</span>
              </div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-[10px] font-medium text-primary tracking-widest uppercase">AI</span>
                <Badge variant="outline" className="text-[9px] px-1.5 py-0 border-secondary/30 text-secondary bg-secondary/10 font-semibold">
                  Growth
                </Badge>
              </div>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => {
                const isActive = item.url === "/"
                  ? location.pathname === "/"
                  : location.pathname.startsWith(item.url);
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild isActive={isActive} tooltip={item.title}>
                      <NavLink
                        to={item.url}
                        end={item.url === "/"}
                        className="transition-all duration-200 hover:bg-sidebar-accent"
                        activeClassName="bg-sidebar-accent text-primary font-medium"
                      >
                        <item.icon className="h-4 w-4" />
                        {!collapsed && <span>{item.title}</span>}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-3">
        {!collapsed ? (
          <div className="rounded-lg border border-border/50 bg-muted/30 p-3 space-y-2">
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-full bg-primary/20 border border-primary/20 flex items-center justify-center text-[10px] font-bold text-primary shrink-0">
                AC
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-foreground truncate">João Silva</p>
                <p className="text-[10px] text-muted-foreground truncate">Admin · Acme Ltda</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 pt-1 border-t border-border/40">
              <Building2 className="h-3 w-3 text-muted-foreground" />
              <p className="text-[10px] text-muted-foreground">CNPJ 12.345.678/0001-90</p>
            </div>
          </div>
        ) : (
          <div className="flex justify-center">
            <div className="h-7 w-7 rounded-full bg-primary/20 border border-primary/20 flex items-center justify-center text-[10px] font-bold text-primary">
              AC
            </div>
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
