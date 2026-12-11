import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './canals.css'

function formatChannelTime(agora) {
  const elapsedSeconds = Number(agora.segundo_atual)
  const durationSeconds = Number(agora.duracao)

  if (!Number.isFinite(elapsedSeconds)) return ''

  const elapsed = `${Math.floor(elapsedSeconds / 60)}min`
  if (!Number.isFinite(durationSeconds) || durationSeconds <= 0) {
    return elapsed
  }

  return `${elapsed} de ${Math.floor(durationSeconds / 60)}min`
}

export default function CanalsPage() {
  const navigate = useNavigate()
  const [canaisData, setCanaisData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [channelMessage, setChannelMessage] = useState(null)

  useEffect(() => {
    const fetchCanals = async () => {
      try {
        setLoading(true)
        const apiUrl = import.meta.env.VITE_API_URL
        if (!apiUrl) throw new Error('VITE_API_URL não está configurada')

        const res = await fetch(`${apiUrl.replace(/\/+$/, '')}/canais`)

        if (!res.ok) {
          throw new Error('Erro ao buscar canais')
        }

        const data = await res.json()
        if (!Array.isArray(data)) {
          throw new Error('A resposta da API não contém uma lista de canais')
        }

        setCanaisData(data)
        setError(null)
      } catch (err) {
        console.error('Erro:', err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchCanals()
  }, [])

  const handleChannelClick = (canal, destination, channelId) => {
    if (!canal.agora?.youtube_id) {
      setChannelMessage({
        channelName: canal.nome,
        message: 'Este canal ainda não possui vídeos disponíveis.'
      })
      return
    }

    setChannelMessage(null)
    const separator = destination.includes('?') ? '&' : '?'
    navigate(`${destination}${separator}canalId=${encodeURIComponent(channelId)}`)
  }

  return (
    <div className="canals-page">
      <div className="canals-wrapper">

        {/* Introdução */}
        <section className="canals-intro">
          <h1>Escolha seu canal</h1>
          <p>
            Selecione o canal que deseja assistir e reviva a magia da TV dos anos 80 e 90.
          </p>
        </section>

        {/* Loading e Error */}
        {loading && (
          <div style={{ color: '#fff', padding: '40px 20px', textAlign: 'center' }}>
            Carregando canais...
          </div>
        )}

        {error && (
          <div style={{ color: '#ff6b6b', padding: '40px 20px', textAlign: 'center' }}>
            Erro: {error}
          </div>
        )}

        {/* Grid de Canais */}
        {!loading && !error && canaisData.length > 0 && (
          <div className="canals-grid">
            {canaisData.map((canal, index) => (
              <div key={canal.nome} className="canal-card">
                <div className="canal-card-header">
                  <div className="canal-emoji">📺</div>
                  <h2>{canal.nome}</h2>
                </div>

                <p className="canal-descricao">
                  {canal.descricao}
                </p>

                {canal.agora && (
                  <>
                    <div className="canal-info-section">
                      <span className="canal-label">🔴 AGORA</span>
                      <div className="canal-info">
                        <strong>{canal.agora.titulo}</strong>
                        <span className="canal-time">
                          {formatChannelTime(canal.agora)}
                        </span>
                      </div>
                    </div>

                    <div className="canal-info-section">
                      <span className="canal-label">PRÓXIMO</span>
                      <div className="canal-info">
                        <strong>{canal.agora.proximo_video}</strong>
                      </div>
                    </div>
                  </>
                )}

                {channelMessage?.channelName === canal.nome && (
                  <p className="canal-empty-message" role="alert">
                    {channelMessage.message}
                  </p>
                )}

                <button
                  className="canal-btn"
                  onClick={() =>
                    handleChannelClick(
                      canal,
                      '/home?autoplay=true',
                      canal.id ?? canal.canal_id ?? canal._id ?? index + 1
                    )
                  }
                >
                  Assistir agora →
                </button>
                <button
                  className="canal-btn canals-streaming-btn"
                  onClick={() =>
                    handleChannelClick(
                      canal,
                      '/streaming',
                      canal.id ?? canal.canal_id ?? canal._id ?? index + 1
                    )
                  }
                >
                  Modo streaming →
                </button>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  )
}
