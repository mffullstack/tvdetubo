
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { AuthAction, useAuthentication } from '../../auth/auth'
import './initial.css'

const features = [
  {
    number: '01',
    icon: '📺',
    tag: 'MÚLTIPLOS CANAIS',
    title: 'Troque de canal quando quiser',
    description:
      'Acesse diversos canais temáticos com atrações dos anos 80 e 90: filmes clássicos, desenhos inesquecíveis e séries que marcaram gerações.',
  },
  {
    number: '02',
    icon: '🔴',
    tag: 'PROGRAMAÇÃO 24H',
    title: 'TV ligada o tempo todo',
    description:
      'Como em uma TV de verdade, a programação segue continuamente. Escolha o horário em que deseja assistir e confira o que está passando naquele momento.',
  },
  {
    number: '03',
    icon: '⏰',
    tag: 'GRADES HORÁRIAS',
    title: 'Consulte o que vem a seguir',
    description:
      'Veja a grade completa de cada canal, descubra o que está passando agora e reserve seus programas favoritos para não perder nada.',
  },
]

const channels = [
  {
    name: 'CARTOON CLÁSSICO',
    emoji: '🎨',
    highlight: 'Desenhos: He-Man, Thundercats, Transformers',
  },
  {
    name: 'AVENTURA & FICÇÃO',
    emoji: '🚀',
    highlight: 'Séries: Jornada nas Estrelas, Arquivo X',
  },
  {
    name: 'DRAMA & ROMANCE',
    emoji: '💔',
    highlight: 'Clássicos: Rainha Margot, Titanic',
  },
  {
    name: 'COMÉDIA & HUMOR',
    emoji: '😂',
    highlight: 'Clássicos: Os Flintstones',
  },
]

