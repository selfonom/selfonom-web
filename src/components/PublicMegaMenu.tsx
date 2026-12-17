import { useEffect, useRef, useState } from 'react';
import {
  Activity, ArrowUpRight, BookOpen, BrainCircuit, Bot, ChevronDown,
  ChevronRight, CircleDollarSign, Clock3, Code2, Database, Github,
  Layers3, LockKeyhole, Menu, MessageSquareText, Network, ShieldCheck,
  SlidersHorizontal, Workflow, X,
} from 'lucide-react';
import './PublicMegaMenu.css';

const linkIcons = {
  activity: Activity,
  agent: Bot,
  api: Code2,
  automation: Clock3,
  book: BookOpen,
  brain: BrainCircuit,
  chat: MessageSquareText,
  code: Code2,
  database: Database,
  github: Github,
  integrations: Layers3,
  lock: LockKeyhole,
  network: Network,
  security: ShieldCheck,
  settings: SlidersHorizontal,
  vault: CircleDollarSign,
  workflow: Workflow,
} as const;

type NavigationLink = {
  label: string;
  href: string;
  description: string;
  icon: keyof typeof linkIcons;
};
type NavigationGroup = {
  label: string;
  href: string;
  cta: string;
  links: NavigationLink[];
};

const CREATE_AGENT_HREF = '/create-agent';

const navigationGroups: NavigationGroup[] = [
  {
    label: 'Platform',
    href: '/self-agent',
    cta: 'Create your Self-Agent',
    links: [
      { label: 'Self-Agent', href: '/self-agent', description: 'Identity, ownership, and a GitHub-hosted dashboard.', icon: 'agent' },
      { label: 'Self Intelligence', href: '/self-intelligence', description: 'Provider-backed reasoning with private credentials.', icon: 'brain' },
      { label: 'Self-Vault', href: '/self-vault', description: 'Permission-controlled capital management.', icon: 'vault' },
      { label: 'Agent Runtime', href: '/agent-runtime', description: 'Persistent schedules and saved reports.', icon: 'workflow' },
    ],
  },
  {
    label: 'Capabilities',
    href: '/ai-chat',
    cta: 'Explore AI capabilities',
    links: [
      { label: 'AI Chat', href: '/ai-chat', description: 'Persistent conversations with your configured model.', icon: 'chat' },
      { label: 'DeFi Operations', href: '/defi-operations', description: 'Transaction previews and permission boundaries.', icon: 'vault' },
      { label: 'Strategies', href: '/strategies', description: 'Save and review strategy drafts.', icon: 'settings' },
      { label: 'Automation', href: '/automation', description: 'Schedule AI-only recurring reports.', icon: 'automation' },
      { label: 'Cross-Chain', href: '/cross-chain', description: 'Network-specific configuration and status.', icon: 'network' },
      { label: 'MCP Integration', href: '/mcp-integration', description: 'Scoped read access for external clients.', icon: 'integrations' },
    ],
  },
  {
    label: 'Ecosystem',
    href: '/agents',
    cta: 'Browse the agent directory',
    links: [
      { label: 'Agent Directory', href: '/agents', description: 'Browse public agents after deployment.', icon: 'agent' },
      { label: 'Agent Activity', href: '/activity', description: 'Understand the private event and audit feed.', icon: 'activity' },
      { label: 'Supported Networks', href: '/networks', description: 'See network metadata and verified capability state.', icon: 'network' },
      { label: 'Protocol Integrations', href: '/integrations', description: 'Review adapter availability and safety checks.', icon: 'integrations' },
      { label: 'Infrastructure', href: '/infrastructure', description: 'How GitHub, API, and workers fit together.', icon: 'database' },
    ],
  },
  {
    label: 'Developers',
    href: '/docs',
    cta: 'Read the documentation',
    links: [
      { label: 'Documentation', href: '/docs', description: 'A practical guide to the Selfonom dashboard.', icon: 'book' },
      { label: 'API Reference', href: '/developers/api', description: 'Selected routes and authorization boundaries.', icon: 'api' },
      { label: 'MCP Documentation', href: '/developers/mcp', description: 'Configure a scoped, read-only MCP client.', icon: 'code' },
      { label: 'GitHub Organization', href: '/github', description: 'Repository creation and Pages deployment.', icon: 'github' },
      { label: 'Security & Architecture', href: '/security', description: 'Ownership, encryption, and current limits.', icon: 'security' },
    ],
  },
];

