import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode, type TouchEvent } from 'react';
import {
  ArrowDownUp,
  ArrowRight,
  Bot,
  CalendarClock,
  Check,
  Cpu,
  FileText,
  Folder,
  Github,
  Globe,
  KeyRound,
  Landmark,
  Network,
  Plug,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react';
import './SelfAgentFeatureCarousel.css';

type FeatureFace = {
  key: string;
  title: string;
  description: string;
  illustration: ReactNode;
};

const features: FeatureFace[] = [
  {
    key: 'self-agent',
    title: 'Self-Agent',
    description: 'A personal AI agent designed to understand instructions, plan strategies, connect tools, and coordinate onchain workflows. Each agent has its own identity, GitHub-hosted dashboard, and persistent runtime to carry out tasks based on user-defined permissions.',
    illustration: (
      <div className="cube-art cube-art--agent" aria-hidden="true">
        <div className="cube-art-head"><Bot /><span>Self-Agent</span></div>
        <div className="cube-agent-flow">
          <div><Sparkles /><span>Instruct</span></div>
          <i />
          <div><Workflow /><span>Plan</span></div>
          <i />
          <div><Plug /><span>Connect</span></div>
          <i />
          <div><Network /><span>Coordinate</span></div>
        </div>
        <div className="cube-art-foot"><ShieldCheck /><span>User-defined permissions</span></div>
      </div>
    ),
  },
  {
    key: 'github',
    title: 'AI Agent Lives on GitHub',
    description: 'Every Self-Agent gets its own dedicated GitHub repository and personal website powered by GitHub Pages. Its GitHub home holds its identity, files, configuration, and dashboard, giving your AI agent a place to live, grow, and evolve.',
    illustration: (
      <div className="cube-art cube-art--repo" aria-hidden="true">
        <div className="cube-art-head"><Github /><span>your-agent</span></div>
        <ul className="cube-tree">
          <li><FileText /><span>identity.md</span></li>
          <li><Folder /><span>files/</span></li>
          <li><Folder /><span>config/</span></li>
          <li><Folder /><span>web/</span></li>
        </ul>
        <div className="cube-art-foot"><Globe /><span>GitHub Pages</span><Check className="cube-ok" /></div>
      </div>
    ),
  },
  {
    key: 'runtime',
    title: 'Agent Runtime',
    description: 'A persistent execution environment that keeps your agent running beyond the browser session. It manages background tasks, scheduled automations, connected tools, and ongoing workflows.',
    illustration: (
      <div className="cube-art cube-art--runtime" aria-hidden="true">
        <div className="cube-art-head"><Cpu /><span>Runtime</span><b className="cube-live" /></div>
        <div className="cube-runtime-grid">
          <div><Workflow /><span>Background tasks</span></div>
          <div><CalendarClock /><span>Schedules</span></div>
          <div><Plug /><span>Connected tools</span></div>
          <div><Network /><span>Workflows</span></div>
        </div>
        <div className="cube-art-foot"><Check /><span>Runs beyond the browser</span></div>
      </div>
    ),
  },
  {
    key: 'vault',
    title: 'Self-Vault',
    description: 'A unified capital management layer for deposits, withdrawals, liquidity allocation, trading collateral, and portfolio activity. Your Self-Agent can monitor and manage supported onchain assets through permission-controlled execution.',
    illustration: (
      <div className="cube-art cube-art--vault" aria-hidden="true">
        <div className="cube-art-head"><Landmark /><span>Self-Vault</span></div>
        <div className="cube-vault-hub">
          <span>Deposits</span><span>Withdrawals</span>
          <div className="cube-vault-core"><ArrowDownUp /></div>
          <span>Liquidity</span><span>Collateral</span>
        </div>
        <div className="cube-art-foot"><KeyRound /><span>Permission-controlled</span></div>
      </div>
    ),
  },
];

const modulo = (value: number, length: number) => ((value % length) + length) % length;
const TURN_MS = 950;

export function SelfAgentFeatureCarousel() {
  const [turnIndex, setTurnIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const lockRef = useRef(false);
  const timerRef = useRef<number | undefined>(undefined);
  const activeIndex = modulo(turnIndex, features.length);
  const activeFeature = features[activeIndex] ?? features[0];

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const advance = () => {
    if (lockRef.current) return;
    lockRef.current = true;
    setTurnIndex((c) => c + 1);
    timerRef.current = window.setTimeout(() => { lockRef.current = false; }, TURN_MS);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('button')) return;
    if (event.key === 'ArrowRight' || event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      advance();
    }
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const x = event.changedTouches[0]?.clientX;
    if (x !== undefined && Math.abs(x - touchStartX.current) > 42) advance();
    touchStartX.current = null;
  };

  return (
    <section className="panel feature-prism-panel" id="platform-features" aria-labelledby="feature-prism-title">
      <div className="feature-prism-layout">
        <div className="feature-prism-copy" aria-live="polite" aria-atomic="true">
          {features.map((feature, index) => (
            <h2
              key={`${feature.key}-title`}
              id={index === activeIndex ? 'feature-prism-title' : undefined}
              className={index === activeIndex ? 'is-active' : undefined}
              aria-hidden={index !== activeIndex}
              data-testid={index === activeIndex ? 'text-feature-title' : undefined}
            >{feature.title}</h2>
          ))}
          {features.map((feature, index) => (
            <p
              key={`${feature.key}-description`}
              className={index === activeIndex ? 'is-active' : undefined}
              aria-hidden={index !== activeIndex}
              data-testid={index === activeIndex ? 'text-feature-description' : undefined}
            >{feature.description}</p>
          ))}
        </div>
        <div className="feature-prism-view">
          <div
            className="feature-prism-stage"
            role="region"
            aria-roledescription="carousel"
            aria-label={`Illustration for ${activeFeature.title}`}
            tabIndex={0}
            data-testid="carousel-feature-cube"
            onKeyDown={handleKeyDown}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={() => { touchStartX.current = null; }}
          >
            <div className="feature-cube-shadow" aria-hidden="true" />
            <div className="feature-cube-camera">
              <div className="feature-cube" style={{ transform: `rotateY(${-turnIndex * 90}deg)` }}>
                {features.map((feature, index) => (
                  <article
                    className={`feature-cube-face feature-cube-face--${index}${activeIndex === index ? ' is-active' : ''}`}
                    key={feature.key}
                    aria-hidden={activeIndex !== index}
                    data-testid={activeIndex === index ? 'face-feature-current' : `face-feature-${feature.key}`}
                  >
                    {feature.illustration}
                  </article>
                ))}
                <div className="feature-cube-cap feature-cube-cap--top" aria-hidden="true"><span /></div>
                <div className="feature-cube-cap feature-cube-cap--bottom" aria-hidden="true" />
              </div>
            </div>
          </div>

          <button
            className="feature-prism-next"
            type="button"
            aria-label="Rotate to the next feature"
            data-testid="button-feature-next"
            onClick={advance}
          >
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
