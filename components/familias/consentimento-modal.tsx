"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle2, FileSignature, ShieldCheck, ScrollText, X } from "lucide-react";
import { toast } from "sonner";

import { cn } from "@/lib/utils";

interface ConsentimentoModalProps {
  trigger?: React.ReactNode;
}

export function ConsentimentoModal({ trigger }: ConsentimentoModalProps) {
  const [open, setOpen] = React.useState(false);
  const [step, setStep] = React.useState<"termo" | "dados" | "confirmacao">("termo");
  const [acceptedClauses, setAcceptedClauses] = React.useState({
    c1: false,
    c2: false,
    c3: false,
  });
  const [aluno, setAluno] = React.useState({ nome: "", data: "", escola: "" });
  const [responsavel, setResponsavel] = React.useState({ nome: "", cpf: "", email: "" });

  const allAccepted = acceptedClauses.c1 && acceptedClauses.c2 && acceptedClauses.c3;
  const dadosValidos =
    aluno.nome.length > 2 &&
    aluno.data.length > 0 &&
    aluno.escola.length > 2 &&
    responsavel.nome.length > 2 &&
    responsavel.cpf.length >= 11 &&
    responsavel.email.includes("@");

  const reset = () => {
    setStep("termo");
    setAcceptedClauses({ c1: false, c2: false, c3: false });
    setAluno({ nome: "", data: "", escola: "" });
    setResponsavel({ nome: "", cpf: "", email: "" });
  };

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) setTimeout(reset, 250);
  };

  const handleAssinar = () => {
    setStep("confirmacao");
    toast.success("Consentimento registrado!", {
      description: "Voce recebera uma copia por e-mail.",
    });
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {trigger ?? (
          <Button size="lg">
            <FileSignature className="h-4 w-4" />
            Visualizar termo de consentimento
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-aurora-emerald" />
            Termo de Consentimento Digital
          </DialogTitle>
          <DialogDescription>
            Mockup interativo do fluxo de aceite. Versao final do documento sera enviada por
            e-mail apos a implantacao.
          </DialogDescription>
        </DialogHeader>

        {/* Stepper */}
        <ol className="mt-2 flex items-center gap-2 text-xs">
          {(["termo", "dados", "confirmacao"] as const).map((s, i) => (
            <React.Fragment key={s}>
              <li
                className={cn(
                  "flex items-center gap-2 rounded-full px-3 py-1 font-semibold transition-colors",
                  step === s
                    ? "bg-aurora-emerald text-white"
                    : "bg-muted text-muted-foreground"
                )}
              >
                <span className="font-mono">{i + 1}</span>
                {s === "termo" ? "Termo" : s === "dados" ? "Dados" : "Confirmacao"}
              </li>
              {i < 2 ? (
                <span className="h-px flex-1 bg-border" aria-hidden />
              ) : null}
            </React.Fragment>
          ))}
        </ol>

        <div className="mt-4 max-h-[55vh] overflow-y-auto rounded-xl border border-border bg-muted/30 p-5">
          {step === "termo" && (
            <div className="space-y-5 text-sm">
              <div>
                <h4 className="font-display text-base font-semibold text-foreground">
                  1. Identificacao do programa
                </h4>
                <p className="mt-1.5 text-muted-foreground">
                  O programa <strong>Sorriso em Movimento</strong> oferece atendimento
                  odontologico preventivo, voluntario e gratuito, realizado em unidade movel
                  instalada nas dependencias da unidade escolar parceira, por equipe
                  supervisionada por cirurgiao-dentista responsavel tecnico.
                </p>
              </div>

              <div>
                <h4 className="font-display text-base font-semibold text-foreground">
                  2. Procedimentos cobertos
                </h4>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-muted-foreground">
                  <li>Avaliacao clinica e levantamento de necessidades;</li>
                  <li>Profilaxia (limpeza) e aplicacao topica de fluor;</li>
                  <li>Educacao em higiene bucal e orientacao alimentar;</li>
                  <li>Encaminhamento para servicos de maior complexidade, se necessario.</li>
                </ul>
              </div>

              <div>
                <h4 className="font-display text-base font-semibold text-foreground">
                  3. Biosseguranca e privacidade
                </h4>
                <p className="mt-1.5 text-muted-foreground">
                  Todos os instrumentais sao esterilizados em autoclave Classe B e os
                  materiais de uso unico, descartados conforme resolucao RDC/Anvisa. Os dados
                  do aluno sao tratados conforme a LGPD e utilizados apenas para fins do
                  programa.
                </p>
              </div>

              <div className="rounded-xl border-2 border-dashed border-border bg-white p-4">
                <h4 className="font-display text-base font-semibold text-foreground">
                  Para prosseguir, confirme a leitura:
                </h4>
                <div className="mt-3 space-y-2.5">
                  {[
                    { id: "c1", label: "Li e compreendi os procedimentos cobertos." },
                    {
                      id: "c2",
                      label: "Autorizo o atendimento preventivo do meu filho(a) na van.",
                    },
                    {
                      id: "c3",
                      label:
                        "Estou ciente de que posso revogar este consentimento a qualquer momento.",
                    },
                  ].map((c) => (
                    <label
                      key={c.id}
                      className="flex cursor-pointer items-start gap-3 rounded-lg p-2 hover:bg-muted/60"
                    >
                      <Checkbox
                        checked={acceptedClauses[c.id as keyof typeof acceptedClauses]}
                        onCheckedChange={(v) =>
                          setAcceptedClauses((s) => ({ ...s, [c.id]: !!v }))
                        }
                        className="mt-0.5"
                      />
                      <span className="text-sm leading-relaxed text-foreground/90">
                        {c.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === "dados" && (
            <div className="space-y-5 text-sm">
              <div>
                <h4 className="font-display text-base font-semibold">Dados do aluno</h4>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <Label className="mb-1.5 block">Nome completo</Label>
                    <Input
                      value={aluno.nome}
                      onChange={(e) => setAluno((s) => ({ ...s, nome: e.target.value }))}
                      placeholder="Nome do aluno(a)"
                    />
                  </div>
                  <div>
                    <Label className="mb-1.5 block">Data de nascimento</Label>
                    <Input
                      type="date"
                      value={aluno.data}
                      onChange={(e) => setAluno((s) => ({ ...s, data: e.target.value }))}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <Label className="mb-1.5 block">Escola</Label>
                    <Input
                      value={aluno.escola}
                      onChange={(e) => setAluno((s) => ({ ...s, escola: e.target.value }))}
                      placeholder="Nome da escola"
                    />
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-display text-base font-semibold">Dados do responsavel</h4>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <Label className="mb-1.5 block">Nome completo</Label>
                    <Input
                      value={responsavel.nome}
                      onChange={(e) => setResponsavel((s) => ({ ...s, nome: e.target.value }))}
                      placeholder="Nome do responsavel"
                    />
                  </div>
                  <div>
                    <Label className="mb-1.5 block">CPF</Label>
                    <Input
                      inputMode="numeric"
                      value={responsavel.cpf}
                      onChange={(e) => setResponsavel((s) => ({ ...s, cpf: e.target.value }))}
                      placeholder="000.000.000-00"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <Label className="mb-1.5 block">E-mail para receber a copia</Label>
                    <Input
                      type="email"
                      value={responsavel.email}
                      onChange={(e) => setResponsavel((s) => ({ ...s, email: e.target.value }))}
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === "confirmacao" && (
            <div className="space-y-5 text-sm">
              <div className="rounded-2xl bg-emerald-50 p-6 text-center">
                <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h4 className="mt-4 font-display text-lg font-semibold text-emerald-900">
                  Consentimento registrado
                </h4>
                <p className="mt-2 text-emerald-800">
                  Uma copia sera enviada para{" "}
                  <strong className="font-semibold">{responsavel.email}</strong> e a escola
                  sera notificada.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-white p-4">
                <h5 className="font-display text-sm font-semibold">Resumo do registro</h5>
                <dl className="mt-2 grid grid-cols-1 gap-1.5 text-xs sm:grid-cols-2">
                  <Summary label="Aluno" value={aluno.nome} />
                  <Summary label="Data nasc." value={aluno.data} />
                  <Summary label="Escola" value={aluno.escola} />
                  <Summary label="Responsavel" value={responsavel.nome} />
                  <Summary label="CPF" value={maskCpf(responsavel.cpf)} />
                  <Summary label="E-mail" value={responsavel.email} />
                </dl>
              </div>
            </div>
          )}
        </div>

        <DialogFooter className="gap-2 sm:justify-between">
          {step === "termo" && (
            <>
              <Button variant="ghost" onClick={() => setOpen(false)} className="sm:w-auto">
                <X className="h-4 w-4" />
                Cancelar
              </Button>
              <Button variant="aurora" onClick={() => setStep("dados")} disabled={!allAccepted}>
                Continuar
                <ScrollText className="h-4 w-4" />
              </Button>
            </>
          )}
          {step === "dados" && (
            <>
              <Button variant="ghost" onClick={() => setStep("termo")} className="sm:w-auto">
                Voltar
              </Button>
              <Button variant="aurora" onClick={handleAssinar} disabled={!dadosValidos}>
                Assinar eletronicamente
                <FileSignature className="h-4 w-4" />
              </Button>
            </>
          )}
          {step === "confirmacao" && (
            <>
              <span className="text-xs text-muted-foreground">Documento arquivado.</span>
              <Button variant="aurora" onClick={() => handleOpenChange(false)}>Fechar</Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Summary({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-2 border-b border-border/60 pb-1.5 sm:border-0 sm:pb-0">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-semibold text-foreground">{value || "—"}</dd>
    </div>
  );
}

function maskCpf(cpf: string) {
  if (!cpf) return "—";
  const digits = cpf.replace(/\D/g, "").slice(0, 11);
  return digits
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}