export default function InitialPage() {
  const { user, isLoaded, enabled } = useAuthentication()
  const navigate = useNavigate()

  useEffect(() => {
    if (enabled && isLoaded && user) {
      navigate('/canais', { replace: true })
    }
  }, [enabled, isLoaded, user, navigate])

  if (enabled && !isLoaded) {
    return <div className="initial-loading">Carregando...</div>
  }

  if (enabled && user) return null

  return (
    <div className="initial-page">
      <header className="site-header">
        <div className="site-header__inner">
          <a className="brand" href="#inicio">
            TV<span>DE TUBO</span><i />
          </a>

          <nav className="main-nav">
            <a href="#proposta">O Conceito</a>
            <a href="#funcionalidades">Como Funciona</a>
            <a href="#canais">Canais</a>
          </nav>

          <div className="header-actions">
            <AuthAction type="sign-in">
              <button className="button button--text">Entrar</button>
            </AuthAction>

            <AuthAction type="sign-up">
              <button className="button button--primary button--header">
                Começar a assistir
              </button>
            </AuthAction>
          </div>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero__glow" />

          <div className="container hero__layout">
            <div className="hero__copy">
              <div className="eyebrow">
                <span className="eyebrow__dot" />
                REVIVA A TV QUE VOCÊ AMAVA
              </div>

              <h1>
                Ligue a TV e viaje pelos{' '}
                <span>anos 80 e 90.</span>
              </h1>

              <p className="hero__description">
                TV de Tubo é uma plataforma de TV digital que traz de volta a
                sensação nostálgica de ligar a televisão sem saber o que vai
                passar. Com vários canais e programação contínua, você pode
                rever seus desenhos, filmes e séries favoritos a qualquer hora.
              </p>

              <div className="hero__actions">
                <AuthAction type="sign-up">
                  <button className="button button--primary button--large">
                    Começar a assistir <span>↗</span>
                  </button>
                </AuthAction>

                <a
                  className="button button--outline button--large"
                  href="#proposta"
                >
                  Saiba mais
                </a>
              </div>

              <div className="hero__note">
                <span>●</span>
                24 horas por dia, sempre com algo novo no ar.
              </div>
            </div>

            <div className="hero-preview">
              <div className="preview-topbar">
                <div className="preview-brand">
                  TV<span>DE TUBO</span>
                </div>

                <div className="preview-live">
                  <i /> AO VIVO
                </div>
              </div>

              <div className="preview-heading">
                <div>
                  <span className="preview-kicker">AGORA NA TV</span>
                  <h2>Cartoon Clássico</h2>
                </div>

                <span className="preview-filter">19:30 - 20:00</span>
              </div>

              <article className="program-card">
                <div className="program-card__header">
                  <div className="program-icon">🎨</div>
                  <div className="program-info">
                    <strong>He-Man e os Mestres do Universo</strong>
                    <span>Clássico · Temporada 2 · Episódio 15</span>
                  </div>
                </div>

                <p className="program-desc">
                  Skeletor planeja seu maior ataque a Eternia. He-Man e o Gato
                  Guerreiro precisam reunir todos os aliados para defender o
                  reino.
                </p>

                <div className="program-tags">#Anos80 #Desenho #Ficção</div>

                <div className="program-actions">
                  <span>▶ Assistir Agora</span>
                  <span>+ Adicionar aos Favoritos</span>
                  <span>📅 Próximas exibições</span>
                </div>
              </article>

              <article className="program-card program-card--next">
                <div className="program-card__header">
                  <div className="program-icon">⚡</div>
                  <div className="program-info">
                    <strong>ThunderCats</strong>
                    <span>A seguir · 20h</span>
                  </div>
                </div>

                <p className="program-desc">
                  As aventuras estão de volta! Reviva a jornada dos guerreiros
                  felinos no planeta Terceira Terra.
                </p>
              </article>

              <div className="preview-bottom">
                <span>PRÓXIMOS PROGRAMAS</span>
                <span className="preview-bars">
                  <i /><i /><i /><i /><i /><i /><i />
                </span>
              </div>

              <div className="preview-decoration preview-decoration--one" />
              <div className="preview-decoration preview-decoration--two" />
            </div>
          </div>

          <div className="hero__bottom container">
            <span>ASSISTA</span><i />
            <span>EXPLORE</span><i />
            <span>DESCUBRA</span><i />
            <span>REVIVA</span>
          </div>
        </section>

        <section className="intro-section section" id="proposta">
          <div className="container intro-grid">
            <div className="section-label">
              <span>01</span>
              <span>O CONCEITO</span>
            </div>

            <div className="intro-content">
              <h2>
                Lembra daquela sensação de ligar a TV?{' '}
                <span>Ela voltou, agora em versão digital.</span>
              </h2>

              <p>
                A TV de Tubo recria a magia daqueles tempos em que você ligava a
                TV sem saber exatamente o que encontraria. Com vários canais
                temáticos, programação ininterrupta e uma grade sempre em
                movimento, você nunca sabe o que vem a seguir. É TV de verdade,
                no seu tempo.
              </p>
            </div>
          </div>
        </section>

        <section
          className="features-section section"
          id="funcionalidades"
        >
          <div className="container">
            <div className="section-heading">
              <div>
                <div className="section-label">
                  <span>02</span>
                  <span>COMO FUNCIONA</span>
                </div>

                <h2>
                  Escolha seu canal. <span>Comece a assistir.</span>
                </h2>
              </div>

              <p>
                A TV de Tubo oferece tudo de que você precisa para reviver a
                magia da TV clássica, com a flexibilidade do streaming moderno.
              </p>
            </div>

            <div className="feature-grid">
              {features.map((feature) => (
                <article className="feature-card" key={feature.number}>
                  <div className="feature-card__top">
                    <span className="feature-card__number">
                      {feature.number}
                    </span>
                    <span className="feature-card__icon">
                      {feature.icon}
                    </span>
                  </div>

                  <span className="feature-card__tag">
                    {feature.tag}
                  </span>

                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>

                  <span className="feature-card__arrow">↗</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="community-section section" id="canais">
          <div className="container community-grid">
            <div className="community-copy">
              <div className="section-label">
                <span>03</span>
                <span>NOSSOS CANAIS</span>
              </div>

              <h2>
                Diversos canais temáticos.{' '}
                <span>Há opções para todos os gostos.</span>
              </h2>

              <p>
                De desenhos animados clássicos a séries de ficção científica,
                passando por filmes de ação e dramas inesquecíveis. Reveja seus
                programas favoritos dos anos 80 e 90 em um só lugar, com
                programação contínua que nunca para.
              </p>

              <AuthAction type="sign-up">
                <button className="button button--primary button--large">
                  Explorar canais <span>↗</span>
                </button>
              </AuthAction>
            </div>

            <div className="community-visual">
              <div className="community-visual__header">
                <span>GRADE DE CANAIS</span>
                <span className="community-status">
                  <i /> DISPONÍVEL
                </span>
              </div>

              <div className="channels-grid">
                {channels.map((channel) => (
                  <div className="channel-item" key={channel.name}>
                    <div className="channel-emoji">{channel.emoji}</div>
                    <div className="channel-name">{channel.name}</div>
                    <div className="channel-highlight">{channel.highlight}</div>
                  </div>
                ))}
              </div>

              <div className="community-stripe" />
            </div>
          </div>
        </section>

        <section className="ratings-section section">
          <div className="container ratings-layout">
            <div className="ratings-art">
              <div className="rating-sheet">
                <span className="rating-sheet__eyebrow">
                  CLÁSSICO EM EXIBIÇÃO
                </span>

                <div className="rating-sheet__title">
                  OS FLINTSTONES
                  <br />
                  TEMPORADA 1
                </div>

                <div className="rating-sheet__score">
                  5.0<span>/5</span>
                </div>

                <div className="rating-sheet__stars">
                  ★★★★★
                </div>

                <div className="rating-sheet__line" />

                <div className="rating-sheet__meta">
                  <span>NOSTALGIA PURA</span>
                  <span>ANOS 90 · COMÉDIA</span>
                </div>
              </div>

              <div className="rating-orbit rating-orbit--one" />
              <div className="rating-orbit rating-orbit--two" />
            </div>

            <div className="ratings-copy">
              <div className="section-label">
                <span>04</span>
                <span>NOSTALGIA GARANTIDA</span>
              </div>

              <h2>
                Mais do que um streaming.{' '}
                <span>Uma cápsula do tempo.</span>
              </h2>

              <p>
                Reviva, com qualidade digital, os programas que marcaram
                gerações — de He-Man a Arquivo X, de Rainha Margot a Jornada nas
                Estrelas. Tudo isso está a um clique de distância.
              </p>

              <ul className="check-list">
                <li><span>✓</span> Acervo completo dos anos 80 e 90</li>
                <li><span>✓</span> Programação 24 horas sem parar</li>
                <li><span>✓</span> Múltiplos canais temáticos</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="final-cta">
          <div className="container final-cta__inner">
            <div className="final-cta__eyebrow">
              <i /> <span>COMECE A ASSISTIR AGORA</span>
            </div>

            <h2>
              A TV dos seus melhores momentos
              <br />
              <span>está aqui esperando por você.</span>
            </h2>

            <p>
              Crie sua conta gratuitamente e mergulhe em uma experiência
              nostálgica que resgata toda a magia da TV dos anos 80 e 90.
            </p>

            <AuthAction type="sign-up">
              <button className="button button--light button--large">
                Começar agora <span>↗</span>
              </button>
            </AuthAction>
          </div>

          <div className="final-cta__graphic">TVTOON</div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container site-footer__top">
          <div className="footer-brand">
            <a className="brand" href="#inicio">
              TV<span>DE TUBO</span><i />
            </a>

            <p>
              Reviva a magia da TV analógica na era digital. Programação 24
              horas por dia, com filmes e séries clássicas dos anos 80 e 90.
            </p>
          </div>

          <div className="footer-nav">
            <a href="#proposta">O Conceito</a>
            <a href="#funcionalidades">Como Funciona</a>
            <a href="#canais">Canais</a>
            <a href="#inicio">Voltar ao topo ↑</a>
          </div>
        </div>

        <div className="container site-footer__bottom">
          <span>
            © {new Date().getFullYear()} TV de Tubo. Revivendo os clássicos da TV.
          </span>
          <span>Uma experiência de streaming nostálgica.</span>
        </div>
      </footer>
    </div>
  )
}
