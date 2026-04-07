import { gerarPdfTriagem } from '../utils/gerarPdfTriagem'
import { mensagensParaStatus } from '../utils/avaliarTriagem'
import type { DadosTriagem, StatusTriagem } from '../types/triagem'

const badgeClass: Record<StatusTriagem, string> = {
  APTO: 'badge badge-apto',
  AVALIACAO: 'badge badge-avaliacao',
  AGUARDAR: 'badge badge-aguardar',
}

const tituloStatus: Record<StatusTriagem, string> = {
  APTO: 'Apto (pré-triagem)',
  AVALIACAO: 'Avaliação necessária',
  AGUARDAR: 'Aguardar',
}

type ResultadoProps = {
  dados: DadosTriagem
  status: StatusTriagem
  onNovaTriagem?: () => void
}

export function Resultado({ dados, status, onNovaTriagem }: ResultadoProps) {
  const mensagens = mensagensParaStatus(dados, status)

  return (
    <section className="card resultado-card" aria-live="polite">
      <h2 className="card-title">Resultado</h2>
      <p className={`${badgeClass[status]} status-badge`}>{status}</p>
      <p className="status-heading">{tituloStatus[status]}</p>
      <ul className="mensagens-lista">
        {mensagens.map((m) => (
          <li key={m}>{m}</li>
        ))}
      </ul>
      <p className="aviso-profissional">
        <strong>Aviso:</strong> Esta ferramenta não substitui avaliação profissional.
      </p>
      <div className="resultado-acoes">
        <button type="button" className="btn btn-secondary" onClick={() => gerarPdfTriagem(dados)}>
          Baixar PDF da triagem
        </button>
        {onNovaTriagem ? (
          <button type="button" className="btn btn-ghost" onClick={onNovaTriagem}>
            Nova triagem
          </button>
        ) : null}
      </div>
    </section>
  )
}
