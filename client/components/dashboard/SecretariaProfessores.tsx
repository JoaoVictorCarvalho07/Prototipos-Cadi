import React, { useMemo, useState } from "react";
import { toast } from "sonner";
import { DashboardCard } from "@/components/dashboard/DashboardCard";
import { TabelaResponsiva } from "@/components/dashboard/TabelaResponsiva";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { mockProfessoresSecretaria, mockTurmasSecretaria } from "@/lib/mockData";

type ProfessorStatus = "Ativo" | "Inativo";

type Professor = {
  id: number;
  nome: string;
  email: string;
  telefone: string;
  area: string;
  registro: string;
  status: ProfessorStatus;
  turmas: string[];
};

function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

function uniqueTurmas(turmas: string[]) {
  return Array.from(new Set(turmas)).sort((a, b) => a.localeCompare(b));
}

function validateProfessor(p: Omit<Professor, "id" | "turmas">) {
  if (!p.nome.trim()) return "Informe o nome.";
  if (!p.email.trim() || !p.email.includes("@")) return "Informe um e-mail válido.";
  if (!p.registro.trim()) return "Informe o registro profissional.";
  if (!p.area.trim()) return "Informe a área de atuação.";
  return null;
}

function ProfessorForm({
  initial,
  submitLabel,
  onSubmit,
  onCancel,
}: {
  initial: Omit<Professor, "id" | "turmas">;
  submitLabel: string;
  onSubmit: (data: Omit<Professor, "id" | "turmas">) => void;
  onCancel?: () => void;
}) {
  const [nome, setNome] = useState(initial.nome);
  const [email, setEmail] = useState(initial.email);
  const [telefone, setTelefone] = useState(initial.telefone);
  const [area, setArea] = useState(initial.area);
  const [registro, setRegistro] = useState(initial.registro);
  const [status, setStatus] = useState<ProfessorStatus>(initial.status);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { nome, email, telefone, area, registro, status };
    const error = validateProfessor(payload);
    if (error) {
      toast.error(error);
      return;
    }
    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="prof-nome">Nome</Label>
          <Input id="prof-nome" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Ex.: Maria Oliveira" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="prof-email">E-mail</Label>
          <Input id="prof-email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nome@cadi.org.br" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="prof-telefone">Telefone</Label>
          <Input id="prof-telefone" value={telefone} onChange={(e) => setTelefone(e.target.value)} placeholder="(00) 00000-0000" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="prof-area">Área</Label>
          <Input id="prof-area" value={area} onChange={(e) => setArea(e.target.value)} placeholder="Ex.: Tecnologia" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="prof-registro">Registro</Label>
          <Input id="prof-registro" value={registro} onChange={(e) => setRegistro(e.target.value)} placeholder="Ex.: PROF-004" />
        </div>
        <div className="space-y-2">
          <Label>Status</Label>
          <Select value={status} onValueChange={(v) => setStatus(v as ProfessorStatus)}>
            <SelectTrigger>
              <SelectValue placeholder="Selecione" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Ativo">Ativo</SelectItem>
              <SelectItem value="Inativo">Inativo</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-2 sm:justify-end">
        {onCancel ? (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancelar
          </Button>
        ) : null}
        <Button type="submit">{submitLabel}</Button>
      </div>
    </form>
  );
}

