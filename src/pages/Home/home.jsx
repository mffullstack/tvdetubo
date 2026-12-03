
import { useState, useEffect, useRef } from 'react'
import { useUser } from '@clerk/react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import tvTubo from '../../telasprototipadas/tvtubo/tvtubo.png'
import './home.css'

export default function Home() {
  const { user } = useUser()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const [currentVideo, setCurrentVideo] = useState(null)
  const [proximoVideo, setProximoVideo] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [tvLigada] = useState(searchParams.get('autoplay') === 'true')
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isFallbackFullscreen, setIsFallbackFullscreen] = useState(false)

  const timeoutRef = useRef(null)
  const iframeRef = useRef(null)
  const playerContainerRef = useRef(null)
  const videoCarregadoRef = useRef(null)

  // Buscar informações de sincronização
  const syncPlayer = async () => {
    try {
      setLoading(true)

      const apiUrl = import.meta.env.VITE_API_URL
      const resAgora = await fetch(`${apiUrl}/canal/agora`)
      const resVideos = await fetch(`${apiUrl}/canal/videos`)

      if (!resAgora.ok || !resVideos.ok) {
        throw new Error('Erro ao buscar vídeos')
      }

      const dataAgora = await resAgora.json()
      const dataVideos = await resVideos.json()

      // Buscar a duração do vídeo atual na lista de vídeos
      const videoAtual = dataVideos.videos.find(
        (v) => v.youtube_id === dataAgora.youtube_id
      )

      const videoComDuracao = {
        ...dataAgora,
        duracao: videoAtual?.duracao || 0
      }

      // Só atualizar o estado se o vídeo mudou
      if (currentVideo?.youtube_id !== dataAgora.youtube_id) {
        setCurrentVideo(videoComDuracao)
        setProximoVideo(dataAgora.proximo_video)
      }
      setError(null)

      // Calcular quanto falta para o próximo vídeo
      const duracaoRestante =
        (videoComDuracao.duracao || 0) - dataAgora.segundo_atual

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }

      // Se o vídeo terminou
      if (duracaoRestante <= 0) {
        timeoutRef.current = setTimeout(() => {
          syncPlayer()
        }, 3000)
      } else if (duracaoRestante > 0) {
        // Vídeo ainda está em reprodução
        timeoutRef.current = setTimeout(() => {
          syncPlayer()
        }, (duracaoRestante + 1) * 1000)
      }

    } catch (err) {
      console.error('Erro ao sincronizar:', err)
      setError(err.message)

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }

      timeoutRef.current = setTimeout(syncPlayer, 10000)

    } finally {
      setLoading(false)
    }
  }

  // Sincronizar ao carregar
  useEffect(() => {
    syncPlayer()

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  // Bloquear seek no player
  useEffect(() => {
    const container = playerContainerRef.current
    if (!container || isFullscreen || isFallbackFullscreen) return

    // Criar overlay que bloqueia clicks na barra de progresso
    const overlay = document.createElement('div')
    overlay.style.position = 'absolute'
    overlay.style.bottom = '0'
    overlay.style.left = '0'
    overlay.style.right = '0'
    overlay.style.height = '50px'
    overlay.style.cursor = 'not-allowed'
    overlay.style.zIndex = '100'
    overlay.title = 'Não é permitido avançar a programação'

    container.appendChild(overlay)

    // Bloquear mouse wheel para zoom/scroll
    const handleWheel = (e) => {
      if (e.deltaY !== 0) {
        e.preventDefault()
      }
    }

    overlay.addEventListener('wheel', handleWheel, { passive: false })

    return () => {
      overlay.removeEventListener('wheel', handleWheel)
      if (container.contains(overlay)) {
        container.removeChild(overlay)
      }
    }
  }, [currentVideo, isFullscreen, isFallbackFullscreen])

  // Detectar mudanças de fullscreen
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(
        !!(
          document.fullscreenElement ||
          document.webkitFullscreenElement ||
          document.mozFullScreenElement ||
          document.msFullscreenElement
        )
      )
    }

    document.addEventListener('fullscreenchange', handleFullscreenChange)
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange)
    document.addEventListener('mozfullscreenchange', handleFullscreenChange)
    document.addEventListener('msfullscreenchange', handleFullscreenChange)

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange)
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange)
      document.removeEventListener('mozfullscreenchange', handleFullscreenChange)
      document.removeEventListener('msfullscreenchange', handleFullscreenChange)
    }
  }, [])

  useEffect(() => {
    if (!isFallbackFullscreen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsFallbackFullscreen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isFallbackFullscreen])

  // Alternar tela cheia
  const alternarTelaCheia = async () => {
    if (isFallbackFullscreen) {
      setIsFallbackFullscreen(false)
      return
    }

    if (isFullscreen) {
      const exitFullscreen =
        document.exitFullscreen ||
        document.webkitExitFullscreen ||
        document.mozCancelFullScreen ||
        document.msExitFullscreen

      if (exitFullscreen) {
        await exitFullscreen.call(document)
      }
      return
    }

    const container = playerContainerRef.current
    if (!container) return

    const requestFullscreen =
      container.requestFullscreen ||
      container.webkitRequestFullscreen ||
      container.mozRequestFullScreen ||
      container.msRequestFullscreen

    if (!requestFullscreen) {
      setIsFallbackFullscreen(true)
      return
    }

    try {
      await requestFullscreen.call(container)
    } catch (err) {
      console.warn('Tela cheia nativa indisponível; usando modo imersivo.', err)
      setIsFallbackFullscreen(true)
    }
  }

  return (
    <div className="home-page">
      <div className="home-wrapper">

        {/* Introdução */}
        <section className="home-intro">
          <div className="home-intro-header">
            <div>
              <h1>Hora de voltar no tempo...</h1>
              <p>
                Acompanhe os melhores canais com tudo que passava antigamente.
              </p>
            </div>
            <button
              className="btn-voltar"
              onClick={() => navigate('/canais')}
              title="Voltar para seleção de canais"
            >
              ← Canais
            </button>
          </div>
        </section>

        {/* Player */}
        <div
          className={`home-player${isFallbackFullscreen ? ' home-player--fallback-fullscreen' : ''}`}
          ref={playerContainerRef}
        >

          {loading && (
            <div style={{ color: '#fff', padding: '20px' }}>
              Sincronizando...
            </div>
          )}

          {error && (
            <div style={{ color: '#ff6b6b', padding: '20px' }}>
              Erro: {error}
            </div>
          )}

          {currentVideo && (
            <div className="tv-set">
              <div className="tv-screen">
                <iframe
                  ref={iframeRef}
                  key={currentVideo.youtube_id}
                  className="tv-video"
                  src={`https://www.youtube.com/embed/${currentVideo.youtube_id}?autoplay=${tvLigada ? 1 : 0}&mute=0&controls=0&rel=0&fs=0&cc_load_policy=0&start=${currentVideo.segundo_atual}`}
                  title="TV"
                  frameBorder="0"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <img className="tv-frame" src={tvTubo} alt="" aria-hidden="true" />

              {tvLigada && (
                <button
                  onClick={alternarTelaCheia}
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    padding: '8px 16px',
                    backgroundColor: '#287d36',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '4px',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    zIndex: 50,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  {isFullscreen || isFallbackFullscreen ? '⛶ Sair' : '⛶ Tela cheia'}
                </button>
              )}
            </div>
          )}
        </div>

        {/* Ao vivo */}
        {currentVideo && (
          <div
            style={{
              marginTop: '24px',
              padding: '16px',
              backgroundColor: 'rgba(61, 110, 63, 0.15)',
              border: '1px solid rgba(61, 110, 63, 0.3)',
              borderRadius: '8px',
              color: '#fff',
              fontSize: '14px'
            }}
          >
            <div
              style={{
                color: '#a0a0a0',
                fontSize: '12px',
                marginBottom: '4px'
              }}
            >
              🔴 AGORA
            </div>

            <div style={{ fontWeight: 'bold' }}>
              {currentVideo.video_atual}
            </div>
          </div>
        )}

        {/* Próximo vídeo */}
        {proximoVideo && (
          <div
            style={{
              marginTop: '24px',
              padding: '16px',
              backgroundColor: 'rgba(61, 110, 63, 0.15)',
              border: '1px solid rgba(61, 110, 63, 0.3)',
              borderRadius: '8px',
              color: '#fff',
              fontSize: '14px'
            }}
          >
            <div
              style={{
                color: '#a0a0a0',
                fontSize: '12px',
                marginBottom: '4px'
              }}
            >
              PRÓXIMO
            </div>

            <div style={{ fontWeight: 'bold' }}>
              {proximoVideo}
            </div>
          </div>
        )}

      </div>
    </div>
  )
}
