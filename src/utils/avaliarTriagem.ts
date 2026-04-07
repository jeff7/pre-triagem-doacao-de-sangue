import type { DadosTriagem, StatusTriagem } from '../types/triagem'

/**
 * Avalia os dados da pré-triagem conforme as regras definidas.
 * Ordem: AGUARDAR (idade, peso, bem-estar/febre) → AVALIACAO (cirurgia, tatuagem, doença) → APTO.
 */
export function avaliarTriagem(dados: DadosTriagem): StatusTriagem {
  const { idade, peso, sentindoBem, febreRecente, cirurgiaRecente, tatuagemRecente, doencaGrave } =
    dados

  if (idade < 16 || idade > 69) return 'AGUARDAR'
  if (peso < 50) return 'AGUARDAR'
  if (!sentindoBem || febreRecente) return 'AGUARDAR'
  if (cirurgiaRecente || tatuagemRecente) return 'AVALIACAO'
  if (doencaGrave) return 'AVALIACAO'
  return 'APTO'
}

/** Mensagens explicativas conforme o status e os dados informados */
export function mensagensParaStatus(dados: DadosTriagem, status: StatusTriagem): string[] {
  const msgs: string[] = []
  if (status === 'AGUARDAR') {
    if (dados.idade < 16 || dados.idade > 69) {
      msgs.push('A idade precisa estar entre 16 e 69 anos para seguir nesta triagem simplificada.')
    }
    if (dados.peso < 50) {
      msgs.push('Peso abaixo de 50 kg costuma ser critério de adiamento — confirme em um hemocentro.')
    }
    if (!dados.sentindoBem) {
      msgs.push('Não doe se não estiver se sentindo bem; aguarde recuperação completa.')
    }
    if (dados.febreRecente) {
      msgs.push('Febre recente indica aguardar antes de considerar doação.')
    }
    return msgs.length ? msgs : ['Condições atuais sugerem aguardar antes de doar sangue.']
  }
  if (status === 'AVALIACAO') {
    if (dados.cirurgiaRecente) {
      msgs.push('Cirurgia recente exige avaliação individualizada pelo serviço de hemoterapia.')
    }
    if (dados.tatuagemRecente) {
      msgs.push(
        'Tatuagem ou procedimento similar recente pode exigir período de espera — consulte o hemocentro.',
      )
    }
    if (dados.doencaGrave) {
      msgs.push(
        'Doença grave ou condição clínica relevante deve ser discutida com a equipe médica antes da doação.',
      )
    }
    return msgs.length ? msgs : ['É necessária avaliação profissional antes de concluir aptidão.']
  }
  return [
    'Com base nas respostas fornecidas, você parece apto para seguir ao hemocentro, sujeito à triagem presencial final.',
  ]
}
