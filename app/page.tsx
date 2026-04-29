"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Home, Package, Truck, MapPin, Phone, MessageSquare, AlertTriangle, CheckCircle, Clock, Users, FileText, Settings, Shield, Target, Workflow, ArrowRight, Star, Zap, Database } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { DownloadPptx } from "@/components/download-pptx"

const slides = [
  // Slide 0 - Capa
  {
    id: "cover",
    title: "Control Tower Monitoring LM",
    section: "Capa",
  },
  // Slide 1 - Visão Geral
  {
    id: "overview",
    title: "Visão Geral das 3 Frentes",
    section: "Introdução",
  },
  // SEÇÃO 1: CASE CENTER LM
  {
    id: "case-intro",
    title: "01 - Case Center LM + Reagendamento Bulky",
    section: "Case Center",
  },
  {
    id: "case-badaddress",
    title: "BAD_ADDRESS - O que é?",
    section: "Case Center",
  },
  {
    id: "case-flow",
    title: "Fluxo de Atendimento",
    section: "Case Center",
  },
  {
    id: "case-lgpd",
    title: "LGPD - Lei Geral de Proteção de Dados",
    section: "Case Center",
  },
  {
    id: "case-script",
    title: "Script de Atendimento",
    section: "Case Center",
  },
  {
    id: "case-closures",
    title: "Tipos de Encerramento",
    section: "Case Center",
  },
  {
    id: "case-bulky",
    title: "Casos Bulky",
    section: "Case Center",
  },
  {
    id: "case-reagendamento",
    title: "Reagendamento Bulky",
    section: "Case Center",
  },
  // SEÇÃO 2: MONITORING LM
  {
    id: "monitoring-intro",
    title: "02 - Monitoring LM",
    section: "Monitoring LM",
  },
  {
    id: "monitoring-rotinas",
    title: "Rotinas Diárias",
    section: "Monitoring LM",
  },
  {
    id: "monitoring-priorizacao",
    title: "Priorização de Rotas",
    section: "Monitoring LM",
  },
  {
    id: "monitoring-tempo-real",
    title: "Monitoramento em Tempo Real",
    section: "Monitoring LM",
  },
  {
    id: "monitoring-alertas",
    title: "Prevenção de Alertas",
    section: "Monitoring LM",
  },
  // SEÇÃO 3: COLETA DEVOS
  {
    id: "devos-intro",
    title: "03 - Coleta Devos",
    section: "Coleta Devos",
  },
  {
    id: "devos-oque",
    title: "O que é Devos com Coleta?",
    section: "Coleta Devos",
  },
  {
    id: "devos-rotina",
    title: "Rotina do Monitoramento",
    section: "Coleta Devos",
  },
  {
    id: "devos-ocorrencias",
    title: "Tratamento de Ocorrências",
    section: "Coleta Devos",
  },
  {
    id: "devos-fluxo-pos",
    title: "Fluxo Pós-Coleta",
    section: "Coleta Devos",
  },
  // Slide Final
  {
    id: "summary",
    title: "Resumo Executivo",
    section: "Conclusão",
  },
]

