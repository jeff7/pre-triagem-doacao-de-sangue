import { jsPDF } from 'jspdf'
import type { DadosTriagem } from '../types/triagem'
import { avaliarTriagem, mensagensParaStatus } from './avaliarTriagem'

function simNao(val: boolean): string {
  return val ? 'Sim' : 'Não'
}

export function gerarPdfTriagem(dados: DadosTriagem): void {
  const status = avaliarTriagem(dados)
  const linhas = mensagensParaStatus(dados, status)
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })
  const margem = 20
  let y = margem

  doc.setFontSize(16)
  doc.text('Pré-triagem — Doação de sangue', margem, y)
  y += 10

  doc.setFontSize(10)
  doc.setTextColor(80)
  doc.text(`Gerado em: ${new Date().toLocaleString('pt-BR')}`, margem, y)
  y += 12
  doc.setTextColor(0)

  doc.setFontSize(12)
  doc.text('Dados informados', margem, y)
  y += 8
  doc.setFontSize(10)

  const itens: [string, string][] = [
    ['Idade (anos)', String(dados.idade)],
    ['Peso (kg)', String(dados.peso)],
    ['Sentindo-se bem hoje', simNao(dados.sentindoBem)],
    ['Febre recente', simNao(dados.febreRecente)],
    ['Cirurgia recente', simNao(dados.cirurgiaRecente)],
    ['Tatuagem recente', simNao(dados.tatuagemRecente)],
    ['Doença grave', simNao(dados.doencaGrave)],
  ]

  for (const [rotulo, valor] of itens) {
    doc.text(`${rotulo}: ${valor}`, margem, y)
    y += 6
    if (y > 270) {
      doc.addPage()
      y = margem
    }
  }

  y += 6
  doc.setFont('helvetica', 'bold')
  doc.text(`Resultado: ${status}`, margem, y)
  doc.setFont('helvetica', 'normal')
  y += 8

  doc.setFontSize(9)
  for (const linha of linhas) {
    const partes = doc.splitTextToSize(linha, 170)
    for (const p of partes) {
      doc.text(p, margem, y)
      y += 5
      if (y > 275) {
        doc.addPage()
        y = margem
      }
    }
    y += 2
  }

  y += 4
  doc.setFontSize(8)
  doc.setTextColor(120)
  const aviso = doc.splitTextToSize(
    'Aviso: Esta ferramenta não substitui avaliação profissional. A decisão final sobre aptidão à doação cabe à equipe do hemocentro.',
    170,
  )
  for (const p of aviso) {
    doc.text(p, margem, y)
    y += 4
  }

  doc.save(`triagem-doacao-${Date.now()}.pdf`)
}
