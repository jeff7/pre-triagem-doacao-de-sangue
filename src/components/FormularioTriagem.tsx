import type { CSSProperties, FormEvent } from 'react'
import type { EstadoFormulario } from '../types/triagem'

const grupo: CSSProperties = {
  marginBottom: '1.25rem',
}

const label: CSSProperties = {
  display: 'block',
  fontWeight: 600,
  marginBottom: '0.35rem',
  fontSize: '0.95rem',
}

const inputNum: CSSProperties = {
  width: '100%',
  maxWidth: '12rem',
  padding: '0.6rem 0.75rem',
  borderRadius: '8px',
  border: '1px solid #cbd5e1',
  fontSize: '1rem',
}

const opcoesRow: CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '1rem',
}

const radioLabel: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.35rem',
  cursor: 'pointer',
  fontSize: '0.95rem',
}

type FormularioTriagemProps = {
  valores: EstadoFormulario
  onChange: (v: EstadoFormulario) => void
  onSubmit: () => void
}

export function FormularioTriagem({ valores, onChange, onSubmit }: FormularioTriagemProps) {
  function setCampo<K extends keyof EstadoFormulario>(campo: K, valor: EstadoFormulario[K]) {
    onChange({ ...valores, [campo]: valor })
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    onSubmit()
  }

  return (
    <form onSubmit={handleSubmit} className="card form-card">
      <h2 className="card-title">Questionário</h2>
      <p className="card-lead">Responda com sinceridade. Os dados são usados apenas neste dispositivo.</p>

      <div style={grupo}>
        <label style={label} htmlFor="idade">
          Idade (anos)
        </label>
        <input
          id="idade"
          type="number"
          min={0}
          max={120}
          required
          style={inputNum}
          value={valores.idade}
          onChange={(e) => setCampo('idade', e.target.value)}
        />
      </div>

      <div style={grupo}>
        <label style={label} htmlFor="peso">
          Peso (kg)
        </label>
        <input
          id="peso"
          type="number"
          min={0}
          step={0.1}
          required
          style={inputNum}
          value={valores.peso}
          onChange={(e) => setCampo('peso', e.target.value)}
        />
      </div>

      <SimNaoGroup
        titulo="Está se sentindo bem hoje?"
        name="sentindoBem"
        valor={valores.sentindoBem}
        onSim={() => setCampo('sentindoBem', true)}
        onNao={() => setCampo('sentindoBem', false)}
      />

      <SimNaoGroup
        titulo="Febre recente?"
        name="febreRecente"
        valor={valores.febreRecente}
        onSim={() => setCampo('febreRecente', true)}
        onNao={() => setCampo('febreRecente', false)}
      />

      <SimNaoGroup
        titulo="Cirurgia recente?"
        name="cirurgiaRecente"
        valor={valores.cirurgiaRecente}
        onSim={() => setCampo('cirurgiaRecente', true)}
        onNao={() => setCampo('cirurgiaRecente', false)}
      />

      <SimNaoGroup
        titulo="Tatuagem recente?"
        name="tatuagemRecente"
        valor={valores.tatuagemRecente}
        onSim={() => setCampo('tatuagemRecente', true)}
        onNao={() => setCampo('tatuagemRecente', false)}
      />

      <SimNaoGroup
        titulo="Possui doença grave?"
        name="doencaGrave"
        valor={valores.doencaGrave}
        onSim={() => setCampo('doencaGrave', true)}
        onNao={() => setCampo('doencaGrave', false)}
      />

      <button type="submit" className="btn btn-primary">
        Ver resultado
      </button>
    </form>
  )
}

type SimNaoGroupProps = {
  titulo: string
  name: string
  valor: boolean | null
  onSim: () => void
  onNao: () => void
}

function SimNaoGroup({ titulo, name, valor, onSim, onNao }: SimNaoGroupProps) {
  return (
    <fieldset style={{ ...grupo, border: 'none', padding: 0, margin: '0 0 1.25rem' }}>
      <legend style={{ ...label, padding: 0 }}>{titulo}</legend>
      <div style={opcoesRow}>
        <label style={radioLabel}>
          <input
            type="radio"
            name={name}
            checked={valor === true}
            onChange={onSim}
            required={valor === null}
          />
          Sim
        </label>
        <label style={radioLabel}>
          <input type="radio" name={name} checked={valor === false} onChange={onNao} />
          Não
        </label>
      </div>
    </fieldset>
  )
}
