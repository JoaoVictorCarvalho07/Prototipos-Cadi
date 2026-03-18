import React, { useMemo, useState } from "react";
import { toast } from "sonner";
import { DashboardCard } from "@/components/dashboard/DashboardCard";
import { TabelaResponsiva } from "@/components/dashboard/TabelaResponsiva";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import { mockUsuariosSecretaria } from "@/lib/mockData";

type UsuarioStatus = "Ativo" | "Em análise" | "Inativo";

type UsuarioSecretaria = {
  id: number;
  nome: string;
  email: string;
  status: UsuarioStatus;
};

function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

function validate(u: Omit<UsuarioSecretaria, "id">) {
  if (!u.nome.trim()) return "Informe o nome.";
  if (!u.email.trim() || !u.email.includes("@")) return "Informe um e-mail válido.";
  return null;
}

function UsuarioForm({
  initial,
  submitLabel,
  onSubmit,
}: {
  initial: Omit<UsuarioSecretaria, "id">;
  submitLabel: string;
  onSubmit: (data: Omit<UsuarioSecretaria, "id">) => void;
}) {
  const [nome, setNome] = useState(initial.nome);
  const [email, setEmail] = useState(initial.email);
  const [status, setStatus] = useState<UsuarioStatus>(initial.status);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { nome, email, status };
    const err = validate(payload);
    if (err) {
      toast.error(err);
      return;
    }
    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="usr-nome">Nome</Label>
          <Input id="usr-nome" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Ex.: Ana Secretaria" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="usr-email">E-mail</Label>
          <Input id="usr-email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nome@cadi.org.br" />
        </div>
        <div className="space-y-2">
          <Label>Status</Label>
          <Select value={status} onValueChange={(v) => setStatus(v as UsuarioStatus)}>
            <SelectTrigger>
              <SelectValue placeholder="Selecione" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Ativo">Ativo</SelectItem>
              <SelectItem value="Em análise">Em análise</SelectItem>
              <SelectItem value="Inativo">Inativo</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="flex justify-end">
        <Button type="submit">{submitLabel}</Button>
      </div>
    </form>
  );
}

export function GestaoUsuariosSecretaria() {
  const [usuarios, setUsuarios] = useState<UsuarioSecretaria[]>(
    mockUsuariosSecretaria as unknown as UsuarioSecretaria[],
  );
  const [busca, setBusca] = useState("");

  const dados = useMemo(() => {
    const q = normalize(busca);
    const base = usuarios.slice().sort((a, b) => a.nome.localeCompare(b.nome));
    if (!q) return base;
    return base.filter((u) => normalize(`${u.nome} ${u.email} ${u.status}`).includes(q));
  }, [busca, usuarios]);

  const handleCreate = (data: Omit<UsuarioSecretaria, "id">) => {
    setUsuarios((prev) => {
      const nextId = (prev.reduce((m, x) => Math.max(m, x.id), 0) || 0) + 1;
      return [{ id: nextId, ...data }, ...prev];
    });
    toast.success("Usuário de secretaria criado (protótipo).");
  };

  const handleUpdate = (id: number, data: Omit<UsuarioSecretaria, "id">) => {
    setUsuarios((prev) => prev.map((u) => (u.id === id ? { ...u, ...data } : u)));
    toast.success("Usuário atualizado (protótipo).");
  };

  const handleRemove = (id: number) => {
    setUsuarios((prev) => prev.filter((u) => u.id !== id));
    toast.success("Usuário removido (protótipo).");
  };

  return (
    <div className="space-y-6">
      <DashboardCard title="Gerenciar usuários da secretaria" description="CRUD de usuários com perfil secretaria (protótipo)">
        <UsuarioForm initial={{ nome: "", email: "", status: "Em análise" }} submitLabel="Criar usuário" onSubmit={handleCreate} />
      </DashboardCard>

      <DashboardCard title="Usuários cadastrados" description="Busca e manutenção">
        <div className="flex flex-col sm:flex-row gap-3 sm:items-end sm:justify-between mb-4">
          <div className="space-y-2">
            <Label htmlFor="usr-busca">Buscar</Label>
            <Input id="usr-busca" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Nome, e-mail, status..." className="sm:w-[360px]" />
          </div>
          <div className="text-xs text-muted-foreground">
            Total: <span className="font-semibold text-foreground">{dados.length}</span>
          </div>
        </div>

        <TabelaResponsiva
          columns={[
            { header: "Nome", accessor: "nome", cell: (r) => <span className="font-bold">{r.nome}</span> },
            { header: "E-mail", accessor: "email" },
            { header: "Status", accessor: "status", cell: (r) => <Badge variant={r.status === "Ativo" ? "secondary" : "outline"}>{r.status}</Badge> },
            {
              header: "",
              accessor: "id",
              cell: (r) => (
                <div className="flex flex-col sm:flex-row gap-2 sm:justify-end">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button size="sm" variant="outline">Editar</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Editar usuário</DialogTitle>
                        <DialogDescription>Ajuste dados e status (protótipo).</DialogDescription>
                      </DialogHeader>
                      <UsuarioForm
                        initial={{ nome: r.nome, email: r.email, status: r.status as UsuarioStatus }}
                        submitLabel="Salvar alterações"
                        onSubmit={(data) => handleUpdate(r.id as number, data)}
                      />
                      <DialogFooter />
                    </DialogContent>
                  </Dialog>
                  <Button size="sm" variant="destructive" onClick={() => handleRemove(r.id as number)}>
                    Remover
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