export function SecretariaProfessores() {
  const [professores, setProfessores] = useState<Professor[]>(
    mockProfessoresSecretaria as unknown as Professor[],
  );
  const [filtro, setFiltro] = useState("");

  const turmasDisponiveis = useMemo(
    () => mockTurmasSecretaria.map((t) => t.nome).sort((a, b) => a.localeCompare(b)),
    [],
  );

  const professoresFiltrados = useMemo(() => {
    const q = normalize(filtro);
    if (!q) return professores;
    return professores.filter((p) => {
      const base = `${p.nome} ${p.email} ${p.area} ${p.registro} ${p.status} ${p.turmas.join(" ")}`;
      return normalize(base).includes(q);
    });
  }, [filtro, professores]);

  const handleCreate = (data: Omit<Professor, "id" | "turmas">) => {
    setProfessores((prev) => {
      const nextId = (prev.reduce((max, p) => Math.max(max, p.id), 0) || 0) + 1;
      return [{ id: nextId, ...data, turmas: [] }, ...prev];
    });
    toast.success("Professor cadastrado (protótipo).");
  };

  const handleUpdate = (id: number, data: Omit<Professor, "id" | "turmas">) => {
    setProfessores((prev) => prev.map((p) => (p.id === id ? { ...p, ...data } : p)));
    toast.success("Professor atualizado (protótipo).");
  };

  const handleRemove = (id: number) => {
    setProfessores((prev) => prev.filter((p) => p.id !== id));
    toast.success("Professor removido (protótipo).");
  };

  const toggleTurma = (id: number, turma: string) => {
    setProfessores((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const has = p.turmas.includes(turma);
        const turmas = has ? p.turmas.filter((t) => t !== turma) : [...p.turmas, turma];
        return { ...p, turmas: uniqueTurmas(turmas) };
      }),
    );
    toast.success("Atribuição atualizada (protótipo).");
  };

  return (
    <div className="space-y-6">
      <DashboardCard title="Cadastrar professor" description="Dados profissionais e status">
        <ProfessorForm
          initial={{
            nome: "",
            email: "",
            telefone: "",
            area: "",
            registro: "",
            status: "Ativo",
          }}
          submitLabel="Salvar"
          onSubmit={handleCreate}
        />
      </DashboardCard>

      <DashboardCard title="Professores cadastrados" description="Listagem, edição e atribuição a turmas">
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between mb-4">
          <div className="space-y-2">
            <Label htmlFor="filtro-prof">Buscar</Label>
            <Input
              id="filtro-prof"
              value={filtro}
              onChange={(e) => setFiltro(e.target.value)}
              placeholder="Nome, e-mail, área, registro, turma..."
              className="sm:w-[360px]"
            />
          </div>
          <div className="text-xs text-muted-foreground">
            Total: <span className="font-semibold text-foreground">{professoresFiltrados.length}</span>
          </div>
        </div>

        <TabelaResponsiva
          columns={[
            { header: "Nome", accessor: "nome", cell: (r) => <span className="font-bold">{r.nome}</span> },
            { header: "Área", accessor: "area" },
            { header: "Registro", accessor: "registro" },
            { header: "E-mail", accessor: "email" },
            {
              header: "Status",
              accessor: "status",
              cell: (r) => <Badge variant={r.status === "Ativo" ? "secondary" : "outline"}>{r.status}</Badge>,
            },
            {
              header: "Turmas",
              accessor: "turmas",
              cell: (r) => (
                <div className="flex flex-wrap gap-1">
                  {r.turmas?.length ? (
                    r.turmas.map((t: string) => (
                      <Badge key={t} variant="outline" className="text-[10px]">
                        {t}
                      </Badge>
                    ))
                  ) : (
                    <span className="text-xs text-muted-foreground">—</span>
                  )}
                </div>
              ),
            },
            {
              header: "",
              accessor: "id",
              cell: (r) => (
                <div className="flex flex-col sm:flex-row gap-2 sm:justify-end">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button size="sm" variant="outline">
                        Editar
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Editar professor</DialogTitle>
                        <DialogDescription>Atualize dados e status (protótipo).</DialogDescription>
                      </DialogHeader>
                      <ProfessorForm
                        initial={{
                          nome: r.nome,
                          email: r.email,
                          telefone: r.telefone ?? "",
                          area: r.area,
                          registro: r.registro,
                          status: r.status as ProfessorStatus,
                        }}
                        submitLabel="Salvar alterações"
                        onSubmit={(data) => handleUpdate(r.id as number, data)}
                      />
                    </DialogContent>
                  </Dialog>

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button size="sm">Atribuir turmas</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Atribuir a turmas</DialogTitle>
                        <DialogDescription>
                          Vincule o professor a turmas para acesso à chamada digital (protótipo).
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-3">
                        {turmasDisponiveis.map((t) => {
                          const checked = (r.turmas as string[]).includes(t);
                          return (
                            <label key={t} className="flex items-center gap-3 rounded-lg border p-3">
                              <Checkbox checked={checked} onCheckedChange={() => toggleTurma(r.id as number, t)} />
                              <div className="min-w-0">
                                <div className="font-semibold text-sm truncate">{t}</div>
                                <div className="text-xs text-muted-foreground">Turma</div>
                              </div>
                            </label>
                          );
                        })}
                      </div>
                      <DialogFooter>
                        <Button variant="outline" type="button">
                          Fechar
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button size="sm" variant="destructive">
                        Remover
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Remover professor</DialogTitle>
                        <DialogDescription>
                          Esta ação é apenas para demonstração do protótipo (sem persistência).
                        </DialogDescription>
                      </DialogHeader>
                      <DialogFooter>
                        <Button variant="outline" type="button">
                          Cancelar
                        </Button>
                        <Button variant="destructive" type="button" onClick={() => handleRemove(r.id as number)}>
                          Remover
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              ),
            },
          ]}
          data={professoresFiltrados as any[]}
        />
      </DashboardCard>
    </div>
  );
}