export default function Presentation() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1)
    }
  }

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1)
    }
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  const getSectionColor = (section: string) => {
    switch (section) {
      case "Case Center":
        return "bg-[#283277]"
      case "Monitoring LM":
        return "bg-[#FFE600]"
      case "Coleta Devos":
        return "bg-[#333333]"
      default:
        return "bg-[#CCCCCC]"
    }
  }

  const renderSlide = () => {
    const slide = slides[currentSlide]

    switch (slide.id) {
      case "cover":
        return <CoverSlide />
      case "overview":
        return <OverviewSlide goToSlide={goToSlide} />
      case "case-intro":
        return <CaseIntroSlide />
      case "case-badaddress":
        return <CaseBadAddressSlide />
      case "case-flow":
        return <CaseFlowSlide />
      case "case-lgpd":
        return <CaseLGPDSlide />
      case "case-script":
        return <CaseScriptSlide />
      case "case-closures":
        return <CaseClosuresSlide />
      case "case-bulky":
        return <CaseBulkySlide />
      case "case-reagendamento":
        return <CaseReagendamentoSlide />
      case "monitoring-intro":
        return <MonitoringIntroSlide />
      case "monitoring-rotinas":
        return <MonitoringRotinasSlide />
      case "monitoring-priorizacao":
        return <MonitoringPriorizacaoSlide />
      case "monitoring-tempo-real":
        return <MonitoringTempoRealSlide />
      case "monitoring-alertas":
        return <MonitoringAlertasSlide />
      case "devos-intro":
        return <DevosIntroSlide />
      case "devos-oque":
        return <DevosOQueSlide />
      case "devos-rotina":
        return <DevosRotinaSlide />
      case "devos-ocorrencias":
        return <DevosOcorrenciasSlide />
      case "devos-fluxo-pos":
        return <DevosFluxoPosSlide />
      case "summary":
        return <SummarySlide />
      default:
        return <div>Slide não encontrado</div>
    }
  }

  return (
    <div className="min-h-screen bg-[#1a1a2e] text-white flex flex-col">
      {/* Header */}
      <header className="border-b border-[#333333]/50 px-6 py-3 flex items-center justify-between bg-[#283277]/90 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#FFE600] flex items-center justify-center">
              <Package className="w-5 h-5 text-[#333333]" />
            </div>
            <span className="font-bold text-lg text-white">Mercado Livre</span>
          </div>
          <Badge variant="outline" className={`${getSectionColor(slides[currentSlide].section)} ${slides[currentSlide].section === "Monitoring LM" ? "text-[#333333]" : "text-white"} border-0`}>
            {slides[currentSlide].section}
          </Badge>
        </div>
        <div className="flex items-center gap-4 text-white/70">
          <span className="text-sm font-medium">
            {currentSlide + 1} / {slides.length}
          </span>
          <DownloadPptx />
        </div>
      </header>

      {/* Slide Content */}
      <main className="flex-1 overflow-auto p-6 md:p-10">
        {renderSlide()}
      </main>

      {/* Navigation */}
      <footer className="border-t border-[#333333]/50 px-6 py-4 bg-[#283277]/90 backdrop-blur-sm">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <Button
            variant="outline"
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="border-[#FFE600]/50 text-white hover:bg-[#FFE600] hover:text-[#333333] disabled:opacity-30"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Anterior
          </Button>

          {/* Progress dots */}
          <div className="hidden md:flex items-center gap-1">
            {slides.map((slide, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentSlide
                    ? `${getSectionColor(slide.section)} w-6`
                    : "bg-white/30 hover:bg-white/50"
                }`}
              />
            ))}
          </div>

          <Button
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
            className="bg-[#FFE600] text-[#333333] hover:bg-[#FFE600]/80 disabled:opacity-30 font-semibold"
          >
            Próximo
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </footer>
    </div>
  )
}

// Slide Components

function CoverSlide() {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center max-w-4xl mx-auto">
      <div className="mb-8">
        <div className="w-24 h-24 rounded-2xl bg-[#FFE600] flex items-center justify-center mx-auto mb-6 shadow-lg shadow-[#FFE600]/20">
          <Truck className="w-14 h-14 text-[#333333]" />
        </div>
        <h1 className="text-5xl md:text-6xl font-bold mb-4 text-[#FFE600]">
          Control Tower
        </h1>
        <h2 className="text-3xl md:text-4xl font-semibold text-white mb-2">
          Monitoring Last Mile
        </h2>
        <p className="text-xl text-[#CCCCCC]">Processos Operacionais — Visão Gerencial</p>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mb-8">
        <Badge className="bg-[#283277]/40 text-white border border-[#283277] px-4 py-2 text-sm">
          01 Case Center LM
        </Badge>
        <Badge className="bg-[#FFE600]/20 text-[#FFE600] border border-[#FFE600]/50 px-4 py-2 text-sm">
          02 Monitoring LM
        </Badge>
        <Badge className="bg-[#333333]/40 text-[#CCCCCC] border border-[#CCCCCC]/30 px-4 py-2 text-sm">
          03 Coleta Devos
        </Badge>
      </div>

      <p className="text-[#CCCCCC] text-sm">
        MLB • 2026
      </p>
    </div>
  )
}

function OverviewSlide({ goToSlide }: { goToSlide: (index: number) => void }) {
  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 text-center text-[#FFE600]">Estrutura da Operação</h2>
      <p className="text-[#CCCCCC] text-center mb-10 max-w-2xl mx-auto">
        Control Tower Monitoring LM — Visão Geral das 3 Frentes Operacionais
      </p>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="bg-[#1e1e32] border-[#283277]/50 hover:border-[#283277] transition-all cursor-pointer group" onClick={() => goToSlide(2)}>
          <CardHeader>
            <div className="w-12 h-12 rounded-xl bg-[#283277]/30 flex items-center justify-center mb-4 group-hover:bg-[#283277]/50 transition-colors">
              <MessageSquare className="w-6 h-6 text-white" />
            </div>
            <CardTitle className="text-xl text-white">01 - Case Center LM</CardTitle>
            <CardDescription className="text-[#CCCCCC]">Plataforma: CX ONE | Nível: MLB</CardDescription>
          </CardHeader>
          <CardContent className="text-[#CCCCCC] space-y-2 text-sm">
            <p>• Atendimento de ocorrências BAD_ADDRESS</p>
            <p>• 12 etapas de fluxo de atendimento</p>
            <p>• Regras LGPD, Bulky e Teste de Melhoria</p>
            <p>• Reagendamento Bulky Last Mile</p>
          </CardContent>
        </Card>

        <Card className="bg-[#1e1e32] border-[#FFE600]/30 hover:border-[#FFE600] transition-all cursor-pointer group" onClick={() => goToSlide(10)}>
          <CardHeader>
            <div className="w-12 h-12 rounded-xl bg-[#FFE600]/20 flex items-center justify-center mb-4 group-hover:bg-[#FFE600]/30 transition-colors">
              <Target className="w-6 h-6 text-[#FFE600]" />
            </div>
            <CardTitle className="text-xl text-white">02 - Monitoring LM</CardTitle>
            <CardDescription className="text-[#CCCCCC]">Operações: 10 SVCs | Nível: POC</CardDescription>
          </CardHeader>
          <CardContent className="text-[#CCCCCC] space-y-2 text-sm">
            <p>• Monitoramento de entregas em tempo real</p>
            <p>• Priorização: Sacas • Críticos • Alto Volume</p>
            <p>• Prevenção proativa de SLA e alertas</p>
            <p>• Análise de motoristas ofensores</p>
          </CardContent>
        </Card>

        <Card className="bg-[#1e1e32] border-[#CCCCCC]/30 hover:border-[#CCCCCC] transition-all cursor-pointer group" onClick={() => goToSlide(15)}>
          <CardHeader>
            <div className="w-12 h-12 rounded-xl bg-[#333333]/50 flex items-center justify-center mb-4 group-hover:bg-[#333333]/70 transition-colors">
              <Package className="w-6 h-6 text-[#FFE600]" />
            </div>
            <CardTitle className="text-xl text-white">03 - Coleta Devos</CardTitle>
            <CardDescription className="text-[#CCCCCC]">Ferramentas: Looker • Problem Solver</CardDescription>
          </CardHeader>
          <CardContent className="text-[#CCCCCC] space-y-2 text-sm">
            <p>• Coletas Bulky em residência do comprador</p>
            <p>• Monitoramento 09:00h às 22:00</p>
            <p>• Tratamento de 5 tipos de ocorrência</p>
            <p>• Fluxo RTS → FOS → XD → Seller</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function CaseIntroSlide() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-16 h-16 rounded-2xl bg-[#283277]/30 flex items-center justify-center">
          <MessageSquare className="w-8 h-8 text-white" />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-white">Case Center LM</h2>
          <p className="text-[#CCCCCC]">+ Reagendamento Bulky Last Mile</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card className="bg-[#1e1e32] border-[#283277]/30">
          <CardHeader>
            <CardTitle className="text-lg text-[#FFE600] flex items-center gap-2">
              <Target className="w-5 h-5" />
              Objetivo Principal
            </CardTitle>
          </CardHeader>
          <CardContent className="text-[#CCCCCC]">
            <p className="text-lg">
              Garantir a <span className="text-[#FFE600] font-semibold">entrega D0</span> com apoio do time nas tratativas de ocorrências BAD_ADDRESS
            </p>
          </CardContent>
        </Card>

        <Card className="bg-[#1e1e32] border-[#283277]/30">
          <CardHeader>
            <CardTitle className="text-lg text-[#FFE600] flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Plataforma
            </CardTitle>
          </CardHeader>
          <CardContent className="text-[#CCCCCC]">
            <p className="text-lg">
              <span className="text-[#FFE600] font-semibold">CX ONE</span> — Sistema de atendimento unificado para tratativa de casos
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-[#1e1e32] border-[#283277]/30">
        <CardHeader>
          <CardTitle className="text-lg text-white">Principais Funcionalidades</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#283277]/30 flex items-center justify-center flex-shrink-0">
                <Phone className="w-4 h-4 text-[#FFE600]" />
              </div>
              <div>
                <p className="font-medium text-white">Contato Telefônico</p>
                <p className="text-sm text-[#CCCCCC]">Ligações ao comprador</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#283277]/30 flex items-center justify-center flex-shrink-0">
                <MessageSquare className="w-4 h-4 text-[#FFE600]" />
              </div>
              <div>
                <p className="font-medium text-white">Melichat</p>
                <p className="text-sm text-[#CCCCCC]">Chat interno do Mercado Livre</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#283277]/30 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-4 h-4 text-[#FFE600]" />
              </div>
              <div>
                <p className="font-medium text-white">Address Tool</p>
                <p className="text-sm text-[#CCCCCC]">Correção de endereços</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function CaseBadAddressSlide() {
  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
        <MapPin className="w-8 h-8 text-[#FFE600]" />
        BAD_ADDRESS - O que é?
      </h2>

      <Card className="bg-gradient-to-br from-[#283277]/30 to-[#1e1e32] border-[#283277]/50 mb-8">
        <CardContent className="pt-6">
          <p className="text-lg text-white leading-relaxed">
            O caso é atribuído aos representantes de Last Mile após <span className="text-[#FFE600] font-semibold">10 minutos</span> da ocorrência lançada, caso não tenha retorno automático do cliente e/ou contato não encontrado.
          </p>
          <p className="text-[#CCCCCC] mt-4">
            Motorista lança ocorrência &quot;Endereço Incorreto&quot; ao tentar realizar entrega do pacote e alega não encontrar endereço devido algum erro de geolocalização.
          </p>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="bg-[#1e1e32] border-[#283277]/30">
          <CardHeader>
            <CardTitle className="text-lg text-[#FFE600] flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              Geolocalização Verificada
            </CardTitle>
          </CardHeader>
          <CardContent className="text-[#CCCCCC] space-y-3">
            <p>Indica que o motorista esteve fisicamente no endereço</p>
            <div className="bg-[#FFE600]/10 border border-[#FFE600]/30 rounded-lg p-3">
              <p className="text-[#FFE600] font-medium text-sm">
                → Encerrar IMEDIATAMENTE sem novo reagendamento
              </p>
              <p className="text-[#CCCCCC] text-sm mt-1">
                Não alterar coordenadas
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#1e1e32] border-[#283277]/30">
          <CardHeader>
            <CardTitle className="text-lg text-red-400 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              Ocorrência FAKE
            </CardTitle>
          </CardHeader>
          <CardContent className="text-[#CCCCCC] space-y-3">
            <p>Motorista não visitou o endereço conforme análise da rota</p>
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3">
              <p className="text-red-400 font-medium text-sm">
                → Fechar COM nova tentativa
              </p>
              <p className="text-[#CCCCCC] text-sm mt-1">
                &quot;Aproxime-se do endereço ou encerre com o motivo correto&quot;
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function CaseFlowSlide() {
  const steps = [
    { num: 1, title: "Distribuição CX ONE", desc: "Caso distribuído na bandeja automaticamente" },
    { num: 2, title: "Geolocalização Verificada", desc: "Verificar se motorista esteve no local" },
    { num: 3, title: "Rota 100%", desc: "Verificar se rota está concluída" },
    { num: 4, title: "Ocorrência Falsa", desc: "Verificar proximidade do motorista" },
    { num: 5, title: "Entregas Anteriores", desc: "Verificar histórico de entregas" },
    { num: 6, title: "Contato Telefônico", desc: "Ligar para o comprador" },
    { num: 7, title: "Melichat", desc: "Enviar mensagem via script padrão" },
    { num: 8, title: "Resposta do Comprador", desc: "Avaliar 6 cenários possíveis" },
    { num: 9, title: "Regras Bulky", desc: "Prioridade máxima na bandeja" },
    { num: 10, title: "Incidências", desc: "Fluxo próprio de encerramento" },
    { num: 11, title: "Período de Teste", desc: "Verificar regras do Teste de Melhoria" },
    { num: 12, title: "Encerramento", desc: "Selecionar motivo correto no CX ONE" },
  ]

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
        <Workflow className="w-8 h-8 text-[#FFE600]" />
        Fluxo de Atendimento - 12 Etapas
      </h2>

      <div className="grid md:grid-cols-4 gap-3">
        {steps.map((step, index) => (
          <div 
            key={step.num} 
            className="bg-[#1e1e32] border border-[#333333]/30 rounded-lg p-4 hover:border-blue-500/50 transition-all"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-sm font-bold text-slate-900">
                {step.num}
              </div>
              <h3 className="font-medium text-white text-sm">{step.title}</h3>
            </div>
            <p className="text-[#CCCCCC]/80 text-xs">{step.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function CaseLGPDSlide() {
  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
        <Shield className="w-8 h-8 text-[#FFE600]" />
        LGPD - Lei Geral de Proteção de Dados
      </h2>

      <Card className="bg-gradient-to-br from-red-500/10 to-slate-900 border-red-500/30 mb-8">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-6 h-6 text-red-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-red-400 mb-2">OBRIGATÓRIO</h3>
              <p className="text-white text-lg">
                O endereço do comprador <span className="font-bold text-red-400">NUNCA</span> pode ser enviado completo no Melichat ou por qualquer canal de atendimento.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="bg-[#1e1e32] border-[#333333]/30">
          <CardHeader>
            <CardTitle className="text-lg text-green-400">✓ Como fazer</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-[#283277]/20 rounded-lg p-4 font-mono text-sm">
              <p className="text-[#CCCCCC]/80">Exemplo no Melichat:</p>
              <p className="text-green-400 mt-2">&quot;Rua das F*****, nº 123, Ba*****, São Paulo&quot;</p>
            </div>
            <p className="text-[#CCCCCC] text-sm">
              Sempre mascarar com asteriscos - válido em TODOS os canais sem exceção
            </p>
          </CardContent>
        </Card>

        <Card className="bg-[#1e1e32] border-[#333333]/30">
          <CardHeader>
            <CardTitle className="text-lg text-red-400">✗ Proibido</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-[#283277]/20 rounded-lg p-4 font-mono text-sm">
              <p className="text-[#CCCCCC]/80">Nunca enviar assim:</p>
              <p className="text-red-400 mt-2 line-through">&quot;Rua das Flores, nº 123, Bairro Centro, São Paulo&quot;</p>
            </div>
            <p className="text-[#CCCCCC] text-sm">
              Não informar endereço completo por telefone ou chat
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function CaseScriptSlide() {
  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
        <FileText className="w-8 h-8 text-[#FFE600]" />
        Script de Atendimento via Melichat
      </h2>

      <Card className="bg-[#1e1e32] border-[#333333]/30 mb-6">
        <CardContent className="pt-6">
          <div className="bg-[#283277]/20 rounded-lg p-6 font-mono text-sm leading-relaxed">
            <p className="text-[#FFE600] mb-4">Olá, [nome]! 👋</p>
            <p className="text-[#CCCCCC] mb-4">Me chamo [nome] e sou do suporte de entregas do MercadoLivre.</p>
            <p className="text-[#CCCCCC] mb-4">Tivemos um problema para localizar seu endereço, precisamos de algumas validações.</p>
            <p className="text-[#CCCCCC]/80 mb-4">Tentativa de entrega no endereço: <span className="text-[#FFE600]">Rua [endereço com ***]</span></p>
            
            <div className="border-t border-slate-700 pt-4 mt-4 space-y-2">
              <p className="text-[#CCCCCC]">1 - O endereço está correto e tenho um ponto de referência para informar</p>
              <p className="text-[#CCCCCC]">2 - O endereço está correto, mas não tem ninguém para receber HOJE</p>
              <p className="text-[#CCCCCC]">3 - Entregar em um vizinho (informar endereço completo)</p>
              <p className="text-[#CCCCCC]">4 - O endereço está incorreto ou tenho um endereço alternativo (até 4km)</p>
              <p className="text-[#CCCCCC]">5 - Alinhei a entrega com o motorista para HOJE</p>
              <p className="text-[#CCCCCC]">6 - Não quero mais o produto</p>
            </div>

            <p className="text-orange-400 mt-4 font-bold">O motorista está próximo do local de entrega, por favor responda nos próximos 5 minutos!</p>
            <p className="text-slate-500 mt-4 text-xs">OBS: Para sua segurança não pediremos palavra-chave nesse chat, nem dados pessoais além de seu endereço.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function CaseClosuresSlide() {
  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
        <CheckCircle className="w-8 h-8 text-[#FFE600]" />
        Tipos de Encerramento de Casos
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="bg-[#1e1e32] border-red-500/30">
          <CardHeader>
            <CardTitle className="text-lg text-red-400 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              SEM Nova Tentativa
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="bg-[#283277]/20 rounded-lg p-3">
              <p className="text-white font-medium">O endereço fica muito distante</p>
              <p className="text-[#CCCCCC]/80">Endereço alternativo ultrapassa 4km</p>
            </div>
            <div className="bg-[#283277]/20 rounded-lg p-3">
              <p className="text-white font-medium">Entrega reprogramada</p>
              <p className="text-[#CCCCCC]/80">Cliente pode receber a partir de outra data (+2 dias)</p>
            </div>
            <div className="bg-[#283277]/20 rounded-lg p-3">
              <p className="text-white font-medium">Sem resposta do cliente</p>
              <p className="text-[#CCCCCC]/80">Não houve retorno via Ligação e Melichat</p>
            </div>
            <div className="bg-[#283277]/20 rounded-lg p-3">
              <p className="text-white font-medium">Recomendada devolução ao vendedor</p>
              <p className="text-[#CCCCCC]/80">Cliente não deseja mais receber o produto</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#1e1e32] border-green-500/30">
          <CardHeader>
            <CardTitle className="text-lg text-green-400 flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              COM Nova Tentativa
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="bg-[#283277]/20 rounded-lg p-3">
              <p className="text-white font-medium">Pode receber em outro endereço</p>
              <p className="text-[#CCCCCC]/80">Endereço alternativo até 4km/mesmo bairro</p>
            </div>
            <div className="bg-[#283277]/20 rounded-lg p-3">
              <p className="text-white font-medium">Pode receber no endereço</p>
              <p className="text-[#CCCCCC]/80">Endereço correto com referências adicionais</p>
            </div>
            <div className="bg-[#283277]/20 rounded-lg p-3">
              <p className="text-white font-medium">Endereço ajustado</p>
              <p className="text-[#CCCCCC]/80">Ajuste de endereço realizado via Google Maps</p>
            </div>
            <div className="bg-[#283277]/20 rounded-lg p-3">
              <p className="text-white font-medium">Vizinho pode receber</p>
              <p className="text-[#CCCCCC]/80">Entrega em vizinho com dados completos</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function CaseBulkySlide() {
  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
        <Package className="w-8 h-8 text-[#FFE600]" />
        Casos Bulky - Prioridade Máxima
      </h2>

      <Card className="bg-gradient-to-br from-amber-500/10 to-slate-900 border-[#FFE600]/30 mb-8">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#FFE600]/20 flex items-center justify-center flex-shrink-0">
              <Star className="w-6 h-6 text-[#FFE600]" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#FFE600] mb-2">O que é Bulky?</h3>
              <p className="text-white text-lg">
                Produtos volumosos como geladeira, fogão, freezer, televisor, etc. Soma dos lados acima de 150cm ou peso superior a 15kg.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <Card className="bg-[#1e1e32] border-[#333333]/30">
          <CardHeader>
            <CardTitle className="text-lg text-[#FFE600] flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Palavra-Chave
            </CardTitle>
          </CardHeader>
          <CardContent className="text-[#CCCCCC] space-y-3">
            <p>Senha de segurança enviada pelo Mercado Livre após compras de alto valor</p>
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3">
              <p className="text-red-400 font-medium text-sm">
                ⚠ JAMAIS compartilhar a palavra-chave com o comprador
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#1e1e32] border-[#333333]/30">
          <CardHeader>
            <CardTitle className="text-lg text-[#FFE600] flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Custo de Envio
            </CardTitle>
          </CardHeader>
          <CardContent className="text-[#CCCCCC] space-y-3">
            <div className="flex justify-between items-center">
              <span>Média CPS Bulky:</span>
              <span className="text-2xl font-bold text-[#FFE600]">R$ 58,00</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Média CPS Normal:</span>
              <span className="text-lg text-[#CCCCCC]/80">R$ 5,28</span>
            </div>
            <p className="text-sm text-[#CCCCCC]/80">
              Reversão é crucial - falhas geram despesas adicionais
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function CaseReagendamentoSlide() {
  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
        <Clock className="w-8 h-8 text-[#FFE600]" />
        Reagendamento Bulky Last Mile
      </h2>

      <Card className="bg-[#1e1e32] border-[#333333]/30 mb-6">
        <CardHeader>
          <CardTitle className="text-lg text-white">Processo de Reagendamento Offline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-sm font-bold text-slate-900 flex-shrink-0">1</div>
              <div>
                <p className="text-white font-medium">Verificar planilha de Coleta Bulky</p>
                <p className="text-[#CCCCCC]/80 text-sm">Checar agendamentos pendentes inseridos pelo time</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-sm font-bold text-slate-900 flex-shrink-0">2</div>
              <div>
                <p className="text-white font-medium">Consultar ID no Backoffice</p>
                <p className="text-[#CCCCCC]/80 text-sm">Pegar informações da reclamação do comprador</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-sm font-bold text-slate-900 flex-shrink-0">3</div>
              <div>
                <p className="text-white font-medium">Localizar caso na bandeja</p>
                <p className="text-[#CCCCCC]/80 text-sm">Filtrar por agendamento ou criação do caso</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-sm font-bold text-slate-900 flex-shrink-0">4</div>
              <div>
                <p className="text-white font-medium">Contatar comprador para reagendamento</p>
                <p className="text-[#CCCCCC]/80 text-sm">Verificar datas disponíveis no mapa de calor do SVC</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-sm font-bold text-slate-900 flex-shrink-0">5</div>
              <div>
                <p className="text-white font-medium">Encerrar caso e atualizar planilha</p>
                <p className="text-[#CCCCCC]/80 text-sm">Adicionar print nos comentários com dados do contato</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function MonitoringIntroSlide() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-16 h-16 rounded-2xl bg-[#FFE600]/20 flex items-center justify-center">
          <Target className="w-8 h-8 text-[#FFE600]" />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-white">Monitoring LM</h2>
          <p className="text-[#CCCCCC]/80">Monitoramento de Entregas em Tempo Real</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card className="bg-[#1e1e32] border-[#333333]/30">
          <CardHeader>
            <CardTitle className="text-lg text-[#FFE600] flex items-center gap-2">
              <Target className="w-5 h-5" />
              Objetivo Principal
            </CardTitle>
          </CardHeader>
          <CardContent className="text-[#CCCCCC]">
            <p className="text-lg">
              Garantir a <span className="text-[#FFE600] font-semibold">eficiência das rotas</span>, redução de alertas operacionais e melhoria contínua na performance das entregas
            </p>
          </CardContent>
        </Card>

        <Card className="bg-[#1e1e32] border-[#333333]/30">
          <CardHeader>
            <CardTitle className="text-lg text-[#FFE600] flex items-center gap-2">
              <Users className="w-5 h-5" />
              Cobertura
            </CardTitle>
          </CardHeader>
          <CardContent className="text-[#CCCCCC]">
            <p className="text-lg">
              <span className="text-[#FFE600] font-semibold">10 SVCs</span> monitorados em tempo real com comunicação ativa via WhatsApp
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-[#1e1e32] border-[#333333]/30">
        <CardHeader>
          <CardTitle className="text-lg text-white">Resultados Esperados</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-[#283277]/20 rounded-lg">
              <div className="text-2xl font-bold text-[#FFE600] mb-2">↓</div>
              <p className="text-white font-medium">Alertas</p>
              <p className="text-[#CCCCCC]/80 text-sm">Operacionais</p>
            </div>
            <div className="text-center p-4 bg-[#283277]/20 rounded-lg">
              <div className="text-2xl font-bold text-[#FFE600] mb-2">↑</div>
              <p className="text-white font-medium">Produtividade</p>
              <p className="text-[#CCCCCC]/80 text-sm">Das rotas</p>
            </div>
            <div className="text-center p-4 bg-[#283277]/20 rounded-lg">
              <div className="text-2xl font-bold text-[#FFE600] mb-2">↑</div>
              <p className="text-white font-medium">DS</p>
              <p className="text-[#CCCCCC]/80 text-sm">Nível de serviço</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function MonitoringRotinasSlide() {
  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
        <Clock className="w-8 h-8 text-[#FFE600]" />
        Rotinas Diárias
      </h2>

      <div className="space-y-4">
        <Card className="bg-[#1e1e32] border-[#333333]/30">
          <CardHeader>
            <CardTitle className="text-lg text-white flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-sm font-bold text-slate-900">1</div>
              Análise de Performance
            </CardTitle>
          </CardHeader>
          <CardContent className="text-[#CCCCCC] pl-12">
            <ul className="space-y-2">
              <li>• Analisar os motoristas ofensores do dia anterior</li>
              <li>• Identificar principais causas de baixa performance (atrasos, baixa evolução, insucessos)</li>
              <li>• Registrar e acompanhar recorrências</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-[#1e1e32] border-[#333333]/30">
          <CardHeader>
            <CardTitle className="text-lg text-white flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-sm font-bold text-slate-900">2</div>
              Acompanhamento em Tempo Real
            </CardTitle>
          </CardHeader>
          <CardContent className="text-[#CCCCCC] pl-12">
            <ul className="space-y-2">
              <li>• Monitorar a evolução das rotas ao longo do dia</li>
              <li>• Identificar rapidamente desvios de rota</li>
              <li>• Verificar se o motorista apresenta alguma dificuldade operacional</li>
              <li>• Acionar os MLPs em casos de baixa evolução dos motoristas</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-[#1e1e32] border-[#333333]/30">
          <CardHeader>
            <CardTitle className="text-lg text-white flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-sm font-bold text-slate-900">3</div>
              Cobrança e Direcionamento
            </CardTitle>
          </CardHeader>
          <CardContent className="text-[#CCCCCC] pl-12">
            <ul className="space-y-2">
              <li>• Cobrar posicionamento claro dos motoristas</li>
              <li>• Garantir execução conforme planejamento da rota</li>
              <li>• Reforçar priorização de endereços comerciais e paradas críticas</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function MonitoringPriorizacaoSlide() {
  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
        <Star className="w-8 h-8 text-[#FFE600]" />
        Priorização de Rotas
      </h2>

      <div className="space-y-6">
        <Card className="bg-gradient-to-r from-red-500/20 to-slate-900 border-red-500/30">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-red-500/30 flex items-center justify-center">
                <span className="text-3xl font-bold text-red-400">1</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-red-400">SACAS</h3>
                <p className="text-[#CCCCCC]">Bags/pouches — expedição PRIORITÁRIA. Saem primeiros no carregamento.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-orange-500/20 to-slate-900 border-orange-500/30">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-orange-500/30 flex items-center justify-center">
                <span className="text-3xl font-bold text-orange-400">2</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-orange-400">CRÍTICAS</h3>
                <p className="text-[#CCCCCC]">Alto valor, SLA expirando no dia, entregas sensíveis.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-yellow-500/20 to-slate-900 border-yellow-500/30">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-yellow-500/30 flex items-center justify-center">
                <span className="text-3xl font-bold text-[#FFE600]">3</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#FFE600]">ALTO VOLUME</h3>
                <p className="text-[#CCCCCC]">Rotas com muitos pacotes — saída antecipada obrigatória.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function MonitoringTempoRealSlide() {
  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
        <Zap className="w-8 h-8 text-[#FFE600]" />
        Monitoramento em Tempo Real
      </h2>

      <div className="grid md:grid-cols-3 gap-4">
        {[
          { num: 1, title: "Ativação de Rotas", desc: "Verificar se as rotas foram ativadas no horário previsto", icon: "🚀" },
          { num: 2, title: "Rotas Inativas", desc: "Rota não iniciada → contatar OTR imediatamente", icon: "⚠️" },
          { num: 3, title: "Evolução Baixa", desc: "Poucas entregas → apoio via OTR para desbloqueio", icon: "📉" },
          { num: 4, title: "Rota Parada", desc: "Sem movimentação → verificar problema operacional", icon: "🛑" },
          { num: 5, title: "Posicionamento", desc: "Motorista fora da posição → verificar desvio", icon: "📍" },
          { num: 6, title: "Canal com SVCs", desc: "Comunicação ativa com OTR e UTR dos SVCs", icon: "💬" },
        ].map((item) => (
          <Card key={item.num} className="bg-[#1e1e32] border-[#333333]/30 hover:border-emerald-500/50 transition-all">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <div className="text-2xl">{item.icon}</div>
                <div>
                  <h3 className="font-bold text-white mb-1">{item.title}</h3>
                  <p className="text-[#CCCCCC]/80 text-sm">{item.desc}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

function MonitoringAlertasSlide() {
  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
        <AlertTriangle className="w-8 h-8 text-[#FFE600]" />
        Prevenção de Alertas
      </h2>

      <Card className="bg-[#1e1e32] border-[#333333]/30 mb-6">
        <CardHeader>
          <CardTitle className="text-lg text-white">Alertas a Evitar</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
              <h4 className="font-bold text-red-400 mb-2">🔴 Rota Inativa</h4>
              <p className="text-[#CCCCCC] text-sm">Rota não iniciada após horário previsto</p>
            </div>
            <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4">
              <h4 className="font-bold text-orange-400 mb-2">🟠 Rota Demorada</h4>
              <p className="text-[#CCCCCC] text-sm">Evolução abaixo do esperado</p>
            </div>
            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
              <h4 className="font-bold text-[#FFE600] mb-2">🟡 Sacas em Atraso</h4>
              <p className="text-[#CCCCCC] text-sm">Sacas não priorizadas no carregamento</p>
            </div>
            <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
              <h4 className="font-bold text-purple-400 mb-2">🟣 Paradas Comerciais</h4>
              <p className="text-[#CCCCCC] text-sm">Menos de 1 hora para fechamento</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-[#1e1e32] border-[#333333]/30">
        <CardHeader>
          <CardTitle className="text-lg text-white">Encerramento e Passagem de Turno</CardTitle>
        </CardHeader>
        <CardContent className="text-[#CCCCCC]">
          <ul className="space-y-2">
            <li>• Revisão de performance por SVC</li>
            <li>• Motoristas ofensores documentados</li>
            <li>• Passagem de plantão com pendências</li>
            <li>• Escalabilidade em andamento e alertas prioritários</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}

function DevosIntroSlide() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-16 h-16 rounded-2xl bg-[#FFE600]/20 flex items-center justify-center">
          <Package className="w-8 h-8 text-[#FFE600]" />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-white">Coleta Devos</h2>
          <p className="text-[#CCCCCC]/80">Monitoramento de Coletas Bulky em Residência do Comprador</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card className="bg-[#1e1e32] border-[#333333]/30">
          <CardHeader>
            <CardTitle className="text-lg text-[#FFE600] flex items-center gap-2">
              <Target className="w-5 h-5" />
              Objetivo Principal
            </CardTitle>
          </CardHeader>
          <CardContent className="text-[#CCCCCC]">
            <p className="text-lg">
              Garantir o <span className="text-[#FFE600] font-semibold">sucesso da devolução D0</span> do Comprador e a realização da coleta do Motorista
            </p>
          </CardContent>
        </Card>

        <Card className="bg-[#1e1e32] border-[#333333]/30">
          <CardHeader>
            <CardTitle className="text-lg text-[#FFE600] flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Horário de Operação
            </CardTitle>
          </CardHeader>
          <CardContent className="text-[#CCCCCC]">
            <p className="text-lg">
              <span className="text-[#FFE600] font-semibold">09:00h às 22:00</span> fim de turno com passagem de plantão estruturada
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-gradient-to-br from-amber-500/10 to-slate-900 border-[#FFE600]/30">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#FFE600]/20 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-6 h-6 text-[#FFE600]" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#FFE600] mb-2">CRÍTICO</h3>
              <p className="text-white text-lg">
                O ID Devos é <span className="font-bold text-[#FFE600]">EXCLUSIVO PARA O DIA</span> da coleta. Expira sistematicamente em caso de não coleta.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function DevosOQueSlide() {
  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
        <Package className="w-8 h-8 text-[#FFE600]" />
        O que é Devos com Coleta?
      </h2>

      <Card className="bg-[#1e1e32] border-[#333333]/30 mb-6">
        <CardContent className="pt-6">
          <p className="text-lg text-white leading-relaxed">
            São coletas de produtos <span className="text-[#FFE600] font-semibold">Pesados, Volumosos ou GM</span> na residência do Comprador, realizados através de um veículo de LM, que retornam pela malha Meli com destino Vendedor ou Full.
          </p>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <Card className="bg-[#1e1e32] border-[#333333]/30">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-[#FFE600]">GM - General Merchandise</CardTitle>
          </CardHeader>
          <CardContent className="text-[#CCCCCC] text-sm">
            <p>Medidas &lt;70 cm</p>
            <p>Soma lados &lt;150 cm</p>
            <p>Peso &lt; 15 Kg</p>
          </CardContent>
        </Card>

        <Card className="bg-[#1e1e32] border-[#333333]/30">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-[#FFE600]">Heavy & Bulky 3P</CardTitle>
          </CardHeader>
          <CardContent className="text-[#CCCCCC] text-sm">
            <p>Soma lados &gt;150 cm</p>
            <p>Peso &gt; 15 Kg</p>
            <p>Produto do Vendedor</p>
          </CardContent>
        </Card>

        <Card className="bg-[#1e1e32] border-[#333333]/30">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-[#FFE600]">Heavy & Bulky 1P</CardTitle>
          </CardHeader>
          <CardContent className="text-[#CCCCCC] text-sm">
            <p>Soma lados &gt;200 cm</p>
            <p>Peso &gt; 30 Kg</p>
            <p>Produto Meli</p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-[#1e1e32] border-[#333333]/30">
        <CardHeader>
          <CardTitle className="text-lg text-white">Ferramentas Utilizadas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Badge className="bg-[#FFE600]/20 text-[#FFE600] border border-[#FFE600]/30 px-4 py-2">Looker</Badge>
            <Badge className="bg-[#FFE600]/20 text-[#FFE600] border border-[#FFE600]/30 px-4 py-2">Problem Solver</Badge>
            <Badge className="bg-[#FFE600]/20 text-[#FFE600] border border-[#FFE600]/30 px-4 py-2">Logistics</Badge>
            <Badge className="bg-[#FFE600]/20 text-[#FFE600] border border-[#FFE600]/30 px-4 py-2">WhatsApp</Badge>
            <Badge className="bg-[#FFE600]/20 text-[#FFE600] border border-[#FFE600]/30 px-4 py-2">Planilhas</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function DevosRotinaSlide() {
  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
        <Clock className="w-8 h-8 text-[#FFE600]" />
        Rotina do Turno
      </h2>

      <div className="grid md:grid-cols-6 gap-3">
        {[
          { time: "09:00", title: "Extração de Dados", desc: "Query Looker/planilha: ID Devos, endereços, SVC, status de etiqueta" },
          { time: "09:15", title: "Não Roteirizados", desc: "Coletas sem Route ID → escalar para Planificação do SVC" },
          { time: "09:30", title: "Análise Bulky", desc: "Mapear coletas, verificar veículos e consolidação geográfica" },
          { time: "09:45", title: "Contato OTR/MLP", desc: "WhatsApp proativo: lista de coletas, alertas, lembrete de expiração" },
          { time: "10:00", title: "Verificação Etiquetas", desc: "Confirmar que motoristas receberam etiquetas antes da saída" },
          { time: "10:15", title: "Carregamento", desc: "Verificar motoristas, veículos corretos e ciência das demandas" },
        ].map((item, index) => (
          <Card key={index} className="bg-[#1e1e32] border-[#333333]/30">
            <CardContent className="pt-4">
              <div className="text-[#FFE600] font-bold text-lg mb-2">{item.time}</div>
              <h4 className="font-medium text-white text-sm mb-2">{item.title}</h4>
              <p className="text-[#CCCCCC]/80 text-xs">{item.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-[#1e1e32] border-[#333333]/30 mt-6">
        <CardHeader>
          <CardTitle className="text-lg text-white">Proativos no WhatsApp</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-[#283277]/20 rounded-lg p-4 font-mono text-sm">
            <p className="text-[#CCCCCC]/80 mb-2">Mensagem padrão:</p>
            <p className="text-white">Bom dia, time! Temos uma coleta Devos Bulky hoje. Peço a validação:</p>
            <p className="text-[#FFE600] mt-2">- O motorista está com a etiqueta?</p>
            <p className="text-[#FFE600]">- O modal roteirizado suporta o produto?</p>
            <p className="text-red-400 mt-2 font-bold">⚠ Insucessos devem ser reportados de IMEDIATO!</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function DevosOcorrenciasSlide() {
  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
        <AlertTriangle className="w-8 h-8 text-[#FFE600]" />
        Tratamento de Ocorrências
      </h2>

      <div className="grid md:grid-cols-3 gap-4">
        <Card className="bg-[#1e1e32] border-[#333333]/30">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg text-red-400">Comprador Ausente</CardTitle>
          </CardHeader>
          <CardContent className="text-[#CCCCCC] text-sm space-y-2">
            <p>• Pedir evidência de que motorista foi ao local</p>
            <p>• Contatar comprador via bandeja</p>
            <p>• Verificar disponibilidade no mesmo dia</p>
            <p>• Se inviável: registrar falha</p>
          </CardContent>
        </Card>

        <Card className="bg-[#1e1e32] border-[#333333]/30">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg text-orange-400">Erro de QR Code</CardTitle>
          </CardHeader>
          <CardContent className="text-[#CCCCCC] text-sm space-y-2">
            <p>• Acionar OTR para suporte imediato</p>
            <p>• Se não resolvido: escalar para TI</p>
            <p>• Registrar ocorrência com horário</p>
            <p>• Enviar etiqueta em PDF</p>
          </CardContent>
        </Card>

        <Card className="bg-[#1e1e32] border-[#333333]/30">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg text-[#FFE600]">Falta de Etiqueta</CardTitle>
          </CardHeader>
          <CardContent className="text-[#CCCCCC] text-sm space-y-2">
            <p>• Acionar UTR para gerar nova etiqueta</p>
            <p>• Verificar viabilidade de entrega ao motorista</p>
            <p>• Se inviável no dia: registrar falha</p>
            <p>• Enviar via Problem Solver</p>
          </CardContent>
        </Card>

        <Card className="bg-[#1e1e32] border-[#333333]/30">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg text-purple-400">Cancelamento</CardTitle>
          </CardHeader>
          <CardContent className="text-[#CCCCCC] text-sm space-y-2">
            <p>• Verificar origem (comprador/sistema)</p>
            <p>• Atualizar planilha com motivo</p>
            <p>• Informar OTR para retirar da rota</p>
            <p>• Printar conversa como evidência</p>
          </CardContent>
        </Card>

        <Card className="bg-[#1e1e32] border-[#333333]/30">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg text-[#FFE600]">Modal Incorreto</CardTitle>
          </CardHeader>
          <CardContent className="text-[#CCCCCC] text-sm space-y-2">
            <p>• Solicitar outra rota com modal correto</p>
            <p>• Contatar OTR e TL do SVC</p>
            <p>• Motorista deve subir insucesso</p>
            <p>• Atribuir nova rota pela bandeja</p>
          </CardContent>
        </Card>

        <Card className="bg-[#1e1e32] border-red-500/30">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg text-red-400">ID Devos Expirado</CardTitle>
          </CardHeader>
          <CardContent className="text-[#CCCCCC] text-sm space-y-2">
            <p className="text-red-400 font-bold">⚠ FALHA CRÍTICA</p>
            <p>• Registrar ocorrência</p>
            <p>• Escalar para reprocessamento</p>
            <p>• Comprador reagenda com novo ID</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function DevosFluxoPosSlide() {
  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
        <Workflow className="w-8 h-8 text-[#FFE600]" />
        Fluxo Pós-Coleta
      </h2>

      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {[
          { step: "COLETA", desc: "Motorista coleta na residência" },
          { step: "RTS", desc: "Return to Station" },
          { step: "RECEBIMENTO", desc: "Conferência no SVC" },
          { step: "FOS", desc: "Expedição para XD" },
          { step: "CROSS-DOCK", desc: "Roteirização no XD" },
          { step: "VENDEDOR", desc: "Entrega ao vendedor" },
        ].map((item, index) => (
          <div key={index} className="flex items-center">
            <div className="bg-[#FFE600]/20 border border-[#FFE600]/30 rounded-lg px-4 py-3 text-center min-w-[120px]">
              <p className="text-[#FFE600] font-bold text-sm">{item.step}</p>
              <p className="text-[#CCCCCC]/80 text-xs mt-1">{item.desc}</p>
            </div>
            {index < 5 && <ArrowRight className="w-6 h-6 text-slate-600 mx-2" />}
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="bg-[#1e1e32] border-[#333333]/30">
          <CardHeader>
            <CardTitle className="text-lg text-white flex items-center gap-2">
              <Database className="w-5 h-5 text-[#FFE600]" />
              Status no Problem Solver
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center py-2 border-b border-[#333333]/30">
                <span className="text-[#CCCCCC]">PENDENTE</span>
                <span className="text-[#CCCCCC]/80">Rota não saiu ou motorista não chegou</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-[#333333]/30">
                <span className="text-[#FFE600]">EM ROTA</span>
                <span className="text-[#CCCCCC]/80">Motorista a caminho</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-[#333333]/30">
                <span className="text-green-400">COLETADO</span>
                <span className="text-[#CCCCCC]/80">Coleta realizada</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-red-400">FALHA</span>
                <span className="text-[#CCCCCC]/80">Coleta não realizada</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#1e1e32] border-[#333333]/30">
          <CardHeader>
            <CardTitle className="text-lg text-white">Passagem de Turno</CardTitle>
          </CardHeader>
          <CardContent className="text-[#CCCCCC] space-y-2">
            <p>• Planilha atualizada com todos os status</p>
            <p>• Pendências destacadas</p>
            <p>• Coletas críticas (próximas de expirar) sinalizadas</p>
            <p>• Escalabilidade em andamento documentadas</p>
            <p>• Próximo turno informado via chat</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function SummarySlide() {
  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 text-center">Resumo Executivo</h2>
      <p className="text-[#CCCCCC]/80 text-center mb-10">
        Control Tower Monitoring LM — Processos Operacionais Integrados
      </p>

      <div className="grid md:grid-cols-3 gap-6 mb-10">
        <Card className="bg-gradient-to-br from-blue-500/10 to-slate-900 border-blue-500/30">
          <CardHeader>
            <div className="w-12 h-12 rounded-xl bg-[#283277]/30 flex items-center justify-center mb-4">
              <MessageSquare className="w-6 h-6 text-[#FFE600]" />
            </div>
            <CardTitle className="text-xl text-[#FFE600]">01 - Case Center</CardTitle>
          </CardHeader>
          <CardContent className="text-[#CCCCCC] space-y-2 text-sm">
            <p>→ CX ONE • BAD_ADDRESS • MLB</p>
            <p>→ 12 etapas cronológicas</p>
            <p>→ LGPD • Bulky • Teste Vigente</p>
            <p>→ Encerramento com motivo correto</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-emerald-500/10 to-slate-900 border-emerald-500/30">
          <CardHeader>
            <div className="w-12 h-12 rounded-xl bg-[#FFE600]/20 flex items-center justify-center mb-4">
              <Target className="w-6 h-6 text-[#FFE600]" />
            </div>
            <CardTitle className="text-xl text-[#FFE600]">02 - Monitoring LM</CardTitle>
          </CardHeader>
          <CardContent className="text-[#CCCCCC] space-y-2 text-sm">
            <p>→ 10 SVCs em tempo real</p>
            <p>→ Sacas • Críticos • Volume</p>
            <p>→ Prevenção de SLA proativa</p>
            <p>→ Passagem de plantão estruturada</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-amber-500/10 to-slate-900 border-[#FFE600]/30">
          <CardHeader>
            <div className="w-12 h-12 rounded-xl bg-[#FFE600]/20 flex items-center justify-center mb-4">
              <Package className="w-6 h-6 text-[#FFE600]" />
            </div>
            <CardTitle className="text-xl text-[#FFE600]">03 - Coleta Devos</CardTitle>
          </CardHeader>
          <CardContent className="text-[#CCCCCC] space-y-2 text-sm">
            <p>→ 09:00h às 22:00</p>
            <p>→ Coletas Bulky MLB</p>
            <p>→ Looker • PS • Problem Solver</p>
            <p>→ RTS → FOS → XD → Vendedor</p>
          </CardContent>
        </Card>
      </div>

      <div className="text-center">
        <div className="inline-flex items-center gap-3 bg-[#283277]/20 rounded-full px-6 py-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center">
            <Package className="w-5 h-5 text-slate-900" />
          </div>
          <span className="text-[#CCCCCC]">Mercado Livre Brasil • 2026 • LMT Control Tower</span>
        </div>
      </div>
    </div>
  )
}
