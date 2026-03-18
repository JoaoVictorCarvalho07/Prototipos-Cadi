import React, { useMemo, useState } from "react";
import { toast } from "sonner";
import { DashboardCard } from "@/components/dashboard/DashboardCard";
import { TabelaResponsiva } from "@/components/dashboard/TabelaResponsiva";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { mockRelatoriosFinanceiros } from "@/lib/mockData";

type Relatorio = {
  id: string;
  nome: string;
  periodo: string;
  tipo: string;
  geradoEm: string;
};

function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

export function RelatoriosFinanceiros() {
  const [tipo, setTipo] = useState<string>("todos");
  const [periodo, setPeriodo] = useState<string>("Mai/2025");
  const [filtro, setFiltro] = useState("");
  const [historico, setHistorico] = useState<Relatorio[]>(mockRelatoriosFinanceiros as any);

  const dados = useMemo(() => {
    const q = normalize(filtro);
    return historico
      .filter((r) => (tipo === "todos" ? true : r.tipo === tipo))
      .filter((r) => (periodo ? r.periodo === periodo : true))
      .filter((r) => (q ? normalize(`${r.nome} ${r.tipo} ${r.periodo} ${r.id}`).includes(q) : true));
  }, [filtro, historico, periodo, tipo]);

  const handleGerar = () => {
    const now = new Date();
    const id = `RF-${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${tipo === "todos" ? "MIX" : tipo.toUpperCase()}`;
    const novo: Relatorio = {
      id,
      nome:
        tipo === "Despesas"
          ? "Demonstrativo de Despesas"
          : tipo === "Notas"
            ? "Histórico de Notas Fiscais"
            : "Resumo de Doações",
      periodo,
      tipo: tipo === "todos" ? "Despesas" : tipo,
      geradoEm: now.toLocaleDateString("pt-BR"),
    };
    setHistorico((prev) => [novo, ...prev]);
    toast.success("Relatório financeiro gerado (protótipo).");
  };

  const handleBaixar = (r: Relatorio) => {
    toast.success(`Download iniciado: ${r.id} (protótipo).`);
  };

  return (
    <div className="space-y-6">
      <DashboardCard title="Relatórios financeiros" description="Consolidados e demonstrativos (mock)">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div className="space-y-2">
            <Label>Tipo</Label>
            <Select value={tipo} onValueChange={setTipo}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos</SelectItem>
                <SelectItem value="Despesas">Despesas</SelectItem>
                <SelectItem value="Notas">Notas</SelectItem>
                <SelectItem value="Doações">Doações</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Período</Label>
            <Select value={periodo} onValueChange={setPeriodo}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Mai/2025">Mai/2025</SelectItem>
                <SelectItem value="Jun/2025">Jun/2025</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="rf-busca">Buscar</Label>
            <Input id="rf-busca" value={filtro} onChange={(e) => setFiltro(e.target.value)} placeholder="Nome, tipo, id..." />
          </div>
          <div className="md:col-span-4 flex justify-end gap-2">
            <Button variant="outline" onClick={() => toast.info("Exportação XLSX (protótipo).")}>
              Exportar XLSX
            </Button>
            <Button onClick={handleGerar}>Gerar</Button>
          </div>
        </div>
      </DashboardCard>

      <DashboardCard title="Histórico" description="Relatórios gerados e downloads">
        <TabelaResponsiva
          columns={[
            { header: "ID", accessor: "id", cell: (r) => <span className="font-mono text-xs">{r.id}</span> },
            { header: "Relatório", accessor: "nome", cell: (r) => <span className="font-bold">{r.nome}</span> },
            { header: "Tipo", accessor: "tipo", cell: (r) => <Badge variant="outline">{r.tipo}</Badge> },
            { header: "Período", accessor: "periodo" },
            { header: "Gerado em", accessor: "geradoEm" },
            {
              header: "",
              accessor: "id",
              cell: (r) => (
                <div className="flex justify-end">
                  <Button size="sm" variant="outline" onClick={() => handleBaixar(r)}>
                    Baixar
                  </Button>
                </div>
              ),
            },
          ]}
          data={dados as any[]}
        />
      </DashboardCard>
    </div>
  );
}

