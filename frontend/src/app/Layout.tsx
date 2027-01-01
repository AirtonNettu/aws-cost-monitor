import { useEffect, useRef, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  ArrowUpRight,
  Bell,
  ChartNoAxesCombined,
  ChevronRight,
  Cloud,
  FlaskConical,
  ExternalLink,
  History,
  LayoutDashboard,
  Menu,
  Moon,
  Sparkles,
  Sun,
  X,
} from 'lucide-react'
import { useApp } from './context'

const nav = [
  { path: '/', title: 'Visão geral', Icon: LayoutDashboard },
  { path: '/costs', title: 'Análise de custos', Icon: ChartNoAxesCombined },
  { path: '/alerts', title: 'Alertas FinOps', Icon: Bell },
  { path: '/ai', title: 'Analista IA', Icon: Sparkles },
  { path: '/history', title: 'Histórico', Icon: History },
]
function initialTheme(): 'dark' | 'light' {
  try {
    return localStorage.getItem('cost-monitor-theme-v2') === 'dark'
      ? 'dark'
      : 'light'
  } catch {
    return 'light'
  }
}
export function Layout() {
  const { client } = useApp()
  const location = useLocation()
  const [theme, setTheme] = useState(initialTheme)
  const [menu, setMenu] = useState(false)
  const main = useRef<HTMLElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const sidebar = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!menu) return
    sidebar.current?.querySelector<HTMLAnchorElement>('nav a')?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenu(false)
        menuButton.current?.focus()
      }
      if (event.key !== 'Tab') return
      const controls = sidebar.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      )
      if (!controls?.length) return
      const first = controls[0]!
      const last = controls[controls.length - 1]!
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', close)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', close)
    }
  }, [menu])
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('cost-monitor-theme-v2', theme)
    } catch {
      /* Theme still works without storage. */
    }
  }, [theme])
  useEffect(() => {
    const page =
      nav.find((item) => item.path === location.pathname)?.title ?? 'Histórico'
    document.title = `${page} · AWS Cost Monitor`
    main.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [location.pathname])
  const current =
    nav.find((item) => item.path === location.pathname)?.title ?? 'Histórico'
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Pular para o conteúdo
      </a>
      {menu && (
        <button
          className="menu-backdrop"
          aria-label="Fechar navegação"
          onClick={() => {
            setMenu(false)
            menuButton.current?.focus()
          }}
        />
      )}
      <aside
        ref={sidebar}
        id="sidebar"
        className={`sidebar ${menu ? 'is-open' : ''}`}
        aria-label="Menu principal"
        role={menu ? 'dialog' : undefined}
        aria-modal={menu ? true : undefined}
      >
        <NavLink
          className="brand"
          to="/"
          onClick={() => setMenu(false)}
          aria-label="AWS Cost Monitor"
        >
          <span className="brand-mark">
            <Cloud size={24} aria-hidden="true" />
          </span>
          <span>
            Cost Monitor<small>AWS / FINOPS</small>
          </span>
        </NavLink>
        <div className="workspace-label">
          <span className="workspace-icon">N</span>
          <div>
            Netto Labs
            <small>
              {client.mode === 'mock'
                ? 'Demonstração pública'
                : 'Instalação própria'}
            </small>
          </div>
          <span className="workspace-status" aria-hidden="true" />
        </div>
        <p className="nav-label">EXPLORAR WORKSPACE</p>
        <nav aria-label="Navegação principal">
          {nav.map(({ path, title, Icon }, index) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              onClick={() => setMenu(false)}
            >
              <Icon size={19} aria-hidden="true" />
              <span>{title}</span>
              <small className="nav-index" aria-hidden="true">
                0{index + 1}
              </small>
              {path === '/ai' && (
                <span className="nav-new" aria-hidden="true">
                  IA
                </span>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-note">
            <span className="eyebrow">VISIBILIDADE É O PRIMEIRO PASSO</span>
            <strong>
              Sua nuvem.
              <br />
              Sob perspectiva.
            </strong>
            <p>Entenda os gastos antes de decidir o próximo movimento.</p>
            <a
              href="https://github.com/AirtonNettu/aws-cost-monitor"
              target="_blank"
              rel="noopener noreferrer"
            >
              Conheça o projeto <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <div className="sidebar-footer">
            <span className="avatar">NL</span>
            <div>
              Netto Labs<small>Cloud Engineering · v0.2</small>
            </div>
          </div>
        </div>
      </aside>
      <div className="workspace">
        <header className="topbar">
          <div className="breadcrumb">
            <button
              ref={menuButton}
              className="icon-button mobile-menu"
              aria-label={menu ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={menu}
              aria-controls="sidebar"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X size={21} /> : <Menu size={21} />}
            </button>
            <span>Workspace</span>
            <ChevronRight size={13} aria-hidden="true" />
            <strong>{current}</strong>
          </div>
          <div className="topbar-actions">
            <span className="connection-badge">
              <span />
              {client.mode === 'mock' ? 'DEMONSTRAÇÃO' : 'MODO API'}
            </span>
            <button
              className="icon-button"
              aria-label={`Ativar tema ${theme === 'dark' ? 'claro' : 'escuro'}`}
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
            </button>
          </div>
        </header>
        <main ref={main} id="main-content" tabIndex={-1}>
          <div
            className={`mode-banner ${client.mode === 'api' ? 'api-banner' : ''}`}
          >
            <FlaskConical size={17} aria-hidden="true" />
            <strong>
              {client.mode === 'mock' ? 'Dados simulados' : 'Integração API'}
            </strong>
            <span>
              {client.mode === 'mock'
                ? 'Explore um cenário ilustrativo. Nenhuma conexão com a sua AWS.'
                : 'Leitura dos snapshots da sua instalação. Confira a origem de cada análise.'}
            </span>
          </div>
          <Outlet />
          <footer className="main-footer">
            <span>
              AWS COST MONITOR <i aria-hidden="true">/</i> NETTO LABS
            </span>
            <a
              className="project-link"
              href="https://github.com/AirtonNettu/aws-cost-monitor/blob/main/docs/public-demo.md"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={14} aria-hidden="true" />
              Usar na minha conta AWS
            </a>
          </footer>
        </main>
      </div>
    </div>
  )
}
