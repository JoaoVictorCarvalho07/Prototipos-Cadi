import React, { useMemo, useState } from "react";
import { toast } from "sonner";
import { DashboardCard } from "@/components/dashboard/DashboardCard";
import { TabelaResponsiva } from "@/components/dashboard/TabelaResponsiva";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { mockOficinasSecretaria, mockTurmasSecretaria } from "@/lib/mockData";

type OficinaStatus = "Ativa" | "Inativa";

type Oficina = {
  id: number;
  nome: string;
  descricao: string;
  status: OficinaStatus;
};

type Turma = {
  nome: string;
  oficina: string;
  vagas: number;
  ocupadas: number;
};

function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

export function SecretariaOficinas() {
  const [oficinas, setOficinas] = useState<Oficina[]>(mockOficinasSecretaria as any);
  const [turmas, setTurmas] = useState<Turma[]>(mockTurmasSecretaria as any);
  const [filtro, setFiltro] = useState("");

  const oficinasAtivas = useMemo(
    () => oficinas.filter((o) => o.status === "Ativa").map((o) => o.nome).sort((a, b) => a.localeCompare(b)),
    [oficinas],
  );

  const turmasFiltradas = useMemo(() => {
    const q = normalize(filtro);
    const base = turmas.slice().sort((a, b) => a.nome.localeCompare(b.nome));
    if (!q) return base;
    return base.filter((t) => normalize(`${t.nome} ${t.oficina}`).includes(q));
  }, [filtro, turmas]);

  const [novoNome, setNovoNome] = useState("");
  const [novoDesc, setNovoDesc] = useState("");
  const [novoStatus, setNovoStatus] = useState<OficinaStatus>("Ativa");

  const criarOficina = (e: React.FormEvent) => {
    e.preventDefault();
    if (!novoNome.trim()) {
      toast.error("Informe o nome da oficina.");
      return;
    }
    setOficinas((prev) => {
      const nextId = (prev.reduce((max, o) => Math.max(max, o.id), 0) || 0) + 1;
      return [{ id: nextId, nome: novoNome.trim(), descricao: novoDesc.trim(), status: novoStatus }, ...prev];
    });
    toast.success("Oficina cadastrada (protótipo).");
    setNovoNome("");
    setNovoDesc("");
    setNovoStatus("Ativa");
  };

  const atualizarOficinaTurma = (turmaNome: string, oficinaNome: string) => {
    setTurmas((prev) => prev.map((t) => (t.nome === turmaNome ? { ...t, oficina: oficinaNome } : t)));
    toast.success("Oficina organizada por turma (RF017, protótipo).");
  };

  return (
    <div className="space-y-6">
      <DashboardCard
        title="Organizar oficinas por turma"
        description="RF017: associar oficinas a turmas para cronograma e relatórios (protótipo)"
      >
        <div className="flex flex-col sm:flex-row gap-3 sm:items-end sm:justify-between mb-4">
          <div className="space-y-2">
            <Label htmlFor="of-busca">Buscar turma</Label>
            <Input
              id="of-busca"
              value={filtro}
              onChange={(e) => setFiltro(e.target.value)}
              placeholder="Turma ou oficina..."
              className="sm:w-[360px]"
            />
          </div>

          <Dialog>
            <DialogTrigger asChild>
              <Button>Cadastrar oficina</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Nova oficina</DialogTitle>
                <DialogDescription>Cadastro simples para uso na associação com turmas (protótipo).</DialogDescription>
              </DialogHeader>
              <form onSubmit={criarOficina} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="of-nome">Nome</Label>
                  <Input id="of-nome" value={novoNome} onChange={(e) => setNovoNome(e.target.value)} placeholder="Ex.: Robótica" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="of-desc">Descrição</Label>
                  <Textarea id="of-desc" value={novoDesc} onChange={(e) => setNovoDesc(e.target.value)} placeholder="Descrição curta" />
                </div>
                <div className="space-y-2">
                  <Label>Status</Label>
                  <Select value={novoStatus} onValueChange={(v) => setNovoStatus(v as OficinaStatus)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Ativa">Ativa</SelectItem>
                      <SelectItem value="Inativa">Inativa</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <DialogFooter>
                  <Button type="submit">Salvar</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <TabelaResponsiva
          columns={[
            { header: "Turma", accessor: "nome", cell: (r) => <span className="font-bold">{r.nome}</span> },
            {
              header: "Oficina",
              accessor: "oficina",
              cell: (r) => (
                <div className="min-w-[220px]">
                  <Select value={r.oficina} onValueChange={(v) => atualizarOficinaTurma(r.nome, v)}>
                    <SelectTrigger className="h-9">
                      <SelectValue placeholder="Selecionar oficina" />
                    </SelectTrigger>
                    <SelectContent>
                      {oficinasAtivas.map((o) => (
                        <SelectItem key={o} value={o}>
                          {o}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              ),
            },
            { header: "Vagas", accessor: "vagas" },
            { header: "Ocupadas", accessor: "ocupadas" },
          ]}
          data={turmasFiltradas as any[]}
        />
      </DashboardCard>

      <DashboardCard title="Oficinas cadastradas" description="Catálogo (mock)">
        <TabelaResponsiva
          columns={[
            { header: "Oficina", accessor: "nome", cell: (r) => <span className="font-bold">{r.nome}</span> },
            { header: "Descrição", accessor: "descricao" },
            {
              header: "Status",
              accessor: "status",
              cell: (r) => <Badge variant={r.status === "Ativa" ? "secondary" : "outline"}>{r.status}</Badge>,
            },
          ]}
          data={oficinas as any[]}
        />
      </DashboardCard>
    </div>
  );
}

