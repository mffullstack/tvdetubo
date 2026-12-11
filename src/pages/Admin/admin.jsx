import { useCallback, useEffect, useRef, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { isAdminUser, useAuthentication } from '../../auth/auth'
import './admin.css'

const VIDEO_FILE_EXTENSION = /\.(mp4|m4v|mov|webm|mkv|avi|mpeg|mpg|ogv)$/i

function getFileId(file) {
  return `${file.name}-${file.size}-${file.lastModified}`
}

function formatFileSize(size) {
  if (size < 1024 * 1024) {
    return `${(size / 1024).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} KB`
  }

  return `${(size / (1024 * 1024)).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} MB`
}

function formatDuration(duration) {
  const seconds = Number(duration)
  if (!Number.isFinite(seconds) || seconds < 0) return 'Duração indisponível'

  return `${seconds} segundos`
}

function formatClock(duration) {
  const seconds = Math.max(0, Math.floor(Number(duration) || 0))
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const remainingSeconds = seconds % 60
  const clock = [minutes, remainingSeconds]
    .map((part) => String(part).padStart(2, '0'))
    .join(':')

  return hours > 0 ? `${hours}:${clock}` : clock
}

function getResponseData(payload) {
  if (!payload || typeof payload !== 'object') {
    throw new Error('A API retornou uma resposta inválida.')
  }
  if (payload.sucesso === false) {
    throw new Error(payload.mensagem || 'A API não conseguiu concluir a solicitação.')
  }

  return payload.dados ?? payload
}

function getVideos(payload) {
  const data = getResponseData(payload)
  const videos = Array.isArray(data)
    ? data
    : Array.isArray(data.videos)
      ? data.videos
      : Array.isArray(payload.videos)
        ? payload.videos
        : null

  if (!videos) throw new Error('A resposta da API não contém a programação.')
  return videos
}

function getChannels(payload) {
  const data = getResponseData(payload)
  const channels = Array.isArray(data)
    ? data
    : Array.isArray(data.canais)
      ? data.canais
      : data.canal && typeof data.canal === 'object'
        ? [data.canal]
        : typeof data.nome === 'string'
          ? [data]
          : null

  if (!channels) throw new Error('A resposta da API não contém os canais.')
  return channels
}

function getChannelId(channel, index) {
  return channel.id ?? channel.canal_id ?? channel._id ?? index + 1
}

function normalizeChannelId(channelId) {
  const numericId = Number(channelId)
  return Number.isInteger(numericId) ? numericId : channelId
}

export default function AdminPage() {
  const { user, isLoaded, enabled } = useAuthentication()
  const navigate = useNavigate()
  const [channels, setChannels] = useState([])
  const [selectedChannelId, setSelectedChannelId] = useState(1)
  const selectedChannelIdRef = useRef(selectedChannelId)
  const [programVideos, setProgramVideos] = useState([])
  const [onAir, setOnAir] = useState(null)
  const [refreshing, setRefreshing] = useState(false)
  const [studioError, setStudioError] = useState(null)
  const [studioNotice, setStudioNotice] = useState(null)
  const [removingIndex, setRemovingIndex] = useState(null)
  const [savingOrder, setSavingOrder] = useState(false)
  const [draggedIndex, setDraggedIndex] = useState(null)
  const [selectedFiles, setSelectedFiles] = useState([])
  const [selectionError, setSelectionError] = useState(null)
  const [youtubeUrl, setYoutubeUrl] = useState('')
  const [extractedVideo, setExtractedVideo] = useState(null)
  const [extracting, setExtracting] = useState(false)
  const [extractionError, setExtractionError] = useState(null)
  const [manualModalOpen, setManualModalOpen] = useState(false)
  const [manualVideo, setManualVideo] = useState({
    titulo: '',
    youtubeId: '',
    duracao: ''
  })
  const [addingVideo, setAddingVideo] = useState(false)
  const [addError, setAddError] = useState(null)
  const [addSuccess, setAddSuccess] = useState(null)

  useEffect(() => {
    selectedChannelIdRef.current = selectedChannelId
  }, [selectedChannelId])

  const loadStudioData = useCallback(async (signal) => {
    setRefreshing(true)
    try {
      const apiUrl = import.meta.env.VITE_API_URL
      if (!apiUrl) throw new Error('VITE_API_URL não está configurada')
      const baseUrl = apiUrl.replace(/\/+$/, '')
      const requestOptions = signal ? { signal } : {}
      const [channelsResponse, videosResponse] = await Promise.all([
        fetch(`${baseUrl}/canais`, requestOptions),
        fetch(
          `${baseUrl}/canais/${encodeURIComponent(selectedChannelId)}/videos`,
          requestOptions
        )
      ])

      if (!channelsResponse.ok || !videosResponse.ok) {
        throw new Error('Não foi possível carregar os dados da programação.')
      }

      const [channelsPayload, videosPayload] = await Promise.all([
        channelsResponse.json(),
        videosResponse.json()
      ])
      const channelsData = getChannels(channelsPayload)
      const videosData = getVideos(videosPayload)
      const selectedChannel = channelsData.find((channel, index) =>
        String(getChannelId(channel, index)) === String(selectedChannelId)
      )

      if (!selectedChannel) {
        throw new Error('O canal selecionado não foi encontrado.')
      }

      if (signal?.aborted) return false
      setChannels(channelsData)
      setProgramVideos(videosData)
      setOnAir(selectedChannel.agora || null)
      setStudioError(null)
      return true
    } catch (error) {
      if (error.name === 'AbortError') return false
      console.error('Erro ao carregar o estúdio de programação:', error)
      setStudioError(error.message || 'Ocorreu um erro ao carregar a programação.')
      return false
    } finally {
      if (!signal?.aborted) setRefreshing(false)
    }
  }, [selectedChannelId])

  useEffect(() => {
    if (!enabled || !isLoaded || !user || !isAdminUser(user)) return undefined

    const controller = new AbortController()
    loadStudioData(controller.signal)
    return () => controller.abort()
  }, [enabled, isLoaded, user, loadStudioData])

  if (!enabled) {
    return (
      <div className="admin-page">
        <div className="admin-wrapper">
          <section className="admin-panel admin-access-denied">
            <span className="admin-eyebrow">ÁREA RESTRITA</span>
            <h1>Login indisponível</h1>
            <p>Ative a autenticação Clerk para acessar a administração.</p>
          </section>
        </div>
      </div>
    )
  }
  if (!isLoaded) {
    return <div className="admin-loading">Verificando acesso...</div>
  }
  if (!user) {
    return (
      <Navigate
        to={{ pathname: '/sign-in', search: '?redirect_url=%2Fadmin' }}
        replace
      />
    )
  }

  if (!isAdminUser(user)) {
    return (
      <div className="admin-page">
        <div className="admin-wrapper">
          <section className="admin-panel admin-access-denied">
            <span className="admin-eyebrow">ÁREA RESTRITA</span>
            <h1>Acesso não autorizado</h1>
            <p>Sua conta não tem permissão para acessar a administração.</p>
            <button className="admin-secondary-button" onClick={() => navigate('/canais')}>
              Voltar aos canais
            </button>
          </section>
        </div>
      </div>
    )
  }

  const handleFilesChange = (event) => {
    const files = Array.from(event.target.files || [])
    const videoFiles = files.filter(
      (file) => file.type.startsWith('video/') || VIDEO_FILE_EXTENSION.test(file.name)
    )
    const rejectedCount = files.length - videoFiles.length

    setSelectedFiles((currentFiles) => {
      const existingIds = new Set(currentFiles.map(({ id }) => id))
      const additions = videoFiles
        .filter((file) => {
          const id = getFileId(file)
          if (existingIds.has(id)) return false
          existingIds.add(id)
          return true
        })
        .map((file) => ({ id: getFileId(file), file }))

      return [...currentFiles, ...additions]
    })

    setSelectionError(
      rejectedCount > 0
        ? `${rejectedCount} arquivo(s) ignorado(s): selecione apenas vídeos.`
        : null
    )
    event.target.value = ''
  }

  const removeFile = (fileId) => {
    setSelectedFiles((currentFiles) =>
      currentFiles.filter(({ id }) => id !== fileId)
    )
  }

  const handleYoutubeSubmit = async (event) => {
    event.preventDefault()
    const extractionChannelId = selectedChannelId
    setExtracting(true)
    setExtractionError(null)
    setExtractedVideo(null)

    try {
      const apiUrl = import.meta.env.VITE_API_URL
      if (!apiUrl) throw new Error('VITE_API_URL não está configurada')

      const response = await fetch(`${apiUrl.replace(/\/$/, '')}/youtube/extrair`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: youtubeUrl.trim() })
      })

      if (!response.ok) {
        throw new Error('Não foi possível extrair os dados deste vídeo.')
      }

      const payload = await response.json()
      if (payload.sucesso !== true || !payload.dados) {
        throw new Error(payload.mensagem || 'A API não retornou os dados do vídeo.')
      }

      const { titulo, youtube_id: youtubeId, duracao } = payload.dados
      if (typeof titulo !== 'string' || typeof youtubeId !== 'string' || !youtubeId) {
        throw new Error('A API retornou os dados do vídeo em um formato inválido.')
      }

      if (
        String(selectedChannelIdRef.current) !== String(extractionChannelId)
      ) {
        return
      }

      setExtractedVideo({
        titulo,
        youtubeId,
        duracao,
        channelId: extractionChannelId
      })
    } catch (error) {
      console.error('Erro ao extrair vídeo do YouTube:', error)
      setExtractionError(error.message || 'Ocorreu um erro ao extrair o vídeo.')
    } finally {
      setExtracting(false)
    }
  }

  const addVideo = async (video) => {
    const {
      titulo,
      youtubeId,
      duracao,
      channelId = selectedChannelId
    } = video
    const targetChannelId = normalizeChannelId(channelId)

    if (String(targetChannelId) !== String(selectedChannelId)) {
      setAddError('Extraia o vídeo novamente no canal selecionado.')
      setAddSuccess(null)
      return false
    }

    const durationInSeconds = Number(duracao)
    if (!titulo.trim() || !youtubeId.trim() || !Number.isInteger(durationInSeconds) || durationInSeconds <= 0) {
      setAddError('Informe título, ID do YouTube e duração válida em segundos.')
      setAddSuccess(null)
      return false
    }

    setAddingVideo(true)
    setAddError(null)
    setAddSuccess(null)

    try {
      const apiUrl = import.meta.env.VITE_API_URL
      if (!apiUrl) throw new Error('VITE_API_URL não está configurada')

      const response = await fetch(
        `${apiUrl.replace(/\/+$/, '')}/canal/adicionar-video`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            titulo: titulo.trim(),
            youtube_id: youtubeId.trim(),
            duracao: durationInSeconds,
            canal_id: targetChannelId
          })
        }
      )
      const payload = await response.json()

      if (!response.ok || payload?.sucesso === false) {
        throw new Error(payload?.mensagem || 'Não foi possível adicionar o vídeo à programação.')
      }

      setAddSuccess(payload?.mensagem || 'Vídeo adicionado à programação com sucesso.')
      await loadStudioData()
      return true
    } catch (error) {
      console.error('Erro ao adicionar vídeo à programação:', error)
      setAddError(error.message || 'Ocorreu um erro ao adicionar o vídeo.')
      return false
    } finally {
      setAddingVideo(false)
    }
  }

  const handleManualSubmit = async (event) => {
    event.preventDefault()
    const added = await addVideo(manualVideo)
    if (added) {
      setManualVideo({ titulo: '', youtubeId: '', duracao: '' })
      setManualModalOpen(false)
    }
  }

  const removeProgramVideo = async (index) => {
    setRemovingIndex(index)
    setStudioError(null)
    setStudioNotice(null)

    try {
      const apiUrl = import.meta.env.VITE_API_URL
      if (!apiUrl) throw new Error('VITE_API_URL não está configurada')

      const response = await fetch(
        `${apiUrl.replace(/\/+$/, '')}/canais/${encodeURIComponent(selectedChannelId)}/videos/${index}`,
        { method: 'DELETE' }
      )
      const responseText = await response.text()
      const payload = responseText ? JSON.parse(responseText) : null

      if (!response.ok || payload?.sucesso === false) {
        throw new Error(payload?.mensagem || 'Não foi possível remover o vídeo.')
      }

      await loadStudioData()
      setStudioNotice(payload?.mensagem || 'Vídeo removido da programação.')
    } catch (error) {
      console.error('Erro ao remover vídeo da programação:', error)
      setStudioError(error.message || 'Ocorreu um erro ao remover o vídeo.')
    } finally {
      setRemovingIndex(null)
    }
  }

  const saveProgramOrder = async (orderedVideos, fromIndex, toIndex) => {
    setSavingOrder(true)
    setStudioError(null)
    setStudioNotice(null)

    try {
      const apiUrl = import.meta.env.VITE_API_URL
      if (!apiUrl) throw new Error('VITE_API_URL não está configurada')
      const endpoint = `${apiUrl.replace(/\/+$/, '')}/canal/trocar-videos`
      let cursor = fromIndex
      let lastMessage = null

      while (cursor !== toIndex) {
        const nextPosition = cursor + (toIndex > cursor ? 1 : -1)
        const response = await fetch(endpoint, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            posicao_1: cursor + 1,
            posicao_2: nextPosition + 1,
            canal_id: normalizeChannelId(selectedChannelId)
          })
        })
        const payload = await response.json()

        if (!response.ok || payload?.sucesso !== true) {
          throw new Error(
            payload?.mensagem ||
            payload?.erro ||
            'Não foi possível alterar a ordem dos vídeos.'
          )
        }

        lastMessage = payload.mensagem || lastMessage
        cursor = nextPosition
      }

      setProgramVideos(orderedVideos)
      setStudioNotice(lastMessage || 'Ordem dos vídeos alterada com sucesso.')
      await loadStudioData()
    } catch (error) {
      console.error('Erro ao alterar a ordem da programação:', error)
      await loadStudioData()
      setStudioError(error.message || 'Ocorreu um erro ao alterar a ordem dos vídeos.')
    } finally {
      setSavingOrder(false)
    }
  }

  const moveProgramVideo = (fromIndex, toIndex) => {
    if (
      savingOrder ||
      removingIndex !== null ||
      fromIndex === toIndex ||
      fromIndex < 0 ||
      toIndex < 0 ||
      fromIndex >= programVideos.length ||
      toIndex >= programVideos.length
    ) {
      return
    }

    const reorderedVideos = [...programVideos]
    const [video] = reorderedVideos.splice(fromIndex, 1)
    reorderedVideos.splice(toIndex, 0, video)
    saveProgramOrder(reorderedVideos, fromIndex, toIndex)
  }

  const currentProgramVideo = programVideos.find(
    (video) => video.youtube_id && video.youtube_id === onAir?.youtube_id
  )
  const currentTitle =
    currentProgramVideo?.titulo ||
    currentProgramVideo?.video_atual ||
    (typeof onAir?.video_atual === 'string' ? onAir.video_atual : null) ||
    onAir?.titulo ||
    'Nenhum vídeo identificado no ar'
  const currentDuration = currentProgramVideo?.duracao || onAir?.duracao || 0
  const currentSecond = Number(onAir?.segundo_atual) || 0
  const progress = currentDuration > 0
    ? Math.min(100, Math.max(0, (currentSecond / currentDuration) * 100))
    : 0
  const nextVideo = onAir?.proximo_video
  const nextTitle = typeof nextVideo === 'string'
    ? nextVideo
    : nextVideo?.titulo || nextVideo?.video_atual || 'Próximo vídeo não informado'
  const studioChannel = channels.find((channel, index) =>
    String(getChannelId(channel, index)) === String(selectedChannelId)
  )

  const handleChannelChange = (event) => {
    setSelectedChannelId(event.target.value)
    setProgramVideos([])
    setOnAir(null)
    setStudioError(null)
    setStudioNotice(null)
    setAddError(null)
    setAddSuccess(null)
    setExtractedVideo(null)
    setExtractionError(null)
  }

  return (
    <div className="admin-page">
      <div className="admin-wrapper">
        <header className="admin-heading">
          <div>
            <span className="admin-eyebrow">TV DE TUBO · CONTROLE MESTRE</span>
            <h1>Estúdio de programação</h1>
            <p>Monitore o canal e gerencie a grade de exibição.</p>
            <label className="admin-channel-selector">
              <span>CANAL</span>
              <select
                value={selectedChannelId}
                onChange={handleChannelChange}
                disabled={refreshing || channels.length === 0}
              >
                {channels.map((channel, index) => (
                  <option
                    key={getChannelId(channel, index)}
                    value={getChannelId(channel, index)}
                  >
                    {channel.nome || `Canal ${index + 1}`}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="admin-heading-actions">
            <button
              className="admin-secondary-button"
              onClick={() => loadStudioData()}
              disabled={refreshing}
            >
              {refreshing ? 'Atualizando...' : '↻ Atualizar estúdio'}
            </button>
            <button
              className="admin-secondary-button"
              onClick={() => navigate('/canais')}
            >
              ← Canais
            </button>
          </div>
        </header>

        <section className="admin-studio" aria-labelledby="admin-studio-title">
          <div className="admin-studio-topline">
            <div>
              <span className="admin-eyebrow">TRANSMISSÃO E PROGRAMAÇÃO</span>
              <h2 id="admin-studio-title">Painel do estúdio</h2>
            </div>
            <span className={`admin-live-indicator${onAir?.youtube_id ? ' is-live' : ''}`}>
              <span aria-hidden="true" />
              {onAir?.youtube_id ? 'NO AR' : 'SINAL EM ESPERA'}
            </span>
          </div>

          <div className="admin-studio-grid">
            <section className="admin-monitor" aria-label="Monitor de transmissão">
              <div className="admin-monitor-bar">
                <span>MONITOR DE PROGRAMA</span>
                <span>CH {String(selectedChannelId).padStart(2, '0')} · PREVIEW</span>
              </div>
              <div className="admin-monitor-screen">
                {onAir?.youtube_id ? (
                  <iframe
                    key={onAir.youtube_id}
                    src={`https://www.youtube.com/embed/${encodeURIComponent(onAir.youtube_id)}?autoplay=1&mute=1&controls=0&rel=0&start=${Math.max(0, Math.floor(Number(onAir.segundo_atual) || 0))}`}
                    title={`Prévia da transmissão: ${currentTitle}`}
                    allow="encrypted-media; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <div className="admin-monitor-standby">
                    <span aria-hidden="true">▣</span>
                    <strong>Aguardando sinal</strong>
                    <small>Os dados do vídeo atual aparecerão aqui.</small>
                  </div>
                )}
                <span className="admin-monitor-timecode">
                  {formatClock(currentSecond)} / {formatClock(currentDuration)}
                </span>
              </div>
              <div className="admin-monitor-caption">
                <div>
                  <span className="admin-micro-label">AGORA NO AR</span>
                  <strong>{currentTitle}</strong>
                </div>
                <span className="admin-channel-badge">
                  {studioChannel?.nome || 'CANAL PRINCIPAL'}
                </span>
              </div>
              <div
                className="admin-progress-track"
                role="progressbar"
                aria-label="Progresso do vídeo atual"
                aria-valuemin="0"
                aria-valuemax="100"
                aria-valuenow={Math.round(progress)}
              >
                <span style={{ width: `${progress}%` }} />
              </div>
            </section>

            <aside className="admin-control-room">
              <div className="admin-control-card admin-current-card">
                <span className="admin-control-label"><i /> EM EXIBIÇÃO</span>
                <strong>{currentTitle}</strong>
                <small>
                  {formatClock(currentSecond)} decorridos
                  {currentDuration > 0 ? ` · ${formatClock(Math.max(0, currentDuration - currentSecond))} restantes` : ''}
                </small>
              </div>
              <div className="admin-control-card admin-next-card">
                <span className="admin-control-label">A SEGUIR</span>
                <strong>{nextTitle}</strong>
                <small>
                  {typeof nextVideo === 'object' && nextVideo?.duracao
                    ? formatDuration(nextVideo.duracao)
                    : 'Próxima atração da grade'}
                </small>
              </div>
              <div className="admin-studio-metrics">
                <div>
                  <span>NA GRADE</span>
                  <strong>{programVideos.length}</strong>
                  <small>vídeos</small>
                </div>
                <div>
                  <span>CANAIS</span>
                  <strong>{channels.length}</strong>
                  <small>cadastrados</small>
                </div>
              </div>
              <div className="admin-channel-list" aria-label="Canais cadastrados">
                {channels.map((channel, index) => (
                  <span key={channel.nome || index}>
                    <i aria-hidden="true" />
                    {channel.nome || `Canal ${index + 1}`}
                  </span>
                ))}
              </div>
            </aside>
          </div>

          <div className="admin-studio-actions">
            <button
              className="admin-secondary-button admin-manual-add-button"
              type="button"
              onClick={() => {
                setAddError(null)
                setAddSuccess(null)
                setManualModalOpen(true)
              }}
            >
              <span aria-hidden="true">＋</span>
              Adicionar manualmente
            </button>

            <details className="admin-youtube-collapse">
              <summary>
                <span className="admin-upload-summary-icon" aria-hidden="true">▶</span>
                <span>
                  <strong>Extrair vídeo do YouTube</strong>
                  <small>Buscar título, ID e duração pela URL</small>
                </span>
                <span className="admin-upload-toggle">Mostrar / ocultar</span>
              </summary>
              <section className="admin-youtube-content" aria-labelledby="admin-youtube-title">
                <div className="admin-panel-heading">
                  <div>
                    <h2 id="admin-youtube-title">Extrair vídeo do YouTube</h2>
                    <p>Informe o endereço do vídeo para consultar os dados na API.</p>
                  </div>
                </div>

                <form className="admin-youtube-form" onSubmit={handleYoutubeSubmit}>
                  <label htmlFor="admin-youtube-url">URL do vídeo</label>
                  <div className="admin-youtube-input-row">
                    <input
                      id="admin-youtube-url"
                      type="url"
                      placeholder="https://www.youtube.com/watch?v=..."
                      value={youtubeUrl}
                      onChange={(event) => setYoutubeUrl(event.target.value)}
                      required
                    />
                    <button
                      className="admin-submit-button"
                      type="submit"
                      disabled={extracting || !youtubeUrl.trim()}
                    >
                      {extracting ? 'Extraindo...' : 'Extrair dados'}
                    </button>
                  </div>
                </form>

                {extractionError && (
                  <p className="admin-selection-error" role="alert">
                    {extractionError}
                  </p>
                )}

                {extracting && (
                  <p className="admin-extraction-status" role="status">
                    Consultando os dados do vídeo...
                  </p>
                )}

                {extractedVideo && (
                  <article className="admin-youtube-card" aria-label="Dados do vídeo extraído">
                    <img
                      className="admin-youtube-thumbnail"
                      src={`https://img.youtube.com/vi/${encodeURIComponent(extractedVideo.youtubeId)}/hqdefault.jpg`}
                      alt=""
                    />
                    <div className="admin-youtube-details">
                      <span className="admin-youtube-label">VÍDEO EXTRAÍDO</span>
                      <h3>{extractedVideo.titulo}</h3>
                      <dl>
                        <div>
                          <dt>Duração</dt>
                          <dd>{formatDuration(extractedVideo.duracao)}</dd>
                        </div>
                        <div>
                          <dt>ID do YouTube</dt>
                          <dd>{extractedVideo.youtubeId}</dd>
                        </div>
                      </dl>
                      <button
                        className="admin-submit-button admin-action-button"
                        type="button"
                        disabled={addingVideo}
                        onClick={() => addVideo(extractedVideo)}
                      >
                        {addingVideo ? 'Adicionando...' : 'Adicionar à programação'}
                      </button>
                    </div>
                  </article>
                )}
              </section>
            </details>
          </div>

          {addError && !manualModalOpen && (
            <p className="admin-selection-error" role="alert">{addError}</p>
          )}
          {addSuccess && (
            <p className="admin-add-success" role="status">{addSuccess}</p>
          )}

          {studioError && (
            <p className="admin-selection-error" role="alert">{studioError}</p>
          )}
          {studioNotice && (
            <p className="admin-add-success" role="status">{studioNotice}</p>
          )}

          <section className="admin-program" aria-labelledby="admin-program-title">
            <div className="admin-program-heading">
              <div>
                <span className="admin-micro-label">ROTEIRO DE EXIBIÇÃO</span>
                <h3 id="admin-program-title">Programação do canal</h3>
              </div>
              <span className="admin-program-count">{programVideos.length} ITENS</span>
            </div>

            {refreshing && programVideos.length === 0 ? (
              <p className="admin-empty-state">Conectando com o controle mestre...</p>
            ) : programVideos.length === 0 ? (
              <p className="admin-empty-state">A grade ainda não tem vídeos cadastrados.</p>
            ) : (
              <ol className="admin-program-list">
                {programVideos.map((video, index) => (
                  <li
                    className={`admin-program-item${video.youtube_id === onAir?.youtube_id ? ' is-playing' : ''}${draggedIndex === index ? ' is-dragging' : ''}`}
                    draggable={removingIndex === null && !savingOrder}
                    onDragStart={() => setDraggedIndex(index)}
                    onDragOver={(event) => event.preventDefault()}
                    onDrop={(event) => {
                      event.preventDefault()
                      if (draggedIndex !== null) moveProgramVideo(draggedIndex, index)
                      setDraggedIndex(null)
                    }}
                    onDragEnd={() => setDraggedIndex(null)}
                    key={`${video.youtube_id || 'video'}-${index}`}
                  >
                    <span className="admin-program-index">{String(index + 1).padStart(2, '0')}</span>
                    <span
                      className="admin-drag-handle"
                      aria-label="Arraste para reordenar"
                      title="Arraste para reordenar"
                    >
                      ⠿
                    </span>
                    <img
                      className="admin-program-thumbnail"
                      src={`https://img.youtube.com/vi/${encodeURIComponent(video.youtube_id || '')}/mqdefault.jpg`}
                      alt=""
                      loading="lazy"
                    />
                    <div className="admin-program-info">
                      <strong>{video.titulo || video.video_atual || 'Vídeo sem título'}</strong>
                      <span>
                        {formatDuration(video.duracao)}
                        {video.youtube_id ? ` · ID ${video.youtube_id}` : ''}
                      </span>
                    </div>
                    {video.youtube_id === onAir?.youtube_id && (
                      <span className="admin-program-live">NO AR</span>
                    )}
                    <div className="admin-order-controls">
                      <button
                        type="button"
                        disabled={index === 0 || savingOrder || removingIndex !== null}
                        onClick={() => moveProgramVideo(index, index - 1)}
                        aria-label={`Mover ${video.titulo || 'vídeo'} para cima`}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        disabled={index === programVideos.length - 1 || savingOrder || removingIndex !== null}
                        onClick={() => moveProgramVideo(index, index + 1)}
                        aria-label={`Mover ${video.titulo || 'vídeo'} para baixo`}
                      >
                        ↓
                      </button>
                    </div>
                    <button
                      className="admin-remove-button"
                      type="button"
                      disabled={removingIndex !== null || savingOrder}
                      onClick={() => removeProgramVideo(index)}
                      aria-label={`Remover ${video.titulo || video.video_atual || 'vídeo'} da programação`}
                    >
                      {removingIndex === index ? 'Removendo...' : 'Remover'}
                    </button>
                  </li>
                ))}
              </ol>
            )}
          </section>
        </section>

        <details className="admin-upload-collapse">
          <summary>
            <span className="admin-upload-summary-icon" aria-hidden="true">↑</span>
            <span>
              <strong>Upload de arquivos de vídeo</strong>
              <small>Área mantida para envio local · {selectedFiles.length} selecionados</small>
            </span>
            <span className="admin-upload-toggle">Mostrar / ocultar</span>
          </summary>
          <section className="admin-panel admin-upload-panel" aria-labelledby="admin-upload-title">
            <div className="admin-panel-heading">
              <div>
                <h2 id="admin-upload-title">Adicionar vídeos</h2>
                <p>Selecione um ou mais arquivos de vídeo do seu dispositivo.</p>
              </div>
            </div>

            <label className="admin-file-picker" htmlFor="admin-video-files">
              <input
                id="admin-video-files"
                type="file"
                accept="video/*"
                multiple
                onChange={handleFilesChange}
              />
              <span className="admin-upload-icon" aria-hidden="true">↑</span>
              <strong>Selecionar vídeos</strong>
              <span>Formatos de vídeo aceitos pelo navegador</span>
            </label>

            {selectionError && (
              <p className="admin-selection-error" role="alert">
                {selectionError}
              </p>
            )}

            <div className="admin-selected-header">
              <h3>Arquivos selecionados</h3>
              <span>{selectedFiles.length}</span>
            </div>

            {selectedFiles.length === 0 ? (
              <p className="admin-empty-state">Nenhum vídeo selecionado.</p>
            ) : (
              <ul className="admin-file-list">
                {selectedFiles.map(({ id, file }) => (
                  <li className="admin-file-item" key={id}>
                    <span className="admin-file-icon" aria-hidden="true">▶</span>
                    <span className="admin-file-info">
                      <strong>{file.name}</strong>
                      <small>{formatFileSize(file.size)}</small>
                    </span>
                    <button
                      className="admin-remove-button"
                      type="button"
                      onClick={() => removeFile(id)}
                      aria-label={`Remover ${file.name}`}
                    >
                      Remover
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <div className="admin-upload-notice" role="status">
              Os arquivos ficam apenas nesta página. O envio será habilitado quando
              a integração com a API for implementada.
            </div>
            <button className="admin-submit-button" type="button" disabled>
              Enviar vídeos
            </button>
          </section>
        </details>
      </div>

      {manualModalOpen && (
        <div className="admin-modal-overlay">
          <section
            className="admin-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-manual-modal-title"
          >
            <div className="admin-modal-heading">
              <div>
                <span className="admin-eyebrow">ADICIONAR À PROGRAMAÇÃO</span>
                <h2 id="admin-manual-modal-title">Adicionar vídeo manualmente</h2>
              </div>
              <button
                className="admin-modal-close"
                type="button"
                onClick={() => setManualModalOpen(false)}
                disabled={addingVideo}
                aria-label="Fechar"
              >
                ×
              </button>
            </div>

            <form className="admin-manual-form" onSubmit={handleManualSubmit}>
              <label htmlFor="admin-manual-title">Título</label>
              <input
                id="admin-manual-title"
                type="text"
                value={manualVideo.titulo}
                onChange={(event) => setManualVideo((current) => ({
                  ...current,
                  titulo: event.target.value
                }))}
                required
              />

              <label htmlFor="admin-manual-youtube-id">ID do YouTube</label>
              <input
                id="admin-manual-youtube-id"
                type="text"
                value={manualVideo.youtubeId}
                onChange={(event) => setManualVideo((current) => ({
                  ...current,
                  youtubeId: event.target.value
                }))}
                required
              />

              <label htmlFor="admin-manual-duration">Duração (segundos)</label>
              <input
                id="admin-manual-duration"
                type="number"
                min="1"
                step="1"
                value={manualVideo.duracao}
                onChange={(event) => setManualVideo((current) => ({
                  ...current,
                  duracao: event.target.value
                }))}
                required
              />

              {addError && (
                <p className="admin-selection-error" role="alert">{addError}</p>
              )}

              <div className="admin-modal-actions">
                <button
                  className="admin-secondary-button"
                  type="button"
                  onClick={() => setManualModalOpen(false)}
                  disabled={addingVideo}
                >
                  Cancelar
                </button>
                <button
                  className="admin-submit-button admin-action-button"
                  type="submit"
                  disabled={addingVideo}
                >
                  {addingVideo ? 'Adicionando...' : 'Adicionar vídeo'}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  )
}
