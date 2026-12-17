import { useEffect } from 'react';
import {
  ChevronRight,
  Github,
  Network,
} from 'lucide-react';
import { PublicMegaMenu } from './components/PublicMegaMenu';
import { AnimatedTechCat } from './components/AnimatedTechCat';
import { AgentDirectoryTable } from './components/AgentDirectoryTable';
import { TopicCapabilityTable, TopicFlowDiagram, topicDetails } from './components/PublicTopicContent';
import { SelfAgentFeatureCarousel } from './components/SelfAgentFeatureCarousel';
import { SocialFooter } from './components/SocialFooter';
import './index.css';

const CREATE_AGENT_DESTINATION = import.meta.env.VITE_CREATE_AGENT_URL || '/selfonom-app/';
const CREATE_AGENT_HREF = '/create-agent';
const EXPLORE_AGENTS_HREF = '#agent-directory';

function ActionLinks({ final = false }: { final?: boolean }) {
  return (
    <div className="hero-actions">
      <a className="button-dark" href={CREATE_AGENT_HREF} data-testid={final ? 'link-create-agent-final' : 'link-create-agent-hero'}>
        Create Your Agent <ChevronRight aria-hidden="true" />
      </a>
      <a className="button-light" href={EXPLORE_AGENTS_HREF} data-testid={final ? 'link-explore-agents-final' : 'link-explore-agents-hero'}>
        Explore Agents <ChevronRight aria-hidden="true" />
      </a>
    </div>
  );
}

function HeroSection() {
  return (
    <section className="panel hero-panel reveal" id="top" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title">
          An AI agent that lives on your GitHub, built to think, act, and{' '}
          <span className="hero-final-line">operate autonomously.</span>
        </h1>
        <p>Create your own Self-Agent with its own GitHub repository. Each Self-Agent Dashboard combines Self Intelligence and encrypted wallet identity with a planned Self-Vault, while network capabilities are shown only after each integration is verified.</p>
        <ActionLinks />
        <div className="network-line"><span className="network-dot"><Network aria-hidden="true" /></span>Built for multiple blockchain networks</div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="halo" />
        <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
        <div className="hero-emblem"><AnimatedTechCat animation="idle" cameraHorizontalOffset={0.1} cameraDistance={4.1} modelSize={2.52} cameraFitSize={2.1} verticalOffset={-0.16} /></div>
      </div>
    </section>
  );
}

function DirectorySection() {
  return (
    <section className="panel directory-panel directory-live-panel reveal" id="agent-directory" aria-labelledby="directory-title">
      <div className="section-heading">
        <h2 className="section-claim" id="directory-title">Discover Self-Agents from the community.</h2>
        <p>Discover public Self-Agent sites as they are deployed. Each personal interface is designed to share the same identity, wallet, vault, network settings, and activity as its Selfonom agent.</p>
      </div>
      <AgentDirectoryTable />
    </section>
  );
}

