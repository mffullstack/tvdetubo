import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthentication } from '../../auth/auth'
import './canals.css'

export default function CanalsPage() {
  const { user, isLoaded, enabled } = useAuthentication()
  const navigate = useNavigate()
  const [canaisData, setCanaisData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (enabled && isLoaded && !user) {
      navigate('/', { replace: true })
    }
  }, [enabled, isLoaded, user, navigate])

  useEffect(() => {
    const fetchCanals = async () => {
      try {
        setLoading(true)
        const apiUrl = import.meta.env.VITE_API_URL
        const res = await fetch(`${apiUrl}/canais`)

        if (!res.ok) {
          throw new Error('Erro ao buscar canais')
        }

        const data = await res.json()
        setCanaisData([data])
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

  if (enabled && !isLoaded) {
    return <div className="canals-loading">Carregando...</div>
  }

  if (enabled && !user) return null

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
            {canaisData.map((canal) => (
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
                          {Math.floor(canal.agora.segundo_atual / 60)}min de {Math.floor(canal.agora.duracao / 60)}min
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

                <button
                  className="canal-btn"
                  onClick={() => navigate('/home?autoplay=true')}
                >
                  Assistir agora →
                </button>
                <button
                  className="canal-btn canals-streaming-btn"
                  onClick={() => navigate('/streaming')}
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
