import React, { useMemo, useState } from "react";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
import {
  mockAlunosSecretaria,
  mockDocumentosAluno,
  mockEmissoesDocumentos,
  mockRepositorioInstitucional,
} from "@/lib/mockData";

type DocumentoAluno = {
  alunoId: number;
  tipo: string;
  nomeArquivo: string;
  data: string;
  origem: "Aluno" | "Secretaria";
};

type DocumentoInstitucional = {
  id: number;
  categoria: string;
  titulo: string;
  nomeArquivo: string;
  data: string;
};

type EmissaoDocumento = {
  id: number;
  alunoId: number;
  aluno: string;
  tipo: string;
  data: string;
  status: string;
};

function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

export function SecretariaDocumentos() {
  const alunos = useMemo(
    () =>
      (mockAlunosSecretaria as any[])
        .map((a) => ({ id: a.id as number, nome: a.nome as string }))
        .sort((a, b) => a.nome.localeCompare(b.nome)),
    [],
  );

  const [alunoId, setAlunoId] = useState<number>(alunos[0]?.id ?? 1);
  const [docsAluno, setDocsAluno] = useState<DocumentoAluno[]>(
    mockDocumentosAluno as unknown as DocumentoAluno[],
  );

  const [tipoDoc, setTipoDoc] = useState("Atestado");
  const [arquivoAluno, setArquivoAluno] = useState<File | null>(null);

  const docsDoAluno = useMemo(() => {
    return docsAluno
      .filter((d) => d.alunoId === alunoId)
      .slice()
      .sort((a, b) => b.data.localeCompare(a.data));
  }, [alunoId, docsAluno]);

  const handleUploadAluno = (e: React.FormEvent) => {
    e.preventDefault();
    if (!arquivoAluno) {
      toast.error("Selecione um arquivo.");
      return;
    }
    const novo: DocumentoAluno = {
      alunoId,
      tipo: tipoDoc,
      nomeArquivo: arquivoAluno.name,
      data: new Date().toLocaleDateString("pt-BR"),
      origem: "Secretaria",
    };
    setDocsAluno((prev) => [novo, ...prev]);
    toast.success("Documento anexado na ficha do aluno (protótipo).");
    setArquivoAluno(null);
  };

  const handleDownloadAluno = (d: DocumentoAluno) => {
    toast.success(`Download iniciado: ${d.nomeArquivo} (protótipo).`);
  };

  const handleRemoverAluno = (d: DocumentoAluno) => {
    setDocsAluno((prev) =>
      prev.filter(
        (x) =>
          !(
            x.alunoId === d.alunoId &&
            x.nomeArquivo === d.nomeArquivo &&
            x.tipo === d.tipo &&
            x.data === d.data
          ),
      ),
    );
    toast.success("Documento removido da ficha do aluno (protótipo).");
  };

  const [repo, setRepo] = useState<DocumentoInstitucional[]>(
    mockRepositorioInstitucional as unknown as DocumentoInstitucional[],
  );
  const [repoBusca, setRepoBusca] = useState("");
  const [repoCategoria, setRepoCategoria] = useState("todas");
  const [repoTitulo, setRepoTitulo] = useState("");
  const [repoArq, setRepoArq] = useState<File | null>(null);
  const [repoCatNovo, setRepoCatNovo] = useState("Modelos");

  const categoriasRepo = useMemo(() => {
    const unique = Array.from(new Set(repo.map((r) => r.categoria)));
    return unique.sort((a, b) => a.localeCompare(b));
  }, [repo]);

  const repoFiltrado = useMemo(() => {
    const q = normalize(repoBusca);
    return repo
      .filter((r) => (repoCategoria === "todas" ? true : r.categoria === repoCategoria))
      .filter((r) => (q ? normalize(`${r.titulo} ${r.nomeArquivo} ${r.categoria}`).includes(q) : true))
      .slice()
      .sort((a, b) => b.data.localeCompare(a.data));
  }, [repo, repoBusca, repoCategoria]);

  const handleUploadRepo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!repoTitulo.trim()) {
      toast.error("Informe o título do documento.");
      return;
    }
    if (!repoArq) {
      toast.error("Selecione um arquivo.");
      return;
    }
    setRepo((prev) => {
      const nextId = (prev.reduce((m, x) => Math.max(m, x.id), 0) || 0) + 1;
      const novo: DocumentoInstitucional = {
        id: nextId,
        categoria: repoCatNovo,
        titulo: repoTitulo.trim(),
        nomeArquivo: repoArq.name,
        data: new Date().toLocaleDateString("pt-BR"),
      };
      return [novo, ...prev];
    });
    toast.success("Documento publicado no repositório institucional (protótipo).");
    setRepoTitulo("");
    setRepoArq(null);
    setRepoCatNovo("Modelos");
  };

  const handleDownloadRepo = (r: DocumentoInstitucional) => {
    toast.success(`Download iniciado: ${r.nomeArquivo} (protótipo).`);
  };

  const handleRemoverRepo = (id: number) => {
    setRepo((prev) => prev.filter((r) => r.id !== id));
    toast.success("Documento removido do repositório (protótipo).");
  };

  const [emissoes, setEmissoes] = useState<EmissaoDocumento[]>(
    mockEmissoesDocumentos as unknown as EmissaoDocumento[],
  );
  const [emissaoAlunoId, setEmissaoAlunoId] = useState<number>(alunos[0]?.id ?? 1);
  const [emissaoTipo, setEmissaoTipo] = useState<string>("Declaração de Matrícula");

  const handleEmitir = () => {
    const aluno = alunos.find((a) => a.id === emissaoAlunoId);
    const now = new Date();
    setEmissoes((prev) => {
      const nextId = (prev.reduce((m, x) => Math.max(m, x.id), 0) || 0) + 1;
      return [
        {
          id: nextId,
          alunoId: emissaoAlunoId,
          aluno: aluno?.nome ?? "Aluno",
          tipo: emissaoTipo,
          data: now.toLocaleDateString("pt-BR"),
          status: "Gerado",
        },
        ...prev,
      ];
    });
    toast.success("Documento emitido automaticamente (protótipo).");
  };

  const handleBaixarEmissao = (e: EmissaoDocumento) => {
    toast.success(`Download iniciado: ${e.tipo} (${e.aluno}) (protótipo).`);
  };

  const handleRemoverEmissao = (id: number) => {
    setEmissoes((prev) => prev.filter((x) => x.id !== id));
    toast.success("Emissão removida do histórico (protótipo).");
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="aluno">
        <TabsList className="w-full sm:w-auto">
          <TabsTrigger value="aluno">Documentos do aluno</TabsTrigger>
          <TabsTrigger value="emissao">Emissão</TabsTrigger>
          <TabsTrigger value="repo">Repositório institucional</TabsTrigger>
        </TabsList>

        <TabsContent value="aluno" className="space-y-6">
          <DashboardCard
            title="Área documental do aluno"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              <div className="space-y-2 md:col-span-1">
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

              <div className="space-y-2 md:col-span-2">
                <form onSubmit={handleUploadAluno} className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
                  <div className="space-y-2">
                    <Label>Tipo</Label>
                    <Select value={tipoDoc} onValueChange={setTipoDoc}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Atestado">Atestado</SelectItem>
                        <SelectItem value="Justificativa">Justificativa</SelectItem>
                        <SelectItem value="Declaração">Declaração</SelectItem>
                        <SelectItem value="Outros">Outros</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label>Arquivo</Label>
                    <Input
                      type="file"
                      accept=".pdf,image/*,.doc,.docx"
                      onChange={(e) => setArquivoAluno(e.target.files?.[0] ?? null)}
                    />
                  </div>
                  <div className="sm:col-span-3 flex justify-end">
                    <Button type="submit">Anexar ao aluno</Button>
                  </div>
                </form>
              </div>
            </div>
          </DashboardCard>

          <DashboardCard title="Documentos vinculados" description="Histórico e downloads">
            <TabelaResponsiva
              columns={[
                { header: "Tipo", accessor: "tipo", cell: (r) => <Badge variant="outline">{r.tipo}</Badge> },
                { header: "Arquivo", accessor: "nomeArquivo", cell: (r) => <span className="font-semibold">{r.nomeArquivo}</span> },
                { header: "Data", accessor: "data" },
                { header: "Origem", accessor: "origem", cell: (r) => <Badge variant={r.origem === "Aluno" ? "secondary" : "outline"}>{r.origem}</Badge> },
                {
                  header: "",
                  accessor: "nomeArquivo",
                  cell: (r) => (
                    <div className="flex flex-col sm:flex-row gap-2 sm:justify-end">
                      <Button size="sm" variant="outline" onClick={() => handleDownloadAluno(r)}>
                        Baixar
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => handleRemoverAluno(r)}>
                        Remover
                      </Button>
                    </div>
                  ),
                },
              ]}
              data={docsDoAluno as any[]}
            />
          </DashboardCard>
        </TabsContent>

        <TabsContent value="emissao" className="space-y-6">
          <DashboardCard
            title="Emissão de documentos"
            description="Emissão automática de certificados e declarações (protótipo)"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              <div className="space-y-2">
                <Label>Aluno</Label>
                <Select value={String(emissaoAlunoId)} onValueChange={(v) => setEmissaoAlunoId(Number(v))}>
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
                <Label>Tipo</Label>
                <Select value={emissaoTipo} onValueChange={setEmissaoTipo}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Declaração de Matrícula">Declaração de Matrícula</SelectItem>
                    <SelectItem value="Declaração de Frequência">Declaração de Frequência</SelectItem>
                    <SelectItem value="Certificado">Certificado</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex justify-end">
                <Button onClick={handleEmitir}>Emitir</Button>
              </div>
            </div>
          </DashboardCard>

          <DashboardCard title="Histórico de emissões" description="Gerados e downloads">
            <TabelaResponsiva
              columns={[
                { header: "Aluno", accessor: "aluno", cell: (r) => <span className="font-semibold">{r.aluno}</span> },
                { header: "Tipo", accessor: "tipo", cell: (r) => <Badge variant="outline">{r.tipo}</Badge> },
                { header: "Data", accessor: "data" },
                { header: "Status", accessor: "status", cell: (r) => <Badge variant="secondary">{r.status}</Badge> },
                {
                  header: "",
                  accessor: "id",
                  cell: (r) => (
                    <div className="flex flex-col sm:flex-row gap-2 sm:justify-end">
                      <Button size="sm" variant="outline" onClick={() => handleBaixarEmissao(r as EmissaoDocumento)}>
                        Baixar
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => handleRemoverEmissao((r as EmissaoDocumento).id)}>
                        Remover
                      </Button>
                    </div>
                  ),
                },
              ]}
              data={emissoes as any[]}
            />
          </DashboardCard>
        </TabsContent>

        <TabsContent value="repo" className="space-y-6">
          <DashboardCard
            title="Repositório de documentos institucionais"
          >
            <form onSubmit={handleUploadRepo} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
              <div className="space-y-2">
                <Label>Categoria</Label>
                <Select value={repoCatNovo} onValueChange={setRepoCatNovo}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Modelos">Modelos</SelectItem>
                    <SelectItem value="Políticas">Políticas</SelectItem>
                    <SelectItem value="Calendário">Calendário</SelectItem>
                    <SelectItem value="Outros">Outros</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="repo-titulo">Título</Label>
                <Input
                  id="repo-titulo"
                  value={repoTitulo}
                  onChange={(e) => setRepoTitulo(e.target.value)}
                  placeholder="Ex.: Modelo de Declaração"
                />
              </div>
              <div className="space-y-2">
                <Label>Arquivo</Label>
                <Input type="file" onChange={(e) => setRepoArq(e.target.files?.[0] ?? null)} />
              </div>
              <div className="md:col-span-4 flex justify-end">
                <Button type="submit">Publicar</Button>
              </div>
            </form>
          </DashboardCard>

          <DashboardCard title="Documentos institucionais" description="Busca, filtro e downloads">
            <div className="flex flex-col md:flex-row gap-3 md:items-end md:justify-between mb-4">
              <div className="space-y-2">
                <Label>Categoria</Label>
                <Select value={repoCategoria} onValueChange={setRepoCategoria}>
                  <SelectTrigger className="md:w-[220px]">
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todas">Todas</SelectItem>
                    {categoriasRepo.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 md:flex-1 md:max-w-[520px]">
                <Label htmlFor="repo-busca">Buscar</Label>
                <Input
                  id="repo-busca"
                  value={repoBusca}
                  onChange={(e) => setRepoBusca(e.target.value)}
                  placeholder="Título, categoria, arquivo..."
                />
              </div>
              <div className="text-xs text-muted-foreground">
                Total: <span className="font-semibold text-foreground">{repoFiltrado.length}</span>
              </div>
            </div>

            <TabelaResponsiva
              columns={[
                { header: "Categoria", accessor: "categoria", cell: (r) => <Badge variant="outline">{r.categoria}</Badge> },
                { header: "Título", accessor: "titulo", cell: (r) => <span className="font-bold">{r.titulo}</span> },
                { header: "Arquivo", accessor: "nomeArquivo" },
                { header: "Data", accessor: "data" },
                {
                  header: "",
                  accessor: "id",
                  cell: (r) => (
                    <div className="flex flex-col sm:flex-row gap-2 sm:justify-end">
                      <Button size="sm" variant="outline" onClick={() => handleDownloadRepo(r)}>
                        Baixar
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => handleRemoverRepo(r.id as number)}>
                        Remover
                      </Button>
                    </div>
                  ),
                },
              ]}
              data={repoFiltrado as any[]}
            />
          </DashboardCard>
        </TabsContent>
      </Tabs>
    </div>
  );
}

