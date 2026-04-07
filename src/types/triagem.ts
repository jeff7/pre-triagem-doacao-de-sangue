export type StatusTriagem = 'APTO' | 'AVALIACAO' | 'AGUARDAR'

/** Respostas normalizadas usadas na avaliação e no PDF */
export type DadosTriagem = {
  idade: number
  peso: number
  /** true = está se sentindo bem */
  sentindoBem: boolean
  /** true = teve febre recente */
  febreRecente: boolean
  cirurgiaRecente: boolean
  tatuagemRecente: boolean
  doencaGrave: boolean
}

/** Estado do formulário antes do envio */
export type EstadoFormulario = {
  idade: string
  peso: string
  sentindoBem: boolean | null
  febreRecente: boolean | null
  cirurgiaRecente: boolean | null
  tatuagemRecente: boolean | null
  doencaGrave: boolean | null
}
