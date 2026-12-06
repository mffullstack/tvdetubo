
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { AuthAction, useAuthentication } from '../../auth/auth'
import './initial.css'

const features = [
  {
    number: '01',
    icon: '📺',
    tag: 'MULTIPLOS CANAIS',
    title: 'Troque de canal quando quiser',
    description:
      'Acesse diversos canais tematicos com programacoes dos anos 80 e 90. Filmes classicos, desenhos inesqueciveis e series que marcaram geracoes.',
  },
  {
    number: '02',
    icon: '🔴',
    tag: 'PROGRAMACAO 24H',
    title: 'TV ligada o tempo todo',
    description:
      'Como uma TV de verdade, a programacao passa continuamente. Escolha que horario deseja assistir e veja o que esta passando naquele momento.',
  },
  {
    number: '03',
    icon: '⏰',
    tag: 'GRADES HORARIAS',
    title: 'Consulte o que vem a seguir',
    description:
      'Veja a grade completa de cada canal, descubra o que esta passando agora e reserve seus programas favoritos para nao perder nada.',
  },
]

const channels = [
  {
    name: 'CARTOON CLASSICO',
    emoji: '🎨',
    highlight: 'Desenhos: He-Man, Thundercats, Transformers',
  },
  {
    name: 'AVENTURA & FICCAO',
    emoji: '🚀',
    highlight: 'Series: Jornada nas Estrelas, Arquivo X',
  },
  {
    name: 'DRAMA & ROMANCE',
    emoji: '💔',
    highlight: 'Classicos: Rainha Margot, Titanic',
  },
  {
    name: 'COMEDIA & HUMOR',
    emoji: '😂',
    highlight: 'Classicos: Os Simpsons, Seinfeld',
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
            TV<span>TOON</span><i />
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
                Comecara assistir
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
                REVIVA A TV QUE VOCE AMAVA
              </div>

              <h1>
                Ligue a TV e viaje nos{' '}
                <span>anos 80 e 90.</span>
              </h1>

              <p className="hero__description">
                TVToon eh uma plataforma de TV digital que traz de volta aquela sensacao nostalgica de ligar a televisao sem saber o que vai passar. Multiplos canais, programacao 24 horas, e aquele conforto de rever seus desenhos, filmes e series favoritos.
              </p>

              <div className="hero__actions">
                <AuthAction type="sign-up">
                  <button className="button button--primary button--large">
                    Comecara assistir <span>↗</span>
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
                24 horas ao vivo, sempre passando algo novo.
              </div>
            </div>

            <div className="hero-preview">
              <div className="preview-topbar">
                <div className="preview-brand">
                  TV<span>TOON</span>
                </div>

                <div className="preview-live">
                  <i /> AO VIVO
                </div>
              </div>

              <div className="preview-heading">
                <div>
                  <span className="preview-kicker">AGORA NA TV</span>
                  <h2>Cartoon Classico</h2>
                </div>

                <span className="preview-filter">19:30 - 20:00</span>
              </div>

              <article className="program-card">
                <div className="program-card__header">
                  <div className="program-icon">🎨</div>
                  <div className="program-info">
                    <strong>He-Man e os Mestres do Universo</strong>
                    <span>Classico - Temporada 2 - Episodio 15</span>
                  </div>
                </div>

                <p className="program-desc">
                  Skeletor planeja seu maior ataque a Eternia. He-Man e Battle Cat devem reunir todos os aliados para defender o reino.
                </p>

                <div className="program-tags">#80s #Desenho #Ficcao</div>

                <div className="program-actions">
                  <span>▶ Assistir Agora</span>
                  <span>+ Adicionar aos Favoritos</span>
                  <span>📅 Proximas Exibicoes</span>
                </div>
              </article>

              <article className="program-card program-card--next">
                <div className="program-card__header">
                  <div className="program-icon">⚡</div>
                  <div className="program-info">
                    <strong>ThunderCats</strong>
                    <span>Proximo - 20:00</span>
                  </div>
                </div>

                <p className="program-desc">
                  Nos voltamos! Reviva as aventuras dos guerreiros felinos no planeta Terceira Terra.
                </p>
              </article>

              <div className="preview-bottom">
                <span>PROXIMOS PROGRAMAS</span>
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
                Lembrada aquela sensacao de ligar a TV?{' '}
                <span>Agora em forma de streaming.</span>
              </h2>

              <p>
                TVToon recria a magia daqueles tempos em que voce ligava a TV e nao sabia exatamente o que ia encontrar. Com multiplos canais tematicos, programacao continua 24 horas e uma grade que muda a cada momento, voce nunca sabe qual sera seu proximo descobrimento. E TV de verdade, mas no seu tempo.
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
                TVToon oferece tudo que voce precisa para reviver aquela magia da TV classica, mas com a flexibilidade do streaming moderno.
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
                Diversos canais tematicos.{' '}
                <span>Algo para cada gosto.</span>
              </h2>

              <p>
                De desenhos animados classicos a series de ficcao cientifica, filmes de acao e dramas inesqueciveis. Todos os seus favoritos dos anos 80 e 90 em um so lugar, com programacao continua que nunca para.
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
                  <i /> DISPONIVEL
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
                  CLASSICO AGORA
                </span>

                <div className="rating-sheet__title">
                  THE SIMPSONS
                  <br />
                  SEASON 5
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
                  <span>90s - COMEDIA</span>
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
                <span>Uma capsula do tempo.</span>
              </h2>

              <p>
                Reviva seus programas favoritos com qualidade digital. De He-Man a Arquivo X, de Rainha Margot a Jornada nas Estrelas. Todos os classicos que marcaram geracoes, agora com um clique.
              </p>

              <ul className="check-list">
                <li><span>✓</span> Acervo completo dos anos 80 e 90</li>
                <li><span>✓</span> Programacao 24 horas sem parar</li>
                <li><span>✓</span> Multiplos canais tematicos</li>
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
              <span>esta aqui esperando por voce.</span>
            </h2>

            <p>
              Crie sua conta gratuitamente e mergulhe em uma experiencia nostalgica que resgata toda a magia da TV dos anos 80 e 90.
            </p>

            <AuthAction type="sign-up">
              <button className="button button--light button--large">
                Comecara agora <span>↗</span>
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
              TV<span>TOON</span><i />
            </a>

            <p>
              Reviva a magia da TV analogica em era digital. Programacao 24 horas de programas, filmes e series classicas dos anos 80 e 90.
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
            © {new Date().getFullYear()} TVToon. Revivendo classicos da TV.
          </span>
          <span>Projeto de streaming nostalgico.</span>
        </div>
      </footer>
    </div>
  )
}
