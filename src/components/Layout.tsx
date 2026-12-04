import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { Link, useRoute } from '../router';
import { useSettings } from '../state/useSettings';

const NAV = [
  { to: '/', label: 'Início', icon: '⌂' },
  { to: '/curso', label: 'Curso', icon: '▤' },
  { to: '/pratica', label: 'Prática', icon: '◎' },
  { to: '/professor', label: 'Professor IA', icon: '🎙' },
  { to: '/escalas', label: 'Escalas', icon: '♫' },
  { to: '/acordes', label: 'Acordes', icon: '♬' },
  { to: '/braco', label: 'Braço', icon: '♢' },
  { to: '/ritmo', label: 'Ritmo', icon: '◷' },
  { to: '/ouvido', label: 'Ouvido', icon: '耳' },
  { to: '/solo', label: 'Solo Lab', icon: '♩' },
  { to: '/repertorio', label: 'Repertório', icon: '▧' },
  { to: '/afinador', label: 'Afinador', icon: '⌁' },
  { to: '/progresso', label: 'Progresso', icon: '▥' },
  { to: '/configuracoes', label: 'Configurações', icon: '⚙' }
];

const MOBILE_NAV = NAV.filter((item) => ['/', '/curso', '/pratica', '/afinador', '/progresso'].includes(item.to));

export function Layout({ children }: { children: ReactNode }) {
  const route = useRoute();
  const { settings } = useSettings();

  useEffect(() => { document.documentElement.dataset.theme = settings.theme; }, [settings.theme]);
  const isActive = (to: string) => route === to || (to !== '/' && route.startsWith(to));

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Pular para o conteúdo</a>
      <aside className="sidebar">
        <Link to="/" className="brand"><span className="brand-mark">🎸</span><span>Guitar Coach<small>Seu espaço de evolução musical</small></span></Link>
        <div className="nav-label">MENU PRINCIPAL</div>
        <nav className="nav" aria-label="Navegação principal">
          {NAV.map((item) => <Link key={item.to} to={item.to} aria-current={isActive(item.to) ? 'page' : undefined} className={isActive(item.to) ? 'nav-link active' : 'nav-link'}>
            <span className="nav-icon" aria-hidden="true">{item.icon}</span><span>{item.label}</span>
          </Link>)}
        </nav>
        <div className="sidebar-footer"><span className="sidebar-footer-mark">♫</span><small>Aprenda no seu ritmo.<br/>Toque do seu jeito.</small></div>
      </aside>
      <main id="main-content" className="content">{children}</main>
      <nav className="mobile-nav" aria-label="Navegação rápida">
        {MOBILE_NAV.map((item) => <Link key={item.to} to={item.to} aria-current={isActive(item.to) ? 'page' : undefined} className={isActive(item.to) ? 'mobile-nav-link active' : 'mobile-nav-link'}><span aria-hidden="true">{item.icon}</span><small>{item.label}</small></Link>)}
      </nav>
    </div>
  );
}
