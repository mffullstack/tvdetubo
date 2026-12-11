import { useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import './streaming.css'

function getVideosFromResponse(payload) {
  if (!payload || (typeof payload !== 'object' && !Array.isArray(payload))) {
    throw new Error('Formato de resposta inválido')
  }

  if (!Array.isArray(payload) && payload.sucesso === false) {
    throw new Error(payload.mensagem || 'Não foi possível carregar os vídeos')
  }

  const channel = Array.isArray(payload)
    ? payload
    : payload.dados && typeof payload.dados === 'object'
      ? payload.dados
      : payload

  const records = Array.isArray(payload)
    ? payload
    : Array.isArray(payload.dados)
    ? payload.dados
    : payload.dados && typeof payload.dados === 'object' && payload.dados.youtube_id
      ? [payload.dados]
      : Array.isArray(channel.videos)
        ? channel.videos
        : null

  if (!records) {
    throw new Error('A resposta da API não contém uma lista de vídeos')
  }

  return records.map((video) => {
    if (
      !video ||
      typeof video.youtube_id !== 'string' ||
      !video.youtube_id ||
      typeof (video.titulo || video.video_atual) !== 'string'
    ) {
      throw new Error('A API retornou um vídeo em formato inválido')
    }

    return {
      ...video,
      titulo: video.titulo || video.video_atual
    }
  })
}

function formatDuration(duration) {
  if (!Number.isFinite(Number(duration)) || Number(duration) <= 0) return null

  const seconds = Math.floor(Number(duration))
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)

  if (hours > 0) return `${hours}h ${minutes}min`
  return `${minutes}min`
}

export default function StreamingPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const channelId = searchParams.get('canalId')
  const playerRef = useRef(null)
  const [videos, setVideos] = useState([])
  const [selectedVideo, setSelectedVideo] = useState(null)
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    const fetchVideos = async () => {
      try {
        setLoading(true)
        const apiUrl = import.meta.env.VITE_API_URL
        if (!apiUrl) throw new Error('VITE_API_URL não está configurada')

        const baseUrl = apiUrl.replace(/\/+$/, '')
        const endpoint = channelId
          ? `${baseUrl}/canais/${encodeURIComponent(channelId)}/videos`
          : `${baseUrl}/canal/videos`
        const response = await fetch(endpoint, {
          signal: controller.signal
        })

        if (!response.ok) {
          throw new Error('Erro ao buscar os vídeos do canal selecionado')
        }

        const payload = await response.json()
        setVideos(getVideosFromResponse(payload))
        setError(null)
      } catch (err) {
        if (err.name === 'AbortError') return
        console.error('Erro ao carregar catálogo:', err)
        setError(err.message)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    fetchVideos()
    return () => controller.abort()
  }, [channelId])

  const filteredVideos = videos.filter((video) =>
    video.titulo.toLocaleLowerCase('pt-BR').includes(search.toLocaleLowerCase('pt-BR'))
  )

  const selectVideo = (video) => {
    setSelectedVideo(video)
    playerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="streaming-page">
      <div className="streaming-wrapper">
        <section className="streaming-intro">
          <div>
            <h1>Modo streaming</h1>
            <p>Escolha um vídeo e assista quando quiser.</p>
          </div>
          <div className="streaming-navigation">
            <button onClick={() => navigate('/canais')}>← Canais</button>
            <button
              onClick={() =>
                navigate(
                  channelId
                    ? `/home?autoplay=true&canalId=${encodeURIComponent(channelId)}`
                    : '/home?autoplay=true'
                )
              }
            >
              TV ao vivo
            </button>
          </div>
        </section>

        <section className="streaming-player-section" ref={playerRef}>
          <div className="streaming-player">
            {selectedVideo ? (
              <iframe
                key={selectedVideo.youtube_id}
                src={`https://www.youtube.com/embed/${encodeURIComponent(selectedVideo.youtube_id)}?rel=0`}
                title={selectedVideo.titulo}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : (
              <div className="streaming-player-placeholder">
                <span aria-hidden="true">▶</span>
                <p>Escolha um vídeo do catálogo para começar</p>
              </div>
            )}
          </div>
          {selectedVideo && (
            <div className="streaming-now-playing">
              <span>ASSISTINDO</span>
              <h2>{selectedVideo.titulo}</h2>
            </div>
          )}
        </section>

        <section className="streaming-catalog" aria-labelledby="streaming-catalog-title">
          <div className="streaming-catalog-header">
            <div>
              <h2 id="streaming-catalog-title">Catálogo</h2>
              <p>Encontre seu próximo vídeo favorito.</p>
            </div>
            <label className="streaming-search">
              <span className="visually-hidden">Buscar vídeos</span>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Buscar por título"
              />
            </label>
          </div>

          {loading && <p className="streaming-message">Carregando vídeos...</p>}
          {error && <p className="streaming-message streaming-error">Erro: {error}</p>}

          {!loading && !error && filteredVideos.length === 0 && (
            <p className="streaming-message">
              {videos.length === 0
                ? 'Nenhum vídeo disponível no momento.'
                : 'Nenhum vídeo encontrado para essa busca.'}
            </p>
          )}

          {!loading && !error && filteredVideos.length > 0 && (
            <div className="streaming-grid">
              {filteredVideos.map((video) => (
                <button
                  className={`streaming-card${selectedVideo?.youtube_id === video.youtube_id ? ' is-selected' : ''}`}
                  key={video.youtube_id}
                  onClick={() => selectVideo(video)}
                  aria-pressed={selectedVideo?.youtube_id === video.youtube_id}
                >
                  <span className="streaming-thumbnail">
                    <img
                      src={`https://img.youtube.com/vi/${encodeURIComponent(video.youtube_id)}/hqdefault.jpg`}
                      alt=""
                      loading="lazy"
                    />
                    <span className="streaming-play-icon" aria-hidden="true">▶</span>
                    {formatDuration(video.duracao) && (
                      <span className="streaming-duration">
                        {formatDuration(video.duracao)}
                      </span>
                    )}
                  </span>
                  <span className="streaming-card-title">{video.titulo}</span>
                </button>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
