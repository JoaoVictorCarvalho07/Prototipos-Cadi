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
import { mockColaboradoresSecretaria } from "@/lib/mockData";

type ColaboradorStatus = "Ativo" | "Em análise" | "Inativo";

type Colaborador = {
  id: number;
  nome: string;
  email: string;
  telefone: string;
  categoria: string;
  status: ColaboradorStatus;
};

const categorias = ["Voluntário", "Psicólogo", "Limpeza", "Administrativo", "Outros"] as const;

function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

function validate(c: Omit<Colaborador, "id">) {
  if (!c.nome.trim()) return "Informe o nome.";
  if (!c.email.trim() || !c.email.includes("@")) return "Informe um e-mail válido.";
  if (!c.categoria.trim()) return "Selecione a categoria.";
  return null;
}

function ColaboradorForm({
  initial,
  submitLabel,
  onSubmit,
}: {
  initial: Omit<Colaborador, "id">;
  submitLabel: string;
  onSubmit: (data: Omit<Colaborador, "id">) => void;
}) {
  const [nome, setNome] = useState(initial.nome);
  const [email, setEmail] = useState(initial.email);
  const [telefone, setTelefone] = useState(initial.telefone);
  const [categoria, setCategoria] = useState(initial.categoria);
  const [status, setStatus] = useState<ColaboradorStatus>(initial.status);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { nome, email, telefone, categoria, status };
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
          <Label htmlFor="col-nome">Nome</Label>
          <Input id="col-nome" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Ex.: Mariana Alves" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="col-email">E-mail</Label>
          <Input id="col-email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nome@cadi.org.br" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="col-tel">Telefone</Label>
          <Input id="col-tel" value={telefone} onChange={(e) => setTelefone(e.target.value)} placeholder="(00) 00000-0000" />
        </div>
        <div className="space-y-2">
          <Label>Categoria</Label>
          <Select value={categoria} onValueChange={setCategoria}>
            <SelectTrigger>
              <SelectValue placeholder="Selecione" />
            </SelectTrigger>
            <SelectContent>
              {categorias.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Status</Label>
          <Select value={status} onValueChange={(v) => setStatus(v as ColaboradorStatus)}>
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

export function SecretariaColaboradores() {
  const [colaboradores, setColaboradores] = useState<Colaborador[]>(
    mockColaboradoresSecretaria as unknown as Colaborador[],
  );
  const [filtro, setFiltro] = useState("");
  const [categoriaFiltro, setCategoriaFiltro] = useState<string>("todas");

  const dados = useMemo(() => {
    const q = normalize(filtro);
    return colaboradores
      .filter((c) => (categoriaFiltro === "todas" ? true : c.categoria === categoriaFiltro))
      .filter((c) => (q ? normalize(`${c.nome} ${c.email} ${c.telefone} ${c.categoria} ${c.status}`).includes(q) : true));
  }, [categoriaFiltro, colaboradores, filtro]);

  const handleCreate = (data: Omit<Colaborador, "id">) => {
    setColaboradores((prev) => {
      const nextId = (prev.reduce((max, c) => Math.max(max, c.id), 0) || 0) + 1;
      return [{ id: nextId, ...data }, ...prev];
    });
    toast.success("Colaborador cadastrado (protótipo).");
  };

  const handleUpdate = (id: number, data: Omit<Colaborador, "id">) => {
    setColaboradores((prev) => prev.map((c) => (c.id === id ? { ...c, ...data } : c)));
    toast.success("Colaborador atualizado (protótipo).");
  };

  const handleRemove = (id: number) => {
    setColaboradores((prev) => prev.filter((c) => c.id !== id));
    toast.success("Colaborador removido (protótipo).");
  };

  return (
    <div className="space-y-6">
      <DashboardCard title="Cadastro de colaboradores">
        <ColaboradorForm
          initial={{ nome: "", email: "", telefone: "", categoria: "Voluntário", status: "Ativo" }}
          submitLabel="Salvar"
          onSubmit={handleCreate}
        />
      </DashboardCard>

      <DashboardCard title="Colaboradores cadastrados" description="Filtro por categoria e busca">
        <div className="flex flex-col md:flex-row gap-3 md:items-end md:justify-between mb-4">
          <div className="space-y-2">
            <Label>Categoria</Label>
            <Select value={categoriaFiltro} onValueChange={setCategoriaFiltro}>
              <SelectTrigger className="md:w-[220px]">
                <SelectValue placeholder="Selecione" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todas">Todas</SelectItem>
                {categorias.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2 md:flex-1 md:max-w-[420px]">
            <Label htmlFor="col-busca">Buscar</Label>
            <Input id="col-busca" value={filtro} onChange={(e) => setFiltro(e.target.value)} placeholder="Nome, e-mail, telefone..." />
          </div>
          <div className="text-xs text-muted-foreground">
            Total: <span className="font-semibold text-foreground">{dados.length}</span>
          </div>
        </div>

        <TabelaResponsiva
          columns={[
            { header: "Nome", accessor: "nome", cell: (r) => <span className="font-bold">{r.nome}</span> },
            { header: "Categoria", accessor: "categoria", cell: (r) => <Badge variant="outline">{r.categoria}</Badge> },
            { header: "E-mail", accessor: "email" },
            { header: "Telefone", accessor: "telefone" },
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
                        <DialogTitle>Editar colaborador</DialogTitle>
                        <DialogDescription>Atualize dados e categoria (protótipo).</DialogDescription>
                      </DialogHeader>
                      <ColaboradorForm
                        initial={{
                          nome: r.nome,
                          email: r.email,
                          telefone: r.telefone ?? "",
                          categoria: r.categoria,
                          status: r.status as ColaboradorStatus,
                        }}
                        submitLabel="Salvar alterações"
                        onSubmit={(data) => handleUpdate(r.id as number, data)}
                      />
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

