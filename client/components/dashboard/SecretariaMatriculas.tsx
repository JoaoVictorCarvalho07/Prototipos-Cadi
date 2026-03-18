import React, { useMemo, useState } from "react";
import { toast } from "sonner";
import { DashboardCard } from "@/components/dashboard/DashboardCard";
import { TabelaResponsiva } from "@/components/dashboard/TabelaResponsiva";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { mockAlunosSecretaria, mockTurmasSecretaria } from "@/lib/mockData";

type Aluno = {
  id: number;
  nome: string;
  responsavel: string;
  turma: string;
  status: string;
};

function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

export function SecretariaMatriculas() {
  const [alunos, setAlunos] = useState<Aluno[]>(mockAlunosSecretaria as any);
  const [busca, setBusca] = useState("");

  const turmas = useMemo(
    () => (mockTurmasSecretaria as any[]).map((t) => t.nome as string).sort((a, b) => a.localeCompare(b)),
    [],
  );

  const [alunoId, setAlunoId] = useState<number>(alunos[0]?.id ?? 1);
  const [turmaDestino, setTurmaDestino] = useState<string>(turmas[0] ?? "");

  const alunosFiltrados = useMemo(() => {
    const q = normalize(busca);
    const base = alunos.slice().sort((a, b) => a.nome.localeCompare(b.nome));
    if (!q) return base;
    return base.filter((a) => normalize(`${a.nome} ${a.responsavel} ${a.turma} ${a.status}`).includes(q));
  }, [alunos, busca]);

  const alunoSelecionado = useMemo(() => alunos.find((a) => a.id === alunoId) ?? alunos[0], [alunos, alunoId]);

  const matricularOuRemanejar = () => {
    if (!turmaDestino) {
      toast.error("Selecione a turma.");
      return;
    }
    setAlunos((prev) =>
      prev.map((a) =>
        a.id === alunoId
          ? {
              ...a,
              turma: turmaDestino,
              status: "Ativo",
            }
          : a,
      ),
    );
    toast.success("Matrícula/remanejamento realizado (protótipo).");
  };

  const desistir = () => {
    setAlunos((prev) =>
      prev.map((a) => (a.id === alunoId ? { ...a, status: "Desistente", turma: "—" } : a)),
    );
    toast.success("Desistência registrada (protótipo).");
  };

  return (
    <div className="space-y-6">
      <DashboardCard
        title="Matrícula, desistência e remanejamento"
        description="Gerenciamento do vínculo aluno ↔ turma (protótipo)"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          <div className="space-y-2">
            <Label>Aluno</Label>
            <Select value={String(alunoId)} onValueChange={(v) => setAlunoId(Number(v))}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione" />
              </SelectTrigger>
              <SelectContent>
                {alunos.map((a) => (
                  <SelectItem key={a.id} value={String(a.id)}>
                    {a.nome}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Turma destino</Label>
            <Select value={turmaDestino} onValueChange={setTurmaDestino}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione" />
              </SelectTrigger>
              <SelectContent>
                {turmas.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 md:justify-end">
            <Button onClick={matricularOuRemanejar}>Aplicar</Button>
            <Button variant="destructive" onClick={desistir}>
              Registrar desistência
            </Button>
          </div>
        </div>

        {alunoSelecionado ? (
          <div className="mt-4 p-4 rounded-lg border bg-white">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div className="min-w-0">
                <div className="font-semibold truncate">{alunoSelecionado.nome}</div>
                <div className="text-xs text-muted-foreground truncate">Responsável: {alunoSelecionado.responsavel}</div>
              </div>
              <div className="flex gap-2">
                <Badge variant="outline">Turma: {alunoSelecionado.turma || "—"}</Badge>
                <Badge variant={alunoSelecionado.status === "Ativo" ? "secondary" : "outline"}>
                  {alunoSelecionado.status}
                </Badge>
              </div>
            </div>
          </div>
        ) : null}
      </DashboardCard>

      <DashboardCard title="Alunos cadastrados" description="Listagem com status e turma">
        <div className="flex flex-col sm:flex-row gap-3 sm:items-end sm:justify-between mb-4">
          <div className="space-y-2">
            <Label htmlFor="mat-busca">Buscar</Label>
            <Input id="mat-busca" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Nome, turma, status..." className="sm:w-[360px]" />
          </div>
          <div className="text-xs text-muted-foreground">
            Total: <span className="font-semibold text-foreground">{alunosFiltrados.length}</span>
          </div>
        </div>

        <TabelaResponsiva
          columns={[
            { header: "Nome", accessor: "nome", cell: (r) => <span className="font-bold">{r.nome}</span> },
            { header: "Responsável", accessor: "responsavel" },
            { header: "Turma", accessor: "turma" },
            { header: "Status", accessor: "status", cell: (r) => <Badge variant={r.status === "Ativo" ? "secondary" : "outline"}>{r.status}</Badge> },
          ]}
          data={alunosFiltrados as any[]}
        />
      </DashboardCard>
    </div>
  );
}

