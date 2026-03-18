import React, { useMemo, useState } from "react";
import { 
  SidebarProvider, 
  SidebarInset, 
  SidebarTrigger 
} from "@/components/ui/sidebar";
import { AppSidebar, Role } from "./AppSidebar";
import { 
  Breadcrumb, 
  BreadcrumbItem, 
  BreadcrumbLink, 
  BreadcrumbList, 
  BreadcrumbPage, 
  BreadcrumbSeparator 
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Bell, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

interface DashboardLayoutProps {
  children: React.ReactNode;
  role: Role;
  title: string;
}

export function DashboardLayout({ children, role, title }: DashboardLayoutProps) {
  // Mock user data
  const user = {
    name: role === "aluno" ? "João Silva" : "Prof. Maria Santos",
    email: role === "aluno" ? "joao@exemplo.com" : "maria@cadi.org.br",
    avatar: ""
  };

  const [notificacoes, setNotificacoes] = useState(() => [
    { id: 1, titulo: "Nova falta registrada", descricao: "Turma B • hoje às 10:00", lida: false },
    { id: 2, titulo: "Documento pendente", descricao: "Aluno: Mateus Lima", lida: false },
    { id: 3, titulo: "Relatório pronto", descricao: "Frequência Global • Mai/2025", lida: true },
  ]);

  const naoLidas = useMemo(() => notificacoes.filter((n) => !n.lida).length, [notificacoes]);

  const marcarTodasComoLidas = () => {
    setNotificacoes((prev) => prev.map((n) => ({ ...n, lida: true })));
    toast.success("Notificações marcadas como lidas (protótipo).");
  };

  return (
    <SidebarProvider>
      <AppSidebar role={role} />
      <SidebarInset>
        <header className="flex h-14 sm:h-16 shrink-0 items-center justify-between gap-2 border-b px-3 sm:px-4 sticky top-0 bg-background/95 backdrop-blur z-40">
          <div className="flex items-center gap-1 sm:gap-2 min-w-0">
            <SidebarTrigger className="-ml-1 shrink-0" />
            <Separator orientation="vertical" className="mr-1 sm:mr-2 h-4 hidden sm:block" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="hidden md:block">
                  <BreadcrumbLink href="#">Portal</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden md:block" />
                <BreadcrumbItem>
                  <BreadcrumbPage className="truncate max-w-[120px] sm:max-w-none">{title}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <div className="hidden md:flex relative w-40 lg:w-64">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Buscar..." className="pl-8 h-9 bg-muted/50 border-none" />
            </div>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="relative h-9 w-9" aria-label="Notificações">
                  <Bell className="h-4 w-4 sm:h-5 w-5" />
                  {naoLidas > 0 ? (
                    <span className="absolute top-1 right-1 h-1.5 w-1.5 sm:h-2 sm:w-2 bg-destructive rounded-full border-2 border-background"></span>
                  ) : null}
                </Button>
              </PopoverTrigger>
              <PopoverContent align="end" className="w-[340px]">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="min-w-0">
                    <div className="font-semibold">Notificações</div>
                    <div className="text-xs text-muted-foreground">
                      Requisito RF024 (notificações automáticas) demonstrado via eventos mockados.
                    </div>
                  </div>
                  <Badge variant={naoLidas > 0 ? "secondary" : "outline"} className="shrink-0">
                    {naoLidas} não lidas
                  </Badge>
                </div>

                <Tabs defaultValue="todas">
                  <TabsList className="w-full">
                    <TabsTrigger value="todas" className="flex-1">
                      Todas
                    </TabsTrigger>
                    <TabsTrigger value="nao-lidas" className="flex-1">
                      Não lidas
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="todas">
                    <div className="space-y-2 mt-3">
                      {notificacoes.map((n) => (
                        <div key={n.id} className="p-3 rounded-lg border bg-white">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <div className="font-semibold text-sm truncate">{n.titulo}</div>
                              <div className="text-xs text-muted-foreground truncate">{n.descricao}</div>
                            </div>
                            <Badge variant={n.lida ? "outline" : "secondary"} className="text-[10px] shrink-0">
                              {n.lida ? "Lida" : "Nova"}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                  <TabsContent value="nao-lidas">
                    <div className="space-y-2 mt-3">
                      {notificacoes.filter((n) => !n.lida).length ? (
                        notificacoes
                          .filter((n) => !n.lida)
                          .map((n) => (
                            <div key={n.id} className="p-3 rounded-lg border bg-white">
                              <div className="font-semibold text-sm">{n.titulo}</div>
                              <div className="text-xs text-muted-foreground">{n.descricao}</div>
                            </div>
                          ))
                      ) : (
                        <div className="text-sm text-muted-foreground py-6 text-center">Sem notificações pendentes.</div>
                      )}
                    </div>
                  </TabsContent>
                </Tabs>

                <div className="flex justify-end gap-2 mt-3">
                  <Button variant="outline" size="sm" onClick={marcarTodasComoLidas}>
                    Marcar todas como lidas
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
            <div className="flex items-center gap-2 sm:gap-3 pl-2 border-l">
              <div className="hidden lg:flex flex-col items-end text-sm">
                <span className="font-semibold leading-none truncate max-w-[100px]">{user.name}</span>
                <span className="text-xs text-muted-foreground leading-tight truncate max-w-[120px]">{user.email}</span>
              </div>
              <Avatar className="h-8 w-8 ring-2 ring-primary/10 ring-offset-2 shrink-0">
                <AvatarImage src={user.avatar} />
                <AvatarFallback className="bg-primary text-primary-foreground font-medium text-sm">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto overflow-x-hidden bg-slate-50/50">
          <div className="container mx-auto p-3 sm:p-4 lg:p-6 xl:p-8 max-w-full">
            {children}
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