function FinalSection() {
  return (
    <section className="panel final-panel reveal" id="final-cta" aria-labelledby="final-title">
      <div className="final-copy">
        <h2 id="final-title">Create Your Self-Agent Today.</h2>
        <p>Start with your GitHub identity. Build toward a personal agent powered by Self Intelligence, with a dedicated wallet, vault, and autonomous capabilities across supported blockchains.</p>
        <ActionLinks final />
      </div>
      <div className="final-preview" aria-label="Illustrative personal agent website preview">
        <div className="preview-orbit" />
        <div className="final-cat"><AnimatedTechCat animation="lie_down" /></div>
        <div className="site-preview">
          <div className="preview-browser"><i className="browser-dot" /><i className="browser-dot" /><i className="browser-dot" /><div className="preview-address" /></div>
          <div className="preview-main">
            <div className="preview-github"><Github aria-hidden="true" /></div>
            <div className="preview-content"><div className="preview-line" /><div className="preview-line" /><div className="preview-line" /></div>
          </div>
          <div className="preview-chart" aria-hidden="true">
            {[34, 47, 39, 68, 55, 78, 63, 94, 73, 83, 100, 76].map((height, i) => <i style={{ height: `${height}%` }} key={i} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

function FooterGroup({ title, items }: { title: string; items: Array<[string, string]> }) {
  return (
    <div className="footer-group">
      <h3>{title}</h3>
      {items.map(([label, href]) => <a key={label} href={href} data-testid={`link-footer-${label.toLowerCase().replaceAll(/[^a-z0-9]+/g, '-')}`}>{label}</a>)}
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <a href="/" aria-label="Selfonom home" style={{ textDecoration: 'none' }}>
            <span className="brand"><img className="brand-mark" src="/selfonom-cat-mark.png?v=3" alt="" /><span>SELFONOM</span></span>
          </a>
          <p>Own your Self-Agent. Powered by Self Intelligence and designed for multi-chain DeFi.</p>
        </div>
        <FooterGroup title="Product" items={[
          ['Self-Agent', '/self-agent'],
          ['Self-Vault', '/self-vault'],
          ['Agent Runtime', '/agent-runtime'],
          ['Agent Directory', '/agents'],
        ]} />
        <FooterGroup title="Intelligence" items={[
          ['Self Intelligence', '/self-intelligence'],
          ['AI Chat', '/ai-chat'],
          ['Strategies', '/strategies'],
          ['Automation', '/automation'],
          ['MCP Integration', '/mcp-integration'],
        ]} />
        <FooterGroup title="Resources" items={[
          ['Documentation', '/docs'],
          ['API Reference', '/developers/api'],
          ['MCP Documentation', '/developers/mcp'],
          ['GitHub Deployment', '/github'],
          ['Security', '/security'],
        ]} />
        <SocialFooter />
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Selfonom. All rights reserved.</p>
        <p>Infrastructure for your independent agent.</p>
      </div>
    </footer>
  );
}

function CreateAgentRedirectPage() {
  useEffect(() => {
    window.location.replace(CREATE_AGENT_DESTINATION);
  }, []);

  return (
    <main className="create-agent-redirect">
      <h1>Opening agent setup</h1>
      <p>You are being sent to the Selfonom account dashboard.</p>
      <a href={CREATE_AGENT_DESTINATION}>Continue to setup</a>
    </main>
  );
}

const PUBLIC_ROUTE_CONTENT: Record<string, { title: string; description: string; currentState: string }> = {
  '/self-agent': {
    title: 'Self-Agent',
    description: 'A personal AI agent with its own identity, GitHub-hosted dashboard, and owner-controlled settings.',
    currentState: 'Provisioning is implemented; live deployment still depends on GitHub App permissions and required encryption and RPC configuration.',
  },
  '/self-intelligence': {
    title: 'Self Intelligence',
    description: 'The reasoning layer interprets instructions and prepares responses using the configured AI provider.',
    currentState: 'Provider credentials can be managed privately; generated responses do not imply permission to execute onchain actions.',
  },
  '/self-vault': {
    title: 'Self-Vault',
    description: 'A unified capital-management concept for deposits, withdrawals, allocation, and portfolio activity.',
    currentState: 'Vault deposit, withdrawal, and allocation transactions are not currently exposed as live actions.',
  },
  '/agent-runtime': {
    title: 'Agent Runtime',
    description: 'Persistent conversations, scheduled AI-only tasks, and saved agent configuration continue beyond a single browser view.',
    currentState: 'Scheduled tasks currently generate reports only; they do not execute wallet or external-tool actions.',
  },
  '/ai-chat': {
    title: 'AI Chat',
    description: 'Talk with your agent through a saved conversation history and its configured intelligence provider.',
    currentState: 'Conversation records are persisted to the agent dashboard. Provider responses do not authorize financial actions.',
  },
  '/defi-operations': {
    title: 'DeFi Operations',
    description: 'A future control surface for permissioned DeFi workflows across supported networks.',
    currentState: 'Protocol execution adapters and transaction signing are not currently available in the standalone dashboard.',
  },
  '/strategies': {
    title: 'Strategies',
    description: 'Create and maintain structured strategy drafts for an agent.',
    currentState: 'Strategy drafts persist in the dashboard, but are not executed or presented as performance results.',
  },
  '/automation': {
    title: 'Automation',
    description: 'Schedule recurring AI prompts and review their saved reports.',
    currentState: 'Automations run AI-only prompts. They do not access wallets, connected tools, or transaction signing.',
  },
  '/cross-chain': {
    title: 'Cross-Chain',
    description: 'Selfonom tracks network configuration separately for each supported chain.',
    currentState: 'A listed network or configured RPC does not by itself mean wallet, token, or protocol actions are supported.',
  },
  '/mcp-integration': {
    title: 'MCP Integration',
    description: 'Issue expiring, read-only MCP tokens for approved agent identity, balance, and activity data.',
    currentState: 'The current endpoint is stateless and POST-only; it does not provide write tools or transaction execution.',
  },
  '/activity': {
    title: 'Agent Activity',
    description: 'Review the private activity records associated with an agent dashboard.',
    currentState: 'The activity feed is available to the agent owner. Public transaction history is not currently indexed.',
  },
  '/networks': {
    title: 'Supported Networks',
    description: 'The network registry includes Robinhood Chain, Base, Elysium, Ethereum, BNB Smart Chain, and Solana.',
    currentState: 'Solana uses the configured Helius endpoint. Other network capabilities depend on their verified RPC and adapter status.',
  },
  '/integrations': {
    title: 'Protocol Integrations',
    description: 'Protocol access is intended to be permission-scoped and verifiable before an agent can act.',
    currentState: 'No protocol integration is presented as live unless its adapter has been implemented and verified.',
  },
  '/infrastructure': {
    title: 'Infrastructure',
    description: 'Selfonom connects GitHub-hosted agent dashboards with owner-scoped API services and scheduled runtime tasks.',
    currentState: 'Scheduled AI prompts are supported; continuous per-agent compute and transaction execution are not represented as live.',
  },
  '/docs': {
    title: 'Documentation',
    description: 'Guides for creating a Self-Agent, configuring providers, and understanding the dashboard are being consolidated.',
    currentState: 'This product page links to current feature explanations. A complete public documentation set is not yet available.',
  },
  '/developers/api': {
    title: 'API Reference',
    description: 'The Selfonom API provides owner-scoped agent management and selected dashboard endpoints.',
    currentState: 'The public API reference is still being prepared; this page does not imply every internal endpoint is a supported public contract.',
  },
  '/developers/mcp': {
    title: 'MCP Documentation',
    description: 'Connect an MCP client with a scoped token and the agent-specific Streamable HTTP endpoint.',
    currentState: 'Tokens grant selected read-only scopes and expire. The endpoint currently supports stateless POST requests only.',
  },
  '/github': {
    title: 'GitHub',
    description: 'An agent repository stores its identity, files, configuration, and GitHub Pages dashboard.',
    currentState: 'The public landing page does not have a verified Selfonom organization link configured.',
  },
  '/security': {
    title: 'Security & Architecture',
    description: 'Agent ownership is resolved from the authenticated GitHub account, and saved provider credentials use versioned encryption.',
    currentState: 'Sensitive values are not returned by dashboard settings. Onchain signing and transaction execution are not enabled here.',
  },
};

function PublicTopicPage({ path }: { path: string }) {
  const page = PUBLIC_ROUTE_CONTENT[path];
  const details = topicDetails[path];
  return (
    <div className="site-shell">
      <PublicMegaMenu />
      <main className="public-topic-page">
        <div className="public-topic-hero">
          <h1>{page.title}</h1>
          <p className="public-topic-description">{page.description}</p>
          <p className="public-topic-story">{details.story}</p>
          <p className="public-topic-state">{page.currentState}</p>
          <div className="public-topic-actions">
            <a className="button-dark" href={CREATE_AGENT_HREF}>Create Your Agent <ChevronRight aria-hidden="true" /></a>
            <a className="button-light" href="/agents">Explore Agents <ChevronRight aria-hidden="true" /></a>
          </div>
        </div>
        <section className="public-topic-section" aria-labelledby="topic-flow-title">
          <div className="public-topic-section-heading">
            <h2 id="topic-flow-title">{details.flowTitle}</h2>
            <p>{details.flowDescription}</p>
          </div>
          <TopicFlowDiagram steps={details.steps} />
        </section>
        <section className="public-topic-section" aria-labelledby="topic-table-title">
          <div className="public-topic-section-heading">
            <h2 id="topic-table-title">{details.tableTitle}</h2>
            <p>{details.tableDescription}</p>
          </div>
          <TopicCapabilityTable rows={details.rows} />
        </section>
        <section className="public-topic-related" aria-label="Related Selfonom pages">
          <h2>Related pages</h2>
          <div>{details.related.map((item) => <a key={item.href} href={item.href}>{item.label}<ChevronRight aria-hidden="true" /></a>)}</div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/create-agent') return <CreateAgentRedirectPage />;
  if (path === '/agents') {
    return (
      <div className="site-shell">
        <PublicMegaMenu />
        <main className="board" aria-label="Public Self-Agent directory">
          <DirectorySection />
          <FinalSection />
        </main>
        <Footer />
      </div>
    );
  }
  if (PUBLIC_ROUTE_CONTENT[path] && topicDetails[path]) return <PublicTopicPage path={path} />;

  return (
    <div className="site-shell">
      <PublicMegaMenu />
      <main className="board" aria-label="Selfonom platform overview">
        <HeroSection />
        <SelfAgentFeatureCarousel />
        <DirectorySection />
        <FinalSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