export function PublicMegaMenu() {
  const [activeGroup, setActiveGroup] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const closeAll = () => {
    setActiveGroup(null);
    setMobileGroup(null);
    setMobileOpen(false);
  };

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) closeAll();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      const restoreGroup = activeGroup;
      const restoreMobileMenu = mobileOpen;
      closeAll();
      if (restoreGroup) triggerRefs.current[restoreGroup]?.focus();
      else if (restoreMobileMenu) menuButtonRef.current?.focus();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [activeGroup, mobileOpen]);

  return (
    <header className="public-mega-topbar">
      <nav
        ref={navRef}
        className="public-mega-nav"
        aria-label="Main navigation"
        onMouseLeave={() => setActiveGroup(null)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setActiveGroup(null);
          }
        }}
      >
        <a href="/" className="public-mega-brand" aria-label="Selfonom home" onClick={closeAll}>
          <img src="/selfonom-cat-mark.png?v=3" alt="" aria-hidden="true" />
          <span>SELFONOM</span>
        </a>

        <div id="public-mega-groups" className={`public-mega-groups${mobileOpen ? ' is-open' : ''}`}>
          {navigationGroups.map((group) => {
            const isOpen = activeGroup === group.label;
            const mobileExpanded = mobileGroup === group.label;
            return (
              <div
                className={`public-mega-group${isOpen ? ' is-active' : ''}`}
                key={group.label}
                onMouseEnter={() => {
                  if (window.matchMedia('(min-width: 761px)').matches) setActiveGroup(group.label);
                }}
              >
                <button
                  ref={(element) => { triggerRefs.current[group.label] = element; }}
                  className="public-mega-trigger"
                  type="button"
                  aria-expanded={window.matchMedia('(max-width: 760px)').matches ? mobileExpanded : isOpen}
                  aria-controls={`public-mega-panel-${group.label.toLowerCase()}`}
                  onFocus={() => {
                    if (window.matchMedia('(min-width: 761px)').matches) setActiveGroup(group.label);
                  }}
                  onClick={() => {
                    if (window.matchMedia('(max-width: 760px)').matches) {
                      setMobileGroup(mobileExpanded ? null : group.label);
                    } else {
                      setActiveGroup(isOpen ? null : group.label);
                    }
                  }}
                  onKeyDown={(event) => {
                    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
                    event.preventDefault();
                    setActiveGroup(group.label);
                    const panel = event.currentTarget.parentElement?.querySelector<HTMLElement>('.public-mega-panel');
                    const links = panel?.querySelectorAll<HTMLAnchorElement>('a');
                    const target = event.key === 'ArrowUp' ? links?.[links.length - 1] : links?.[0];
                    window.requestAnimationFrame(() => target?.focus());
                  }}
                >
                  {group.label}<ChevronDown aria-hidden="true" />
                </button>
                <div
                  id={`public-mega-panel-${group.label.toLowerCase()}`}
                  className={`public-mega-panel${isOpen ? ' is-active' : ''}${mobileExpanded ? ' is-mobile-open' : ''}`}
                  role="region"
                  aria-label={`${group.label} links`}
                  hidden={!isOpen && !mobileExpanded}
                >
                  <div className="public-mega-panel-links">
                    {group.links.map((link) => {
                      const Icon = linkIcons[link.icon];
                      return (
                        <a href={link.href} key={link.href} onClick={closeAll}>
                          <span className="public-mega-link-icon"><Icon aria-hidden="true" /></span>
                          <span className="public-mega-link-copy"><strong>{link.label}</strong><span>{link.description}</span></span>
                          <ArrowUpRight aria-hidden="true" />
                        </a>
                      );
                    })}
                  </div>
                  <a className="public-mega-panel-cta" href={group.href} onClick={closeAll}>
                    {group.cta}<ChevronRight aria-hidden="true" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <div className="public-mega-actions">
          <a className="public-mega-cta" href={CREATE_AGENT_HREF} data-testid="link-create-agent-nav">
            Create Your Agent <ChevronRight aria-hidden="true" />
          </a>
        </div>
        <button
          ref={menuButtonRef}
          className="public-mega-menu-toggle"
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="public-mega-groups"
          data-testid="button-toggle-menu"
          onClick={() => {
            setMobileOpen((open) => !open);
            setActiveGroup(null);
            setMobileGroup(null);
          }}
        >
          {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </nav>
    </header>
  );
}
