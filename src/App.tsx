import { useState } from 'react'
import { FormularioTriagem } from './components/FormularioTriagem'
import { Resultado } from './components/Resultado'
import type { DadosTriagem, EstadoFormulario, StatusTriagem } from './types/triagem'
import { avaliarTriagem } from './utils/avaliarTriagem'
import './App.css'

function estadoInicialFormulario(): EstadoFormulario {
  return {
    idade: '',
    peso: '',
    sentindoBem: null,
    febreRecente: null,
    cirurgiaRecente: null,
    tatuagemRecente: null,
    doencaGrave: null,
  }
}

type ResultadoState = {
  dados: DadosTriagem
  status: StatusTriagem
}

export default function App() {
  const [form, setForm] = useState<EstadoFormulario>(estadoInicialFormulario)
  const [resultado, setResultado] = useState<ResultadoState | null>(null)

  function handleSubmitFormulario() {
    const idade = Number(form.idade)
    const peso = Number(form.peso)
    const { sentindoBem, febreRecente, cirurgiaRecente, tatuagemRecente, doencaGrave } = form
    if (
      sentindoBem === null ||
      febreRecente === null ||
      cirurgiaRecente === null ||
      tatuagemRecente === null ||
      doencaGrave === null ||
      Number.isNaN(idade) ||
      Number.isNaN(peso)
    ) {
      return
    }

    const dados: DadosTriagem = {
      idade,
      peso,
      sentindoBem,
      febreRecente,
      cirurgiaRecente,
      tatuagemRecente,
      doencaGrave,
    }
    setResultado({ dados, status: avaliarTriagem(dados) })
  }

  function novaTriagem() {
    setForm(estadoInicialFormulario())
    setResultado(null)
  }

  return (
    <div className="app">
      <header className="hero">
        <h1>Pré-triagem de doação de sangue</h1>
        <p>
          Responda ao questionário para uma orientação inicial. A aptidão definitiva só pode ser
          definida no hemocentro.
        </p>
      </header>

      <main className="layout">
        <FormularioTriagem valores={form} onChange={setForm} onSubmit={handleSubmitFormulario} />
        {resultado ? (
          <Resultado dados={resultado.dados} status={resultado.status} onNovaTriagem={novaTriagem} />
        ) : null}
      </main>

      <footer className="rodape">
        <p>Uso informativo. Em caso de dúvida, procure um serviço de hemoterapia.</p>
      </footer>
    </div>
  )
}
