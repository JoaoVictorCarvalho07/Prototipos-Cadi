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
import { mockListaEspera } from "@/lib/mockData";

type ItemListaEspera = {
  posicao: number;
  nome: string;
  oficinaDesejada: string;
  dataInscricao: string;
  status: string;
};

function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

function reindex(list: ItemListaEspera[]) {
  return list
    .slice()
    .sort((a, b) => a.posicao - b.posicao)
    .map((it, idx) => ({ ...it, posicao: idx + 1 }));
}

export function SecretariaListaEspera() {
  const [itens, setItens] = useState<ItemListaEspera[]>(mockListaEspera as any);
  const [filtro, setFiltro] = useState("");

  const [nome, setNome] = useState("");
  const [oficinaDesejada, setOficinaDesejada] = useState("");
  const [status, setStatus] = useState("Aguardando contato");

  const oficinas = useMemo(() => {
    const unique = Array.from(new Set(itens.map((i) => i.oficinaDesejada)));
    return unique.sort((a, b) => a.localeCompare(b));
  }, [itens]);

  const filtrados = useMemo(() => {
    const q = normalize(filtro);
    if (!q) return itens.slice().sort((a, b) => a.posicao - b.posicao);
    return itens
      .filter((i) => normalize(`${i.nome} ${i.oficinaDesejada} ${i.status}`).includes(q))
      .sort((a, b) => a.posicao - b.posicao);
  }, [filtro, itens]);

  const handleAdicionar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome.trim() || !oficinaDesejada.trim()) {
      toast.error("Preencha nome e oficina desejada.");
      return;
    }
    setItens((prev) => {
      const next = [
        ...prev,
        {
          posicao: prev.length + 1,
          nome: nome.trim(),
          oficinaDesejada: oficinaDesejada.trim(),
          dataInscricao: new Date().toLocaleDateString("pt-BR"),
          status,
        },
      ];
      return reindex(next);
    });
    toast.success("Pré-cadastro incluído na lista de espera (protótipo).");
    setNome("");
    setOficinaDesejada("");
    setStatus("Aguardando contato");
  };

  const handlePriorizar = (posicao: number) => {
    setItens((prev) => {
      const ordered = prev.slice().sort((a, b) => a.posicao - b.posicao);
      const idx = ordered.findIndex((i) => i.posicao === posicao);
      if (idx <= 0) return prev;
      const tmp = ordered[idx - 1];
      ordered[idx - 1] = { ...ordered[idx], posicao: tmp.posicao };
      ordered[idx] = { ...tmp, posicao: posicao };
      return reindex(ordered);
    });
    toast.success("Posição priorizada (protótipo).");
  };

  const handleDespriorizar = (posicao: number) => {
    setItens((prev) => {
      const ordered = prev.slice().sort((a, b) => a.posicao - b.posicao);
      const idx = ordered.findIndex((i) => i.posicao === posicao);
      if (idx < 0 || idx === ordered.length - 1) return prev;
      const tmp = ordered[idx + 1];
      ordered[idx + 1] = { ...ordered[idx], posicao: tmp.posicao };
      ordered[idx] = { ...tmp, posicao: posicao };
      return reindex(ordered);
    });
    toast.success("Posição ajustada (protótipo).");
  };

  const handleAtualizarStatus = (posicao: number, nextStatus: string) => {
    setItens((prev) => prev.map((i) => (i.posicao === posicao ? { ...i, status: nextStatus } : i)));
    toast.success("Status atualizado (protótipo).");
  };

  const handleRemover = (posicao: number) => {
    setItens((prev) => reindex(prev.filter((i) => i.posicao !== posicao)));
    toast.success("Item removido da lista de espera (protótipo).");
  };

  return (
    <div className="space-y-6">
      <DashboardCard title="Pré-cadastro na lista de espera" description="Inclusão rápida e status inicial">
        <form onSubmit={handleAdicionar} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="le-nome">Nome</Label>
            <Input id="le-nome" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Ex.: Ana Pereira" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="le-oficina">Oficina desejada</Label>
            <Input
              id="le-oficina"
              value={oficinaDesejada}
              onChange={(e) => setOficinaDesejada(e.target.value)}
              placeholder="Ex.: Robótica"
              list="oficinas"
            />
            <datalist id="oficinas">
              {oficinas.map((o) => (
                <option key={o} value={o} />
              ))}
            </datalist>
          </div>
          <div className="space-y-2">
            <Label>Status</Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Aguardando contato">Aguardando contato</SelectItem>
                <SelectItem value="Em análise">Em análise</SelectItem>
                <SelectItem value="Documentos pendentes">Documentos pendentes</SelectItem>
                <SelectItem value="Aprovado para matrícula">Aprovado para matrícula</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="md:col-span-4 flex justify-end">
            <Button type="submit">Adicionar</Button>
          </div>
        </form>
      </DashboardCard>

      <DashboardCard title="Gerenciar lista de espera" description="Prioridade, status e remoção (protótipo)">
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between mb-4">
          <div className="space-y-2">
            <Label htmlFor="le-busca">Buscar</Label>
            <Input
              id="le-busca"
              value={filtro}
              onChange={(e) => setFiltro(e.target.value)}
              placeholder="Nome, oficina, status..."
              className="sm:w-[360px]"
            />
          </div>
          <div className="text-xs text-muted-foreground">
            Total: <span className="font-semibold text-foreground">{filtrados.length}</span>
          </div>
        </div>

        <TabelaResponsiva
          columns={[
            { header: "Posição", accessor: "posicao", cell: (r) => <span className="font-bold">{r.posicao}</span> },
            { header: "Nome", accessor: "nome" },
            { header: "Oficina desejada", accessor: "oficinaDesejada" },
            { header: "Inscrição", accessor: "dataInscricao" },
            {
              header: "Status",
              accessor: "status",
              cell: (r) => <Badge variant={r.status === "Aprovado para matrícula" ? "secondary" : "outline"}>{r.status}</Badge>,
            },
            {
              header: "Ações",
              accessor: "posicao",
              cell: (r) => (
                <div className="flex flex-col sm:flex-row gap-2 sm:justify-end">
                  <Button size="sm" variant="outline" onClick={() => handlePriorizar(r.posicao)}>
                    Priorizar
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleDespriorizar(r.posicao)}>
                    Despriorizar
                  </Button>
                  <Select value={r.status} onValueChange={(v) => handleAtualizarStatus(r.posicao, v)}>
                    <SelectTrigger className="h-9 w-[190px]">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Aguardando contato">Aguardando contato</SelectItem>
                      <SelectItem value="Em análise">Em análise</SelectItem>
                      <SelectItem value="Documentos pendentes">Documentos pendentes</SelectItem>
                      <SelectItem value="Aprovado para matrícula">Aprovado para matrícula</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button size="sm" variant="destructive" onClick={() => handleRemover(r.posicao)}>
                    Remover
                  </Button>
                </div>
              ),
            },
          ]}
          data={filtrados as any[]}
        />
      </DashboardCard>
    </div>
  );
}

