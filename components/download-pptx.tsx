"use client"

import { useState } from "react"
import { Download, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import pptxgen from "pptxgenjs"

// Dados dos slides
const slidesData = [
  {
    id: "cover",
    title: "Control Tower Monitoring LM",
    section: "Capa",
    content: [
      "Operação Logística",
      "Guia Completo de Operações",
      "3 Frentes Operacionais",
    ],
  },
  {
    id: "overview",
    title: "Visão Geral das 3 Frentes",
    section: "Introdução",
    content: [
      "Case Center LM - Atendimento de ocorrências BAD_ADDRESS e reagendamento Bulky",
      "Monitoring LM - Monitoramento em tempo real das entregas",
      "Coleta Devos - Coletas Bulky e tratamento de devoluções",
    ],
  },
  {
    id: "case-intro",
    title: "01 - Case Center LM + Reagendamento Bulky",
    section: "Case Center",
    content: [
      "Atendimento especializado para ocorrências de endereço",
      "Processo de reagendamento para entregas Bulky",
      "Foco na resolução rápida e eficiente",
    ],
  },
  {
    id: "case-badaddress",
    title: "BAD_ADDRESS - O que é?",
    section: "Case Center",
    content: [
      "Ocorrência quando há problemas com o endereço de entrega",
      "Endereço incompleto ou incorreto",
      "Cliente não localizado no endereço informado",
      "Ponto de referência inadequado",
    ],
  },
  {
    id: "case-flow",
    title: "Fluxo de Atendimento",
    section: "Case Center",
    content: [
      "1. Recebimento da ocorrência BAD_ADDRESS",
      "2. Análise do caso e histórico",
      "3. Contato com o cliente",
      "4. Validação e correção do endereço",
      "5. Encerramento do caso",
    ],
  },
  {
    id: "case-lgpd",
    title: "LGPD - Lei Geral de Proteção de Dados",
    section: "Case Center",
    content: [
      "Proteção dos dados pessoais do cliente",
      "Validação de identidade antes de fornecer informações",
      "Sigilo nas comunicações",
      "Registro adequado das interações",
    ],
  },
  {
    id: "case-script",
    title: "Script de Atendimento",
    section: "Case Center",
    content: [
      "Saudação inicial e identificação",
      "Validação dos dados do cliente",
      "Coleta de informações corretas do endereço",
      "Confirmação e encerramento cordial",
    ],
  },
  {
    id: "case-closures",
    title: "Tipos de Encerramento",
    section: "Case Center",
    content: [
      "Resolvido - Endereço corrigido com sucesso",
      "Não Resolvido - Cliente não atendeu/respondeu",
      "Cancelado - Cliente solicitou cancelamento",
      "Reagendado - Nova data de entrega definida",
    ],
  },
  {
    id: "case-bulky",
    title: "Casos Bulky",
    section: "Case Center",
    content: [
      "Produtos de grande porte (geladeiras, móveis, etc.)",
      "Necessidade de agendamento prévio",
      "Verificação de acesso ao local de entrega",
      "Coordenação com equipe especializada",
    ],
  },
  {
    id: "case-reagendamento",
    title: "Reagendamento Bulky",
    section: "Case Center",
    content: [
      "Verificar disponibilidade do cliente",
      "Confirmar acessibilidade do local",
      "Agendar nova data e horário",
      "Comunicar ao motorista/transportadora",
    ],
  },
  {
    id: "monitoring-intro",
    title: "02 - Monitoring LM",
    section: "Monitoring LM",
    content: [
      "Acompanhamento em tempo real das entregas",
      "Identificação proativa de problemas",
      "Comunicação com motoristas e hubs",
    ],
  },
  {
    id: "monitoring-rotinas",
    title: "Rotinas Diárias",
    section: "Monitoring LM",
    content: [
      "Manhã: Verificação de rotas do dia",
      "Tarde: Acompanhamento de entregas em andamento",
      "Fim do dia: Análise de pendências e alertas",
      "Registro de ocorrências e ações tomadas",
    ],
  },
  {
    id: "monitoring-priorizacao",
    title: "Priorização de Rotas",
    section: "Monitoring LM",
    content: [
      "SLA crítico - Entregas com prazo apertado",
      "Clientes VIP - Prioridade especial",
      "Reentregas - Evitar nova falha",
      "Produtos sensíveis - Cuidado especial",
    ],
  },
  {
    id: "monitoring-tempo-real",
    title: "Monitoramento em Tempo Real",
    section: "Monitoring LM",
    content: [
      "Dashboard de acompanhamento",
      "Alertas automáticos de desvios",
      "Comunicação instantânea com motoristas",
      "Rastreamento GPS das entregas",
    ],
  },
  {
    id: "monitoring-alertas",
    title: "Prevenção de Alertas",
    section: "Monitoring LM",
    content: [
      "Identificação antecipada de problemas",
      "Ação preventiva antes do SLA",
      "Comunicação proativa com clientes",
      "Redução de reclamações e retrabalho",
    ],
  },
  {
    id: "devos-intro",
    title: "03 - Coleta Devos",
    section: "Coleta Devos",
    content: [
      "Gestão de devoluções com coleta",
      "Processo de logística reversa",
      "Tratamento de ocorrências específicas",
    ],
  },
  {
    id: "devos-oque",
    title: "O que é Devos com Coleta?",
    section: "Coleta Devos",
    content: [
      "Devolução de produtos com coleta no endereço",
      "Processo iniciado pelo cliente ou vendedor",
      "Coordenação entre coleta e entrega reversa",
      "Rastreamento do item devolvido",
    ],
  },
  {
    id: "devos-rotina",
    title: "Rotina do Monitoramento",
    section: "Coleta Devos",
    content: [
      "Verificação de coletas agendadas",
      "Acompanhamento de status das coletas",
      "Tratamento de tentativas frustradas",
      "Confirmação de coletas realizadas",
    ],
  },
  {
    id: "devos-ocorrencias",
    title: "Tratamento de Ocorrências",
    section: "Coleta Devos",
    content: [
      "Cliente ausente - Reagendar coleta",
      "Produto não preparado - Orientar cliente",
      "Endereço incorreto - Validar informações",
      "Recusa de entrega do produto - Registrar motivo",
    ],
  },
  {
    id: "devos-fluxo-pos",
    title: "Fluxo Pós-Coleta",
    section: "Coleta Devos",
    content: [
      "Confirmação da coleta no sistema",
      "Transporte para centro de distribuição",
      "Verificação do estado do produto",
      "Finalização do processo de devolução",
    ],
  },
  {
    id: "summary",
    title: "Resumo Executivo",
    section: "Conclusão",
    content: [
      "Case Center LM: Resolução de ocorrências de endereço",
      "Monitoring LM: Acompanhamento em tempo real",
      "Coleta Devos: Gestão de logística reversa",
      "Foco em qualidade, eficiência e satisfação do cliente",
    ],
  },
]

// Cores do Mercado Livre
const colors = {
  primary: "283277", // Azul escuro
  secondary: "FFE600", // Amarelo
  white: "FFFFFF",
  gray: "6B7280",
  lightGray: "F3F4F6",
}

// Seções e suas cores
const sectionColors: Record<string, string> = {
  Capa: colors.primary,
  Introdução: colors.primary,
  "Case Center": "2563EB", // Azul
  "Monitoring LM": "7C3AED", // Roxo
  "Coleta Devos": "059669", // Verde
  Conclusão: colors.primary,
}

export function DownloadPptx() {
  const [isGenerating, setIsGenerating] = useState(false)

  const generatePptx = async () => {
    setIsGenerating(true)

    try {
      const pptx = new pptxgen()

      // Configurações do documento
      pptx.title = "Control Tower Monitoring LM"
      pptx.author = "Control Tower"
      pptx.company = "Mercado Livre"
      pptx.subject = "Guia de Operações"

      // Configurar tamanho do slide (16:9)
      pptx.defineLayout({ name: "CUSTOM", width: 13.33, height: 7.5 })
      pptx.layout = "CUSTOM"

      // Gerar cada slide
      slidesData.forEach((slideData, index) => {
        const slide = pptx.addSlide()
        const sectionColor = sectionColors[slideData.section] || colors.primary

        // Fundo
        slide.background = { color: colors.white }

        // Barra superior com cor da seção
        slide.addShape("rect", {
          x: 0,
          y: 0,
          w: "100%",
          h: 0.8,
          fill: { color: sectionColor },
        })

        // Número do slide e seção
        slide.addText(`${slideData.section}`, {
          x: 0.5,
          y: 0.2,
          w: 4,
          h: 0.4,
          fontSize: 14,
          color: colors.white,
          fontFace: "Arial",
        })

        // Número do slide à direita
        slide.addText(`${index + 1} / ${slidesData.length}`, {
          x: 11,
          y: 0.2,
          w: 2,
          h: 0.4,
          fontSize: 12,
          color: colors.white,
          fontFace: "Arial",
          align: "right",
        })

        // Título do slide
        slide.addText(slideData.title, {
          x: 0.5,
          y: 1.2,
          w: 12.33,
          h: 0.8,
          fontSize: 32,
          bold: true,
          color: colors.primary,
          fontFace: "Arial",
        })

        // Conteúdo
        if (slideData.content && slideData.content.length > 0) {
          // Para o slide de capa, centralizar o conteúdo
          if (slideData.id === "cover") {
            slideData.content.forEach((item, i) => {
              slide.addText(item, {
                x: 0.5,
                y: 2.5 + i * 0.7,
                w: 12.33,
                h: 0.6,
                fontSize: i === 0 ? 24 : 18,
                color: i === 0 ? sectionColor : colors.gray,
                fontFace: "Arial",
                align: "center",
              })
            })
          } else {
            // Para outros slides, usar bullet points
            const bulletPoints = slideData.content.map((item) => ({
              text: item,
              options: {
                bullet: { type: "bullet" as const, code: "2022" },
                fontSize: 18,
                color: colors.gray,
                fontFace: "Arial",
                paraSpaceAfter: 12,
              },
            }))

            slide.addText(bulletPoints, {
              x: 0.5,
              y: 2.2,
              w: 12.33,
              h: 4.5,
              valign: "top",
            })
          }
        }

        // Rodapé
        slide.addShape("rect", {
          x: 0,
          y: 7,
          w: "100%",
          h: 0.5,
          fill: { color: colors.lightGray },
        })

        slide.addText("Control Tower Monitoring LM - Mercado Livre", {
          x: 0.5,
          y: 7.1,
          w: 6,
          h: 0.3,
          fontSize: 10,
          color: colors.gray,
          fontFace: "Arial",
        })
      })

      // Baixar o arquivo
      await pptx.writeFile({ fileName: "Control_Tower_Monitoring_LM.pptx" })
    } catch (error) {
      console.error("Erro ao gerar PPTX:", error)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <Button
      onClick={generatePptx}
      disabled={isGenerating}
      variant="outline"
      size="sm"
      className="bg-white/10 border-white/20 text-white hover:bg-white/20"
    >
      {isGenerating ? (
        <>
          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          Gerando...
        </>
      ) : (
        <>
          <Download className="w-4 h-4 mr-2" />
          Baixar PPTX
        </>
      )}
    </Button>
  )
}
