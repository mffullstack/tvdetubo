import { useState } from 'react'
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

export default function AdminPage() {
  const { user, isLoaded, enabled } = useAuthentication()
  const navigate = useNavigate()
  const [selectedFiles, setSelectedFiles] = useState([])
  const [selectionError, setSelectionError] = useState(null)
  const [youtubeUrl, setYoutubeUrl] = useState('')
  const [extractedVideo, setExtractedVideo] = useState(null)
  const [extracting, setExtracting] = useState(false)
  const [extractionError, setExtractionError] = useState(null)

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

      setExtractedVideo({ titulo, youtubeId, duracao })
    } catch (error) {
      console.error('Erro ao extrair vídeo do YouTube:', error)
      setExtractionError(error.message || 'Ocorreu um erro ao extrair o vídeo.')
    } finally {
      setExtracting(false)
    }
  }

  return (
    <div className="admin-page">
      <div className="admin-wrapper">
        <header className="admin-heading">
          <div>
            <span className="admin-eyebrow">PAINEL ADMINISTRATIVO</span>
            <h1>Upload de vídeos</h1>
            <p>Prepare os vídeos para o catálogo do TV de Tubo.</p>
          </div>
          <button
            className="admin-secondary-button"
            onClick={() => navigate('/canais')}
          >
            ← Canais
          </button>
        </header>

        <section className="admin-panel" aria-labelledby="admin-upload-title">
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
            <p className="admin-empty-state">
              Nenhum vídeo selecionado.
            </p>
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

        <section className="admin-panel" aria-labelledby="admin-youtube-title">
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
              </div>
            </article>
          )}
        </section>
      </div>
    </div>
  )
}
